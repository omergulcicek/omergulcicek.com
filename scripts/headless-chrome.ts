import { spawn } from "node:child_process"
import { existsSync, mkdtempSync, rmSync } from "node:fs"
import { tmpdir } from "node:os"
import { join } from "node:path"

const CHROME =
  process.env.CHROME_PATH ?? "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome"

type Reply = { id?: number; result?: Record<string, unknown>; error?: { message: string } }

export type ChromePage = {
  /** Runs a command of Chrome's DevTools protocol. */
  send: (method: string, params?: Record<string, unknown>) => Promise<Record<string, unknown>>
  /** Runs the body of an async function in the page and gives back what it returns. */
  run: <T>(body: string) => Promise<T>
}

/** The few commands of the DevTools protocol that a screenshot takes. */
async function openPage(browserUrl: string): Promise<ChromePage> {
  const { origin } = new URL(browserUrl.replace("ws:", "http:"))
  const target = await fetch(`${origin}/json/new?about:blank`, { method: "PUT" })
  const { webSocketDebuggerUrl } = (await target.json()) as { webSocketDebuggerUrl: string }
  const socket = new WebSocket(webSocketDebuggerUrl)
  await new Promise((resolve, reject) => {
    socket.addEventListener("open", resolve)
    socket.addEventListener("error", reject)
  })

  let lastId = 0
  const send: ChromePage["send"] = (method, params = {}) => {
    const id = ++lastId
    return new Promise((resolve, reject) => {
      const onMessage = ({ data }: MessageEvent<string>) => {
        const reply = JSON.parse(data) as Reply
        if (reply.id !== id) return
        socket.removeEventListener("message", onMessage)
        if (reply.error) reject(new Error(`${method}: ${reply.error.message}`))
        else resolve(reply.result ?? {})
      }
      socket.addEventListener("message", onMessage)
      socket.send(JSON.stringify({ id, method, params }))
    })
  }

  return {
    send,
    run: async <T>(body: string) => {
      const { result, exceptionDetails } = (await send("Runtime.evaluate", {
        expression: `(async () => { ${body} })()`,
        awaitPromise: true,
        returnByValue: true
      })) as {
        result: { value: T }
        exceptionDetails?: { exception?: { description?: string } }
      }
      if (exceptionDetails) {
        throw new Error(exceptionDetails.exception?.description ?? "The page threw an error")
      }
      return result.value
    }
  }
}

/** Opens a page in a Chrome without a window, and closes it when `work` ends. */
export async function withChromePage<T>(work: (page: ChromePage) => Promise<T>) {
  if (!existsSync(CHROME)) throw new Error(`No Chrome at ${CHROME}. Set CHROME_PATH.`)

  const profile = mkdtempSync(join(tmpdir(), "headless-chrome-"))
  const chrome = spawn(
    CHROME,
    ["--headless=new", "--remote-debugging-port=0", "--no-first-run", `--user-data-dir=${profile}`],
    { stdio: ["ignore", "ignore", "pipe"] }
  )
  const closed = new Promise((resolve) => chrome.once("exit", resolve))

  try {
    const browserUrl = await new Promise<string>((resolve, reject) => {
      let output = ""
      chrome.stderr.on("data", (chunk: Buffer) => {
        output += chunk.toString()
        const url = /ws:\/\/\S+/.exec(output)?.[0]
        if (url) resolve(url)
      })
      chrome.on("error", reject)
      chrome.on("exit", () => reject(new Error(`Chrome closed early: ${output}`)))
    })
    return await work(await openPage(browserUrl))
  } finally {
    chrome.kill()
    await closed
    rmSync(profile, { recursive: true, force: true, maxRetries: 3 })
  }
}
