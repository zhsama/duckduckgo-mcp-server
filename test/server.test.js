import { spawn } from "node:child_process";
import assert from "node:assert/strict";
import { describe, it } from "node:test";

function sendMessage(server, message) {
  return new Promise((resolve, reject) => {
    const timeout = setTimeout(() => {
      server.stdout.off("data", onData);
      reject(new Error("Timeout waiting for response"));
    }, 5000);

    function onData(data) {
      clearTimeout(timeout);
      server.stdout.off("data", onData);
      try {
        resolve(JSON.parse(data.toString()));
      } catch (error) {
        reject(new Error(`Invalid JSON response: ${data.toString()}`, { cause: error }));
      }
    }

    server.stdout.on("data", onData);
    server.stdin.write(`${JSON.stringify(message)}\n`);
  });
}

function startServer() {
  return spawn("node", ["build/index.js"], {
    cwd: process.cwd(),
    env: { ...process.env },
  });
}

async function initialize(server) {
  return sendMessage(server, {
    jsonrpc: "2.0",
    id: 1,
    method: "initialize",
    params: {
      protocolVersion: "2024-11-05",
      capabilities: {},
      clientInfo: { name: "test", version: "1.0.0" },
    },
  });
}

describe("DuckDuckGo MCP Server", () => {
  it("initializes and lists the web search tool without a provider request", async () => {
    const server = startServer();

    try {
      const initialized = await initialize(server);
      assert.equal(initialized.result.serverInfo.name, "zhsama/duckduckgo-mcp-server");

      const response = await sendMessage(server, {
        jsonrpc: "2.0",
        id: 2,
        method: "tools/list",
        params: {},
      });

      assert.equal(response.result.tools.length, 1);
      assert.equal(response.result.tools[0].name, "duckduckgo_web_search");
      assert.ok(response.result.tools[0].inputSchema.properties.query);
    } finally {
      server.kill();
    }
  });

  it("returns an MCP error for invalid search arguments", async () => {
    const server = startServer();

    try {
      await initialize(server);
      const response = await sendMessage(server, {
        jsonrpc: "2.0",
        id: 2,
        method: "tools/call",
        params: {
          name: "duckduckgo_web_search",
          arguments: { query: "x".repeat(401) },
        },
      });

      assert.equal(response.result.isError, true);
      assert.match(response.result.content[0].text, /Invalid arguments/);
    } finally {
      server.kill();
    }
  });
});
