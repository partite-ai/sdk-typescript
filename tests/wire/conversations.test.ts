//  This file was auto-generated from our API Definition.

import * as PartiteAi from "../../src/api/index";
import { PartiteAiClient } from "../../src/Client";
import { mockServerPool } from "../mock-server/MockServerPool";

describe("ConversationsClient", () => {
    test("getConversation (1)", async () => {
        const server = mockServerPool.createServer();
        const client = new PartiteAiClient({ maxRetries: 0, apiKey: "test", environment: server.baseUrl });

        const rawResponseBody = {
            id: "id",
            external_id: "external_id",
            mesh: { id: "id", version_id: "version_id" },
            tags: [{ name: "name", value: "value" }],
            created_at: "2024-01-15T09:30:00Z",
            updated_at: "2024-01-15T09:30:00Z",
        };

        server
            .mockEndpoint()
            .get("/conversations/extid%3Dthread-42")
            .respondWith()
            .statusCode(200)
            .jsonBody(rawResponseBody)
            .build();

        const response = await client.conversations.getConversation({
            conversationId: "extid=thread-42",
        });
        expect(response).toEqual({
            id: "id",
            externalId: "external_id",
            mesh: {
                id: "id",
                versionId: "version_id",
            },
            tags: [
                {
                    name: "name",
                    value: "value",
                },
            ],
            createdAt: new Date("2024-01-15T09:30:00.000Z"),
            updatedAt: new Date("2024-01-15T09:30:00.000Z"),
        });
    });

    test("getConversation (2)", async () => {
        const server = mockServerPool.createServer();
        const client = new PartiteAiClient({ maxRetries: 0, apiKey: "test", environment: server.baseUrl });

        const rawResponseBody = { type: "type", title: "title", status: 1, detail: "detail" };

        server
            .mockEndpoint()
            .get("/conversations/conversation_id")
            .respondWith()
            .statusCode(404)
            .jsonBody(rawResponseBody)
            .build();

        await expect(async () => {
            return await client.conversations.getConversation({
                conversationId: "conversation_id",
            });
        }).rejects.toThrow(PartiteAi.NotFoundError);
    });

    test("listIntents (1)", async () => {
        const server = mockServerPool.createServer();
        const client = new PartiteAiClient({ maxRetries: 0, apiKey: "test", environment: server.baseUrl });

        const rawResponseBody = {
            intents: [
                {
                    name: "name",
                    description: "description",
                    schema: { key: "value" },
                    responses: [{ name: "name", schema: { key: "value" } }],
                },
            ],
        };

        server
            .mockEndpoint()
            .get("/conversations/extid%3Dthread-42/intents")
            .respondWith()
            .statusCode(200)
            .jsonBody(rawResponseBody)
            .build();

        const response = await client.conversations.listIntents({
            conversationId: "extid=thread-42",
        });
        expect(response).toEqual({
            intents: [
                {
                    name: "name",
                    description: "description",
                    schema: {
                        key: "value",
                    },
                    responses: [
                        {
                            name: "name",
                            schema: {
                                key: "value",
                            },
                        },
                    ],
                },
            ],
        });
    });

    test("listIntents (2)", async () => {
        const server = mockServerPool.createServer();
        const client = new PartiteAiClient({ maxRetries: 0, apiKey: "test", environment: server.baseUrl });

        const rawResponseBody = { type: "type", title: "title", status: 1, detail: "detail" };

        server
            .mockEndpoint()
            .get("/conversations/conversation_id/intents")
            .respondWith()
            .statusCode(404)
            .jsonBody(rawResponseBody)
            .build();

        await expect(async () => {
            return await client.conversations.listIntents({
                conversationId: "conversation_id",
            });
        }).rejects.toThrow(PartiteAi.NotFoundError);
    });

    test("listRequests (1)", async () => {
        const server = mockServerPool.createServer();
        const client = new PartiteAiClient({ maxRetries: 0, apiKey: "test", environment: server.baseUrl });

        const rawResponseBody = {
            requests: [
                {
                    id: "id",
                    status: "running",
                    input: { key: "value" },
                    tags: [{ name: "name", value: "value" }],
                    created_at: "2024-01-15T09:30:00Z",
                    response: { key: "value" },
                    tasks: [
                        {
                            kind: "client_task",
                            response_schema: { key: "value" },
                            client_task: { name: "name", input: { key: "value" } },
                            id: "id",
                        },
                    ],
                    error: "error",
                },
            ],
            next: "next",
        };

        server
            .mockEndpoint()
            .get("/conversations/extid%3Dthread-42/requests")
            .respondWith()
            .statusCode(200)
            .jsonBody(rawResponseBody)
            .build();

        const response = await client.conversations.listRequests({
            conversationId: "extid=thread-42",
        });
        expect(response).toEqual({
            requests: [
                {
                    id: "id",
                    status: "running",
                    input: {
                        key: "value",
                    },
                    tags: [
                        {
                            name: "name",
                            value: "value",
                        },
                    ],
                    createdAt: new Date("2024-01-15T09:30:00.000Z"),
                    response: {
                        key: "value",
                    },
                    tasks: [
                        {
                            kind: "client_task",
                            responseSchema: {
                                key: "value",
                            },
                            clientTask: {
                                name: "name",
                                input: {
                                    key: "value",
                                },
                            },
                            id: "id",
                        },
                    ],
                    error: "error",
                },
            ],
            next: "next",
        });
    });

    test("listRequests (2)", async () => {
        const server = mockServerPool.createServer();
        const client = new PartiteAiClient({ maxRetries: 0, apiKey: "test", environment: server.baseUrl });

        const rawResponseBody = { type: "type", title: "title", status: 1, detail: "detail" };

        server
            .mockEndpoint()
            .get("/conversations/conversation_id/requests")
            .respondWith()
            .statusCode(400)
            .jsonBody(rawResponseBody)
            .build();

        await expect(async () => {
            return await client.conversations.listRequests({
                conversationId: "conversation_id",
            });
        }).rejects.toThrow(PartiteAi.BadRequestError);
    });

    test("listRequests (3)", async () => {
        const server = mockServerPool.createServer();
        const client = new PartiteAiClient({ maxRetries: 0, apiKey: "test", environment: server.baseUrl });

        const rawResponseBody = { type: "type", title: "title", status: 1, detail: "detail" };

        server
            .mockEndpoint()
            .get("/conversations/conversation_id/requests")
            .respondWith()
            .statusCode(404)
            .jsonBody(rawResponseBody)
            .build();

        await expect(async () => {
            return await client.conversations.listRequests({
                conversationId: "conversation_id",
            });
        }).rejects.toThrow(PartiteAi.NotFoundError);
    });

    test("getRequest (1)", async () => {
        const server = mockServerPool.createServer();
        const client = new PartiteAiClient({ maxRetries: 0, apiKey: "test", environment: server.baseUrl });

        const rawResponseBody = {
            id: "id",
            status: "running",
            input: { key: "value" },
            tags: [{ name: "name", value: "value" }],
            created_at: "2024-01-15T09:30:00Z",
            response: { key: "value" },
            tasks: [
                {
                    kind: "client_task",
                    response_schema: { key: "value" },
                    client_task: { name: "name", input: { key: "value" } },
                    id: "id",
                },
            ],
            error: "error",
        };

        server
            .mockEndpoint()
            .get("/conversations/extid%3Dthread-42/requests/request_id")
            .respondWith()
            .statusCode(200)
            .jsonBody(rawResponseBody)
            .build();

        const response = await client.conversations.getRequest({
            conversationId: "extid=thread-42",
            requestId: "request_id",
        });
        expect(response).toEqual({
            id: "id",
            status: "running",
            input: {
                key: "value",
            },
            tags: [
                {
                    name: "name",
                    value: "value",
                },
            ],
            createdAt: new Date("2024-01-15T09:30:00.000Z"),
            response: {
                key: "value",
            },
            tasks: [
                {
                    kind: "client_task",
                    responseSchema: {
                        key: "value",
                    },
                    clientTask: {
                        name: "name",
                        input: {
                            key: "value",
                        },
                    },
                    id: "id",
                },
            ],
            error: "error",
        });
    });

    test("getRequest (2)", async () => {
        const server = mockServerPool.createServer();
        const client = new PartiteAiClient({ maxRetries: 0, apiKey: "test", environment: server.baseUrl });

        const rawResponseBody = { type: "type", title: "title", status: 1, detail: "detail" };

        server
            .mockEndpoint()
            .get("/conversations/conversation_id/requests/request_id")
            .respondWith()
            .statusCode(404)
            .jsonBody(rawResponseBody)
            .build();

        await expect(async () => {
            return await client.conversations.getRequest({
                conversationId: "conversation_id",
                requestId: "request_id",
            });
        }).rejects.toThrow(PartiteAi.NotFoundError);
    });

    test("getRequest (3)", async () => {
        const server = mockServerPool.createServer();
        const client = new PartiteAiClient({ maxRetries: 0, apiKey: "test", environment: server.baseUrl });

        const rawResponseBody = { type: "type", title: "title", status: 1, detail: "detail" };

        server
            .mockEndpoint()
            .get("/conversations/conversation_id/requests/request_id")
            .respondWith()
            .statusCode(406)
            .jsonBody(rawResponseBody)
            .build();

        await expect(async () => {
            return await client.conversations.getRequest({
                conversationId: "conversation_id",
                requestId: "request_id",
            });
        }).rejects.toThrow(PartiteAi.NotAcceptableError);
    });

    test("streamRequestEvents (1)", async () => {
        const server = mockServerPool.createServer();
        const client = new PartiteAiClient({ maxRetries: 0, apiKey: "test", environment: server.baseUrl });

        const rawResponseBody =
            'event: \ndata: {"conversation_id":"conversation_id","request_id":"request_id","type":"started"}\n\n';

        server
            .mockEndpoint()
            .get("/conversations/extid%3Dthread-42/requests/request_id/events")
            .respondWith()
            .statusCode(200)
            .sseBody(rawResponseBody)
            .build();

        const response = await client.conversations.streamRequestEvents({
            conversationId: "extid=thread-42",
            requestId: "request_id",
        });
        const events: unknown[] = [];
        for await (const event of response) {
            events.push(event);
        }
        expect(events).toEqual([
            {
                type: "started",
                conversationId: "conversation_id",
                requestId: "request_id",
            },
        ]);
    });

    test("streamRequestEvents (2)", async () => {
        const server = mockServerPool.createServer();
        const client = new PartiteAiClient({ maxRetries: 0, apiKey: "test", environment: server.baseUrl });

        const rawResponseBody = { type: "type", title: "title", status: 1, detail: "detail" };

        server
            .mockEndpoint()
            .get("/conversations/conversation_id/requests/request_id/events")
            .respondWith()
            .statusCode(400)
            .jsonBody(rawResponseBody)
            .build();

        await expect(async () => {
            return await client.conversations.streamRequestEvents({
                conversationId: "conversation_id",
                requestId: "request_id",
            });
        }).rejects.toThrow(PartiteAi.BadRequestError);
    });

    test("streamRequestEvents (3)", async () => {
        const server = mockServerPool.createServer();
        const client = new PartiteAiClient({ maxRetries: 0, apiKey: "test", environment: server.baseUrl });

        const rawResponseBody = { type: "type", title: "title", status: 1, detail: "detail" };

        server
            .mockEndpoint()
            .get("/conversations/conversation_id/requests/request_id/events")
            .respondWith()
            .statusCode(404)
            .jsonBody(rawResponseBody)
            .build();

        await expect(async () => {
            return await client.conversations.streamRequestEvents({
                conversationId: "conversation_id",
                requestId: "request_id",
            });
        }).rejects.toThrow(PartiteAi.NotFoundError);
    });

    test("streamRequestEvents (4)", async () => {
        const server = mockServerPool.createServer();
        const client = new PartiteAiClient({ maxRetries: 0, apiKey: "test", environment: server.baseUrl });

        const rawResponseBody = { type: "type", title: "title", status: 1, detail: "detail" };

        server
            .mockEndpoint()
            .get("/conversations/conversation_id/requests/request_id/events")
            .respondWith()
            .statusCode(406)
            .jsonBody(rawResponseBody)
            .build();

        await expect(async () => {
            return await client.conversations.streamRequestEvents({
                conversationId: "conversation_id",
                requestId: "request_id",
            });
        }).rejects.toThrow(PartiteAi.NotAcceptableError);
    });

    test("cancelRequest (1)", async () => {
        const server = mockServerPool.createServer();
        const client = new PartiteAiClient({ maxRetries: 0, apiKey: "test", environment: server.baseUrl });

        const rawResponseBody = {
            id: "id",
            status: "running",
            input: { key: "value" },
            tags: [{ name: "name", value: "value" }],
            created_at: "2024-01-15T09:30:00Z",
            response: { key: "value" },
            tasks: [
                {
                    kind: "client_task",
                    response_schema: { key: "value" },
                    client_task: { name: "name", input: { key: "value" } },
                    id: "id",
                },
            ],
            error: "error",
        };

        server
            .mockEndpoint()
            .post("/conversations/extid%3Dthread-42/requests/request_id/cancel")
            .respondWith()
            .statusCode(200)
            .jsonBody(rawResponseBody)
            .build();

        const response = await client.conversations.cancelRequest({
            conversationId: "extid=thread-42",
            requestId: "request_id",
        });
        expect(response).toEqual({
            id: "id",
            status: "running",
            input: {
                key: "value",
            },
            tags: [
                {
                    name: "name",
                    value: "value",
                },
            ],
            createdAt: new Date("2024-01-15T09:30:00.000Z"),
            response: {
                key: "value",
            },
            tasks: [
                {
                    kind: "client_task",
                    responseSchema: {
                        key: "value",
                    },
                    clientTask: {
                        name: "name",
                        input: {
                            key: "value",
                        },
                    },
                    id: "id",
                },
            ],
            error: "error",
        });
    });

    test("cancelRequest (2)", async () => {
        const server = mockServerPool.createServer();
        const client = new PartiteAiClient({ maxRetries: 0, apiKey: "test", environment: server.baseUrl });

        const rawResponseBody = { type: "type", title: "title", status: 1, detail: "detail" };

        server
            .mockEndpoint()
            .post("/conversations/conversation_id/requests/request_id/cancel")
            .respondWith()
            .statusCode(404)
            .jsonBody(rawResponseBody)
            .build();

        await expect(async () => {
            return await client.conversations.cancelRequest({
                conversationId: "conversation_id",
                requestId: "request_id",
            });
        }).rejects.toThrow(PartiteAi.NotFoundError);
    });

    test("completeTask (1)", async () => {
        const server = mockServerPool.createServer();
        const client = new PartiteAiClient({ maxRetries: 0, apiKey: "test", environment: server.baseUrl });
        const rawRequestBody = { key: "value" };
        const rawResponseBody = {
            id: "id",
            status: "running",
            input: { key: "value" },
            tags: [{ name: "name", value: "value" }],
            created_at: "2024-01-15T09:30:00Z",
            response: { key: "value" },
            tasks: [
                {
                    kind: "client_task",
                    response_schema: { key: "value" },
                    client_task: { name: "name", input: { key: "value" } },
                    id: "id",
                },
            ],
            error: "error",
        };

        server
            .mockEndpoint()
            .post("/conversations/extid%3Dthread-42/requests/request_id/tasks/task_id/complete")
            .jsonBody(rawRequestBody)
            .respondWith()
            .statusCode(200)
            .jsonBody(rawResponseBody)
            .build();

        const response = await client.conversations.completeTask({
            conversationId: "extid=thread-42",
            requestId: "request_id",
            taskId: "task_id",
            body: {
                key: "value",
            },
        });
        expect(response).toEqual({
            id: "id",
            status: "running",
            input: {
                key: "value",
            },
            tags: [
                {
                    name: "name",
                    value: "value",
                },
            ],
            createdAt: new Date("2024-01-15T09:30:00.000Z"),
            response: {
                key: "value",
            },
            tasks: [
                {
                    kind: "client_task",
                    responseSchema: {
                        key: "value",
                    },
                    clientTask: {
                        name: "name",
                        input: {
                            key: "value",
                        },
                    },
                    id: "id",
                },
            ],
            error: "error",
        });
    });

    test("completeTask (2)", async () => {
        const server = mockServerPool.createServer();
        const client = new PartiteAiClient({ maxRetries: 0, apiKey: "test", environment: server.baseUrl });
        const rawRequestBody = { string: { key: "value" } };
        const rawResponseBody = { type: "type", title: "title", status: 1, detail: "detail" };

        server
            .mockEndpoint()
            .post("/conversations/conversation_id/requests/request_id/tasks/task_id/complete")
            .jsonBody(rawRequestBody)
            .respondWith()
            .statusCode(400)
            .jsonBody(rawResponseBody)
            .build();

        await expect(async () => {
            return await client.conversations.completeTask({
                conversationId: "conversation_id",
                requestId: "request_id",
                taskId: "task_id",
                body: {
                    string: {
                        key: "value",
                    },
                },
            });
        }).rejects.toThrow(PartiteAi.BadRequestError);
    });

    test("completeTask (3)", async () => {
        const server = mockServerPool.createServer();
        const client = new PartiteAiClient({ maxRetries: 0, apiKey: "test", environment: server.baseUrl });
        const rawRequestBody = { string: { key: "value" } };
        const rawResponseBody = { type: "type", title: "title", status: 1, detail: "detail" };

        server
            .mockEndpoint()
            .post("/conversations/conversation_id/requests/request_id/tasks/task_id/complete")
            .jsonBody(rawRequestBody)
            .respondWith()
            .statusCode(404)
            .jsonBody(rawResponseBody)
            .build();

        await expect(async () => {
            return await client.conversations.completeTask({
                conversationId: "conversation_id",
                requestId: "request_id",
                taskId: "task_id",
                body: {
                    string: {
                        key: "value",
                    },
                },
            });
        }).rejects.toThrow(PartiteAi.NotFoundError);
    });

    test("completeTask (4)", async () => {
        const server = mockServerPool.createServer();
        const client = new PartiteAiClient({ maxRetries: 0, apiKey: "test", environment: server.baseUrl });
        const rawRequestBody = { string: { key: "value" } };
        const rawResponseBody = { type: "type", title: "title", status: 1, detail: "detail" };

        server
            .mockEndpoint()
            .post("/conversations/conversation_id/requests/request_id/tasks/task_id/complete")
            .jsonBody(rawRequestBody)
            .respondWith()
            .statusCode(409)
            .jsonBody(rawResponseBody)
            .build();

        await expect(async () => {
            return await client.conversations.completeTask({
                conversationId: "conversation_id",
                requestId: "request_id",
                taskId: "task_id",
                body: {
                    string: {
                        key: "value",
                    },
                },
            });
        }).rejects.toThrow(PartiteAi.ConflictError);
    });

    test("completeTask (5)", async () => {
        const server = mockServerPool.createServer();
        const client = new PartiteAiClient({ maxRetries: 0, apiKey: "test", environment: server.baseUrl });
        const rawRequestBody = { string: { key: "value" } };
        const rawResponseBody = { type: "type", title: "title", status: 1, detail: "detail" };

        server
            .mockEndpoint()
            .post("/conversations/conversation_id/requests/request_id/tasks/task_id/complete")
            .jsonBody(rawRequestBody)
            .respondWith()
            .statusCode(413)
            .jsonBody(rawResponseBody)
            .build();

        await expect(async () => {
            return await client.conversations.completeTask({
                conversationId: "conversation_id",
                requestId: "request_id",
                taskId: "task_id",
                body: {
                    string: {
                        key: "value",
                    },
                },
            });
        }).rejects.toThrow(PartiteAi.ContentTooLargeError);
    });

    test("cancelTask (1)", async () => {
        const server = mockServerPool.createServer();
        const client = new PartiteAiClient({ maxRetries: 0, apiKey: "test", environment: server.baseUrl });

        const rawResponseBody = {
            id: "id",
            status: "running",
            input: { key: "value" },
            tags: [{ name: "name", value: "value" }],
            created_at: "2024-01-15T09:30:00Z",
            response: { key: "value" },
            tasks: [
                {
                    kind: "client_task",
                    response_schema: { key: "value" },
                    client_task: { name: "name", input: { key: "value" } },
                    id: "id",
                },
            ],
            error: "error",
        };

        server
            .mockEndpoint()
            .post("/conversations/extid%3Dthread-42/requests/request_id/tasks/task_id/cancel")
            .respondWith()
            .statusCode(200)
            .jsonBody(rawResponseBody)
            .build();

        const response = await client.conversations.cancelTask({
            conversationId: "extid=thread-42",
            requestId: "request_id",
            taskId: "task_id",
        });
        expect(response).toEqual({
            id: "id",
            status: "running",
            input: {
                key: "value",
            },
            tags: [
                {
                    name: "name",
                    value: "value",
                },
            ],
            createdAt: new Date("2024-01-15T09:30:00.000Z"),
            response: {
                key: "value",
            },
            tasks: [
                {
                    kind: "client_task",
                    responseSchema: {
                        key: "value",
                    },
                    clientTask: {
                        name: "name",
                        input: {
                            key: "value",
                        },
                    },
                    id: "id",
                },
            ],
            error: "error",
        });
    });

    test("cancelTask (2)", async () => {
        const server = mockServerPool.createServer();
        const client = new PartiteAiClient({ maxRetries: 0, apiKey: "test", environment: server.baseUrl });

        const rawResponseBody = { type: "type", title: "title", status: 1, detail: "detail" };

        server
            .mockEndpoint()
            .post("/conversations/conversation_id/requests/request_id/tasks/task_id/cancel")
            .respondWith()
            .statusCode(404)
            .jsonBody(rawResponseBody)
            .build();

        await expect(async () => {
            return await client.conversations.cancelTask({
                conversationId: "conversation_id",
                requestId: "request_id",
                taskId: "task_id",
            });
        }).rejects.toThrow(PartiteAi.NotFoundError);
    });

    test("cancelTask (3)", async () => {
        const server = mockServerPool.createServer();
        const client = new PartiteAiClient({ maxRetries: 0, apiKey: "test", environment: server.baseUrl });

        const rawResponseBody = { type: "type", title: "title", status: 1, detail: "detail" };

        server
            .mockEndpoint()
            .post("/conversations/conversation_id/requests/request_id/tasks/task_id/cancel")
            .respondWith()
            .statusCode(409)
            .jsonBody(rawResponseBody)
            .build();

        await expect(async () => {
            return await client.conversations.cancelTask({
                conversationId: "conversation_id",
                requestId: "request_id",
                taskId: "task_id",
            });
        }).rejects.toThrow(PartiteAi.ConflictError);
    });

    test("listResources (1)", async () => {
        const server = mockServerPool.createServer();
        const client = new PartiteAiClient({ maxRetries: 0, apiKey: "test", environment: server.baseUrl });

        const rawResponseBody = {
            resources: [
                {
                    reference: { key: "value" },
                    kind: "file",
                    name: "name",
                    description: "description",
                    mime_type: "mime_type",
                    user_only: true,
                    of: { key: "value" },
                },
            ],
        };

        server
            .mockEndpoint()
            .get("/conversations/extid%3Dthread-42/resources")
            .respondWith()
            .statusCode(200)
            .jsonBody(rawResponseBody)
            .build();

        const response = await client.conversations.listResources({
            conversationId: "extid=thread-42",
        });
        expect(response).toEqual({
            resources: [
                {
                    reference: {
                        key: "value",
                    },
                    kind: "file",
                    name: "name",
                    description: "description",
                    mimeType: "mime_type",
                    userOnly: true,
                    of: {
                        key: "value",
                    },
                },
            ],
        });
    });

    test("listResources (2)", async () => {
        const server = mockServerPool.createServer();
        const client = new PartiteAiClient({ maxRetries: 0, apiKey: "test", environment: server.baseUrl });

        const rawResponseBody = { type: "type", title: "title", status: 1, detail: "detail" };

        server
            .mockEndpoint()
            .get("/conversations/conversation_id/resources")
            .respondWith()
            .statusCode(404)
            .jsonBody(rawResponseBody)
            .build();

        await expect(async () => {
            return await client.conversations.listResources({
                conversationId: "conversation_id",
            });
        }).rejects.toThrow(PartiteAi.NotFoundError);
    });
});
