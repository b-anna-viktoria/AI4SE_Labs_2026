import { McpServer } from "@modelcontextprotocol/server";
import { serveStdio } from "@modelcontextprotocol/server/stdio";
import * as z from "zod/v4";

function createServer() {
  const server = new McpServer({
    name: "hello-server",
    version: "1.0.0",
  });

  server.registerTool(
    "greet",
    {
      description: "Returns a greeting message",
      inputSchema: z.object({
        name: z.string().describe("Name of the person to greet"),
      }),
    },
    async ({ name }) => {
      return {
        content: [
          {
            type: "text",
            text: `Hello ${name}!`,
          },
        ],
      };
    }
  );

  return server;
}

void serveStdio(createServer);