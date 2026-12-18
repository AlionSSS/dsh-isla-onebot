/**
 * In-memory backlog of unaddressed group messages.
 *
 * A group is one shared conversation, so a remark nobody addressed to the bot
 * still belongs to the thread the next turn answers. These rows are never
 * persisted: they live only until that turn takes them.
 */

import type { ImageAttachmentRef } from "@deepseek-ai/dsh-attachment"
import {
  imageSources,
  messageContent,
  stampedSender,
  type OneBotMessageEvent
} from "../protocol/protocol"
import type { OneBotSessionTarget } from "./session-admin"
import type { OneBotConfig } from "../config/fields"

/** One backlog image kept for the next turn, paired with its 1-based tag and sender header. */
export interface GroupContextImage {
  readonly index: number
  readonly sender: string
  readonly attachment: ImageAttachmentRef
}

/** Earlier group messages, plus the images they carried, for the next turn. */
export interface GroupHistory {
  readonly text: string
  readonly images: readonly GroupContextImage[]
}

interface GroupContextEntry {
  readonly sender: string
  readonly bodyText: string
  readonly images: readonly ImageAttachmentRef[]
  readonly at: number
}

const maxMessages = 20
const maxAgeMs = 30 * 60_000
const maxChars = 2_000
/** Unaddressed images forwarded to the model: enough to follow the thread, bounded in bytes. */
const maxImages = 4

/** The group-context bucket a session's reset should forget, when it has one. */
export function groupContextKeyOf(target: OneBotSessionTarget): string | undefined {
  return target.kind === "group" ? bucketKey(target.selfId, target.groupId ?? "") : undefined
}

/** Session-independent bucket id, so the key format lives in one place. */
function bucketKey(selfId: string, groupId: string): string {
  return `onebot:${selfId}:group:${groupId}`
}

function groupContextKey(event: OneBotMessageEvent): string {
  return bucketKey(String(event.self_id), String(event.group_id))
}

export interface GroupContextDeps {
  /** Load the images one message carried; a failure is reported and skipped. */
  readonly loadImages: (sources: readonly string[]) => Promise<readonly ImageAttachmentRef[]>
  readonly warn: (message: string) => void
}

function formatEntry(sender: string, bodyText: string, imageLabels: readonly string[]): string {
  const tags = imageLabels.join(" ")
  const body = tags === "" ? bodyText : bodyText === "" ? tags : `${bodyText} ${tags}`
  return `${sender}: ${body}`
}

function estimateEntryLength(entry: GroupContextEntry): number {
  const labels = entry.images.map(() => "[image]")
  return formatEntry(entry.sender, entry.bodyText, labels).length
}

export class GroupContext {
  private readonly buckets = new Map<string, GroupContextEntry[]>()

  constructor(private readonly deps: GroupContextDeps) {}

  /** Queue one unaddressed group message for that group's next turn. */
  async remember(event: OneBotMessageEvent, config: OneBotConfig): Promise<void> {
    if (event.message_type !== "group") return
    const text = messageContent(event, config.commandPrefix)
    const sources = imageSources(event)
    if (text === "" && sources.length === 0) return
    let images: readonly ImageAttachmentRef[] = []
    if (sources.length > 0) {
      try {
        images = await this.deps.loadImages(sources)
      } catch (error) {
        // A failed download must not lose the text the next turn still needs.
        this.deps.warn(
          `onebot: group context image skipped: ${error instanceof Error ? error.message : String(error)}`
        )
      }
    }
    if (text === "" && images.length === 0) return
    const key = groupContextKey(event)
    const now = Date.now()
    const rows = (this.buckets.get(key) ?? []).filter((row) => now - row.at <= maxAgeMs)
    const sender = stampedSender(event, now)
    const maxBodyChars = Math.max(0, maxChars - sender.length - 2)
    rows.push({
      sender,
      bodyText: text.slice(0, maxBodyChars),
      images,
      at: now
    })
    while (rows.length > maxMessages) rows.shift()
    let total = rows.reduce((sum, row) => sum + estimateEntryLength(row), 0)
    while (total > maxChars && rows.length > 1) {
      const oldest = rows.shift()
      if (oldest === undefined) break
      total -= estimateEntryLength(oldest)
    }
    this.buckets.set(key, rows)
  }

  /** Take everything queued for this message's group and clear the bucket. */
  take(event: OneBotMessageEvent): GroupHistory | undefined {
    const key = groupContextKey(event)
    const rows = this.buckets.get(key)
    this.buckets.delete(key)
    if (rows === undefined) return undefined
    const now = Date.now()
    const fresh = rows.filter((row) => now - row.at <= maxAgeMs)
    if (fresh.length === 0) return undefined

    // Keep the newest copies only: the same image may be reposted, and the
    // model needs the most recent exchanges rather than every attachment.
    const selectedReversed: Array<{
      readonly rowIndex: number
      readonly imgIndex: number
      readonly attachment: ImageAttachmentRef
    }> = []
    const seen = new Set<string>()
    for (
      let rowIndex = fresh.length - 1;
      rowIndex >= 0 && selectedReversed.length < maxImages;
      rowIndex--
    ) {
      const row = fresh[rowIndex]!
      for (
        let imgIndex = row.images.length - 1;
        imgIndex >= 0 && selectedReversed.length < maxImages;
        imgIndex--
      ) {
        const attachment = row.images[imgIndex]!
        if (seen.has(attachment.attachmentId)) continue
        seen.add(attachment.attachmentId)
        selectedReversed.push({ rowIndex, imgIndex, attachment })
      }
    }

    const selected = selectedReversed.reverse()
    const keptIndices = new Map<string, number>()
    const images: GroupContextImage[] = selected.map((item, idx) => {
      const index = idx + 1
      keptIndices.set(`${item.rowIndex}:${item.imgIndex}`, index)
      return {
        index,
        sender: fresh[item.rowIndex]!.sender,
        attachment: item.attachment
      }
    })

    const lines = fresh.map((row, rowIndex) => {
      const labels = row.images.map((_, imgIndex) => {
        const index = keptIndices.get(`${rowIndex}:${imgIndex}`)
        return index === undefined ? "[image]" : `[image #${index}]`
      })
      return formatEntry(row.sender, row.bodyText, labels)
    })

    return {
      text: lines.join("\n"),
      images
    }
  }

  /** Drop one group's queued messages, e.g. when its conversation is reset. */
  forget(key: string): void {
    this.buckets.delete(key)
  }

  clear(): void {
    this.buckets.clear()
  }

  /** Groups holding messages, and the messages across them, for the status page. */
  stats(): { readonly groups: number; readonly messages: number } {
    let messages = 0
    for (const rows of this.buckets.values()) messages += rows.length
    return { groups: this.buckets.size, messages }
  }
}
