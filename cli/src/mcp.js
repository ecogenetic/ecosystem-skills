/**
 * Minimal MCP client for the ecosystem Workbench server.
 *
 * JSON-RPC 2.0 over HTTP(S). The server may answer either as plain JSON
 * or as a Server-Sent Events stream (a single `data: {...}` line); both
 * are handled. Mutating tools require `confirm: true` in their arguments —
 * the CLI never sets that implicitly.
 */
export class McpClient {
  constructor(baseUrl, apiKey) {
    this.base = String(baseUrl).replace(/\/+$/, "");
    this.key = apiKey;
    this.sid = null;
  }

  #headers(extra = {}) {
    return {
      "Content-Type": "application/json",
      Accept: "application/json, text/event-stream",
      "X-API-Key": this.key,
      ...extra,
    };
  }

  /** POST a JSON-RPC message; returns { json, sid }. */
  async #post(body) {
    const headers = this.#headers(this.sid ? { "Mcp-Session-Id": this.sid } : {});
    const res = await fetch(this.base + "/mcp", {
      method: "POST",
      headers,
      body: JSON.stringify(body),
    });
    const text = await res.text();
    if (!res.ok) {
      throw new Error(`MCP HTTP ${res.status}: ${text.slice(0, 200)}`);
    }
    if (!text.trim()) {
      return { json: null, sid: res.headers.get("Mcp-Session-Id") };
    }
    let json;
    try {
      json = JSON.parse(text);
    } catch {
      const m = text.match(/^data: (.+)$/m);
      if (!m) throw new Error(`Unparseable MCP response: ${text.slice(0, 200)}`);
      json = JSON.parse(m[1]);
    }
    return { json, sid: res.headers.get("Mcp-Session-Id") };
  }

  /** Initialize a session and send the `initialized` notification. */
  async connect() {
    const { json, sid } = await this.#post({
      jsonrpc: "2.0",
      id: 1,
      method: "initialize",
      params: {
        protocolVersion: "2025-03-26",
        capabilities: {},
        clientInfo: { name: "ecosystem-cli", version: "0.1.0" },
      },
    });
    if (json.error) {
      throw new Error(`MCP initialize failed: ${json.error.message}`);
    }
    if (!sid) {
      throw new Error("Server did not return an Mcp-Session-Id header");
    }
    this.sid = sid;
    await this.#post({ jsonrpc: "2.0", method: "notifications/initialized" });
    return this;
  }

  /** Call a tool and return its text content (joined). */
  async call(name, args = {}) {
    if (!this.sid) await this.connect();
    const { json } = await this.#post({
      jsonrpc: "2.0",
      id: Date.now(),
      method: "tools/call",
      params: { name, arguments: args },
    });
    if (json.error) {
      throw new Error(json.error.message || JSON.stringify(json.error));
    }
    const content = json.result && json.result.content;
    if (Array.isArray(content)) {
      return content.map((c) => c.text || "").join("\n");
    }
    return JSON.stringify(json.result);
  }
}