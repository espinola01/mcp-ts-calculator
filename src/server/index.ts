import {
    McpServer,
    ResourceTemplate,
} from '@modelcontextprotocol/sdk/server/mcp.js';
import { StdioServerTransport } from '@modelcontextprotocol/sdk/server/stdio.js';
import { z } from 'zod';

// Crear un servidor MCP
const server = new McpServer({
    name: 'Calculator MCP Server',
    version: '1.0.0',
});

// Define calculator tools for each operation
server.tool(
    'add',
    'Suma dos números y devuelve el resultado.',
    {
        a: z.number(),
        b: z.number(),
    },
    async ({ a, b }) => ({
        content: [{ type: 'text', text: String(a + b) }],
    })
);

server.tool(
    'subtract',
    'Resta dos números y devuelve el resultado.',
    {
        a: z.number(),
        b: z.number(),
    },
    async ({ a, b }) => ({
        content: [{ type: 'text', text: String(a - b) }],
    })
);

server.tool(
    'multiply',
    'Multiplica dos números y devuelve el resultado.',
    {
        a: z.number(),
        b: z.number(),
    },
    async ({ a, b }) => ({
        content: [{ type: 'text', text: String(a * b) }],
    })
);

server.tool(
    'divide',
    'Divide dos números y devuelve el resultado.',
    {
        a: z.number(),
        b: z.number(),
    },
    async ({ a, b }) => {
        if (b === 0) {
            return {
                content: [
                    { type: 'text', text: 'Error: Cannot divide by zero' },
                ],
                isError: true,
            };
        }
        return {
            content: [{ type: 'text', text: String(a / b) }],
        };
    }
);

server.prompt(
    'review-code',
    'Genera una revisión detallada del código proporcionado',
    { code: z.string() },
    ({ code }) => ({
        messages: [
            {
                role: 'user',
                content: {
                    type: 'text',
                    text: `Please review this code:\n\n${code}`,
                },
            },
        ],
    })
);

server.resource(
    'greeting',
    new ResourceTemplate('greeting://{name}', {
        list: async () => {
            return {
                resources: [
                    {
                        uri: 'greeting://World',
                        name: 'World',
                        description: 'A greeting resource for the world',
                    },
                ],
            };
        },
    }),
    async (uri, { name }) => ({
        contents: [
            {
                uri: uri.href,
                text: `Hello, ${name}!`,
            },
        ],
    })
);

server.resource(
    'readFile',
    new ResourceTemplate('file://{name}', {
        list: async () => {
            return {
                resources: [
                    {
                        uri: 'file://example.txt',
                        name: 'ReadFile',
                        description: 'An example text file',
                    },
                ],
            };
        },
    }),
    async (uri, { name }) => ({
        contents: [
            {
                uri: uri.href,
                text: `Hello, ${name}!`,
            },
        ],
    })
);

// Comenzar a recibir mensajes en stdin y enviar mensajes en stdout
const transport = new StdioServerTransport();
await server.connect(transport);
