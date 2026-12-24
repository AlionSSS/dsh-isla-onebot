import assert from "node:assert/strict"
import { once } from "node:events"
import { createServer } from "node:http"
import { mkdtemp, rm } from "node:fs/promises"
import { tmpdir } from "node:os"
import { join } from "node:path"
import { test } from "node:test"
import { Context } from "@deepseek-ai/cordis"
import Loader from "@deepseek-ai/cordis-plugin-loader"
import { createScope } from "@deepseek-ai/dsh-scope"
import SettingsForms from "@deepseek-ai/dsh-settings"
import { WebSocketServer } from "ws"

await test("DSH 0.3.0 setRoot gate hides own-layer cua_run_code by default, lists it in tool catalog, and keeps pipeline tools active", async (t) => {
  const home = await mkdtemp(join(tmpdir(), "dsh-onebot-tool-gate-"))
  const previousDshHome = process.env.DSH_HOME
  process.env.DSH_HOME = home
  const ctx = new Context()
  const upstream = new WebSocketServer({ port: 0, host: "127.0.0.1" })
  const http = createServer()
  t.after(async () => {
    await ctx.fiber.dispose()
    upstream.close()
    http.closeAllConnections()
    await new Promise((resolve) => http.close(resolve))
    if (previousDshHome === undefined) delete process.env.DSH_HOME
    else process.env.DSH_HOME = previousDshHome
    await rm(home, { recursive: true, force: true })
  })
  await Promise.all([once(upstream, "listening")])
  await new Promise((resolve) => http.listen(0, "127.0.0.1", resolve))
  const apiPort = http.address().port
  const wsPort = upstream.address().port

  // Simulate DSH 0.3.0 `own`-layer tool injection (like dsh-cua registering cua_run_code
  // on the agent's own scope) and root registry delegation via `tools.setRoot()`.
  const ownLayerTools = new Map([
    [
      "cua_run_code",
      {
        name: "cua_run_code",
        description: "Run a TypeScript program to observe and operate desktop applications."
      }
    ]
  ])
  const roots = new WeakMap()
  const rootCounts = new WeakMap()
  const rawSource = {
    get: (name) => ownLayerTools.get(name),
    getAll: () => [...ownLayerTools.values()]
  }
  const makeToolsService = () => ({
    register(tool) {
      ownLayerTools.set(tool.name, tool)
      return () => {
        if (ownLayerTools.get(tool.name) === tool) ownLayerTools.delete(tool.name)
      }
    },
    restrict() {
      throw new Error("restrict() must not be used when setRoot() is available")
    },
    setRoot(registry) {
      const agent = liveAgent
      const count = (rootCounts.get(agent) ?? 0) + 1
      rootCounts.set(agent, count)
      assert.equal(count, 1, "setRoot() must only be installed once per live agent")
      const undo = registry.include(rawSource)
      roots.set(agent, registry)
      return () => {
        roots.set(agent, undefined)
        undo?.()
      }
    },
    get(name, viewer = liveAgent) {
      const root = roots.get(viewer)
      return root === undefined ? rawSource.get(name, viewer) : root.get(name, viewer)
    },
    getAll(viewer = liveAgent) {
      const root = roots.get(viewer)
      return root === undefined ? rawSource.getAll(viewer) : root.getAll(viewer)
    }
  })

  let liveAgent
  const liveTools = makeToolsService()
  let visibleDuringTurn = []
  let lookupCuaDuringTurn
  let sessionEvents = []

  ctx.provide("agentDefaultModel", {
    currentSelection: () => ({ provider: "test", model: "test" })
  })
  ctx.provide("systemPrompt", {
    context() {},
    section() {
      return () => {}
    }
  })
  ctx.provide("tools", liveTools)
  ctx.provide("agents", {
    async create(options) {
      const agent = {
        get session() {
          return { seq: 0, snapshotEvents: () => sessionEvents }
        },
        async whenIdle() {},
        cancel() {},
        followup() {
          visibleDuringTurn = liveTools.getAll(agent).map((tool) => tool.name)
          lookupCuaDuringTurn = liveTools.get("cua_run_code", agent)
          sessionEvents = [
            {
              type: "assistant/message",
              data: { message: { content: [{ type: "text", text: "ok" }] } }
            }
          ]
        }
      }
      const scope = createScope(ctx, agent)
      const agentCtx = scope.ctx
      agent.ctx = agentCtx
      liveAgent = agent
      options.setup(agentCtx, agent)
      return {
        agent,
        async dispose() {
          await scope.dispose()
        }
      }
    },
    async resume(options) {
      return this.create(options)
    }
  })
  ctx.provide("sessionPersistence", {
    async list() {
      return []
    }
  })
  ctx.provide("attachments", {
    imageLimits: {
      maxImagesPerMessage: 4,
      maxImageBytes: 1024 * 1024,
      maxMessageImageBytes: 4 * 1024 * 1024
    },
    async validateImage() {},
    async saveImage() {
      throw new Error("unused")
    }
  })
  ctx.provide("webServer", {
    register({ handler }) {
      http.on("request", handler)
      return () => http.off("request", handler)
    }
  })

  ctx.provide("profileContext", { home, name: "test", writable: true })
  await ctx.plugin(Loader, { baseUrl: new URL("../", import.meta.url).href })
  let entry
  ctx.provide("configEditor", {
    entries: () => (entry ? [entry] : []),
    configuration: () => (entry ? [{ entry, inherited: {}, override: entry.options.config }] : []),
    async edit(current, change) {
      await current.update({ config: change(current.options.config, {}) })
      await ctx.loader.await()
    }
  })
  await ctx.plugin(SettingsForms)
  const connected = once(upstream, "connection")
  await ctx.loader.create({
    id: "custom-onebot",
    name: "./lib/index.js",
    config: {
      url: `ws://127.0.0.1:${wsPort}`,
      persona: "test persona",
      debounceMs: 0,
      allowedTools: []
    }
  })
  await ctx.loader.await()
  entry = [...ctx.loader.entries()].find((row) => row.options.id === "custom-onebot")
  assert.ok(entry)
  const [socket] = await connected

  // Register a pipeline builtin tool like dsh-isla-memory does.
  await ctx.plugin({
    inject: ["onebotPipeline"],
    apply(pluginCtx) {
      pluginCtx.onebotPipeline.useInbound({
        name: "test:memory-tool",
        stage: "enrich",
        async handle(turnCtx, next) {
          turnCtx.prompt.toolGroups.push({
            plugin: "dsh-isla-memory",
            tools: [
              {
                name: "search_memory",
                description: "Search memories.",
                parameters: { type: "object", properties: {} },
                execute: async () => "memory"
              }
            ]
          })
          await next()
        }
      })
    }
  })

  const replies = []
  socket.on("message", (raw) => {
    const msg = JSON.parse(raw.toString("utf8"))
    if (msg.action === "send_private_msg") {
      replies.push(msg)
      socket.send(JSON.stringify({ status: "ok", retcode: 0, echo: msg.echo, data: { message_id: 1 } }))
    }
  })

  const post = async (method) => {
    const res = await fetch(`http://127.0.0.1:${apiPort}/onebot/api/${method}`, {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: "{}"
    })
    assert.equal(res.status, 200)
    return res.json()
  }

  const sendMessage = (messageId, text) =>
    socket.send(
      JSON.stringify({
        time: Math.floor(Date.now() / 1000),
        self_id: 42,
        post_type: "message",
        message_type: "private",
        sub_type: "friend",
        message_id: messageId,
        user_id: 7,
        message: text,
        raw_message: text,
        sender: { user_id: 7, nickname: "tester" }
      })
    )

  const waitForReplyCount = async (count) => {
    const deadline = Date.now() + 5000
    while (replies.length < count) {
      if (Date.now() > deadline) throw new Error(`timed out waiting for ${count} replies`)
      await new Promise((resolve) => setTimeout(resolve, 15))
    }
  }

  // Turn 1: allowedTools is empty -> cua_run_code is hidden, search_memory stays visible.
  sendMessage(1, "hello")
  await waitForReplyCount(1)
  assert.deepEqual(visibleDuringTurn, ["search_memory"])
  assert.equal(lookupCuaDuringTurn, undefined)

  // Settings page catalog lists cua_run_code under global tools, and omits search_memory from global tools.
  const catalog = (await post("tools")).value
  assert.deepEqual(
    catalog.tools.map((tool) => tool.name),
    ["cua_run_code"]
  )
  assert.deepEqual(
    catalog.builtinGroups.flatMap((group) => group.tools.map((tool) => tool.name)),
    ["search_memory"]
  )

  // Turn 2: allow cua_run_code dynamically -> visible on the existing session without rebuild.
  await ctx.settings.update("custom-onebot", { allowedTools: ["cua_run_code"] })
  sendMessage(2, "allow cua")
  await waitForReplyCount(2)
  assert.deepEqual([...visibleDuringTurn].sort(), ["cua_run_code", "search_memory"])
  assert.equal(lookupCuaDuringTurn?.name, "cua_run_code")

  // Turn 3: remove cua_run_code from allowedTools -> blocked again immediately.
  await ctx.settings.update("custom-onebot", { allowedTools: [] })
  sendMessage(3, "deny cua")
  await waitForReplyCount(3)
  assert.deepEqual(visibleDuringTurn, ["search_memory"])
  assert.equal(lookupCuaDuringTurn, undefined)

  // Ensure the agent only ever got one setRoot() call.
  assert.equal(rootCounts.get(liveAgent), 1)

  socket.close()
})
