//  This file was auto-generated from our API Definition.

import * as PartiteAi from "../../src/api/index";
import { PartiteAiClient } from "../../src/Client";
import { mockServerPool } from "../mock-server/MockServerPool";

describe("ConversationsClient", () => {
    test("createEmptyConversation (1)", async () => {
        const server = mockServerPool.createServer();
        const client = new PartiteAiClient({
            maxRetries: 0,
            keyId: "test",
            keySecret: "test",
            environment: server.baseUrl,
        });
        const rawRequestBody = {};
        const rawResponseBody = {
            conversation_id: "conversation_id",
            intents: [{ name: "name", description: "description", schema: { key: "value" }, responses: [{}] }],
        };

        server
            .mockEndpoint()
            .post("/conversations/new")
            .jsonBody(rawRequestBody)
            .respondWith()
            .statusCode(200)
            .jsonBody(rawResponseBody)
            .build();

        const response = await client.conversations.createEmptyConversation({
            meshId: "mesh_id",
        });
        expect(response).toEqual({
            conversationId: "conversation_id",
            intents: [
                {
                    name: "name",
                    description: "description",
                    schema: {
                        key: "value",
                    },
                    responses: [{}],
                },
            ],
        });
    });

    test("createEmptyConversation (2)", async () => {
        const server = mockServerPool.createServer();
        const client = new PartiteAiClient({
            maxRetries: 0,
            keyId: "test",
            keySecret: "test",
            environment: server.baseUrl,
        });
        const rawRequestBody = {};
        const rawResponseBody = { error: "error" };

        server
            .mockEndpoint()
            .post("/conversations/new")
            .jsonBody(rawRequestBody)
            .respondWith()
            .statusCode(400)
            .jsonBody(rawResponseBody)
            .build();

        await expect(async () => {
            return await client.conversations.createEmptyConversation({
                meshId: "mesh_id",
            });
        }).rejects.toThrow(PartiteAi.BadRequestError);
    });

    test("createEmptyConversation (3)", async () => {
        const server = mockServerPool.createServer();
        const client = new PartiteAiClient({
            maxRetries: 0,
            keyId: "test",
            keySecret: "test",
            environment: server.baseUrl,
        });
        const rawRequestBody = {};
        const rawResponseBody = { error: "error" };

        server
            .mockEndpoint()
            .post("/conversations/new")
            .jsonBody(rawRequestBody)
            .respondWith()
            .statusCode(404)
            .jsonBody(rawResponseBody)
            .build();

        await expect(async () => {
            return await client.conversations.createEmptyConversation({
                meshId: "mesh_id",
            });
        }).rejects.toThrow(PartiteAi.NotFoundError);
    });

    test("createEmptyConversation (4)", async () => {
        const server = mockServerPool.createServer();
        const client = new PartiteAiClient({
            maxRetries: 0,
            keyId: "test",
            keySecret: "test",
            environment: server.baseUrl,
        });
        const rawRequestBody = {};
        const rawResponseBody = { error: "error" };

        server
            .mockEndpoint()
            .post("/conversations/new")
            .jsonBody(rawRequestBody)
            .respondWith()
            .statusCode(409)
            .jsonBody(rawResponseBody)
            .build();

        await expect(async () => {
            return await client.conversations.createEmptyConversation({
                meshId: "mesh_id",
            });
        }).rejects.toThrow(PartiteAi.ConflictError);
    });

    test("createEmptyConversation (5)", async () => {
        const server = mockServerPool.createServer();
        const client = new PartiteAiClient({
            maxRetries: 0,
            keyId: "test",
            keySecret: "test",
            environment: server.baseUrl,
        });
        const rawRequestBody = {};
        const rawResponseBody = { error: "error" };

        server
            .mockEndpoint()
            .post("/conversations/new")
            .jsonBody(rawRequestBody)
            .respondWith()
            .statusCode(500)
            .jsonBody(rawResponseBody)
            .build();

        await expect(async () => {
            return await client.conversations.createEmptyConversation({
                meshId: "mesh_id",
            });
        }).rejects.toThrow(PartiteAi.InternalServerError);
    });

    test("getIntentsForNewConversation (1)", async () => {
        const server = mockServerPool.createServer();
        const client = new PartiteAiClient({
            maxRetries: 0,
            keyId: "test",
            keySecret: "test",
            environment: server.baseUrl,
        });

        const rawResponseBody = {
            intents: [{ name: "name", description: "description", schema: { key: "value" }, responses: [{}] }],
        };

        server
            .mockEndpoint()
            .get("/conversations/new/intents")
            .respondWith()
            .statusCode(200)
            .jsonBody(rawResponseBody)
            .build();

        const response = await client.conversations.getIntentsForNewConversation({
            meshId: "mesh_id",
        });
        expect(response).toEqual({
            intents: [
                {
                    name: "name",
                    description: "description",
                    schema: {
                        key: "value",
                    },
                    responses: [{}],
                },
            ],
        });
    });

    test("getIntentsForNewConversation (2)", async () => {
        const server = mockServerPool.createServer();
        const client = new PartiteAiClient({
            maxRetries: 0,
            keyId: "test",
            keySecret: "test",
            environment: server.baseUrl,
        });

        const rawResponseBody = { error: "error" };

        server
            .mockEndpoint()
            .get("/conversations/new/intents")
            .respondWith()
            .statusCode(400)
            .jsonBody(rawResponseBody)
            .build();

        await expect(async () => {
            return await client.conversations.getIntentsForNewConversation({
                meshId: "mesh_id",
            });
        }).rejects.toThrow(PartiteAi.BadRequestError);
    });

    test("getIntentsForNewConversation (3)", async () => {
        const server = mockServerPool.createServer();
        const client = new PartiteAiClient({
            maxRetries: 0,
            keyId: "test",
            keySecret: "test",
            environment: server.baseUrl,
        });

        const rawResponseBody = { error: "error" };

        server
            .mockEndpoint()
            .get("/conversations/new/intents")
            .respondWith()
            .statusCode(404)
            .jsonBody(rawResponseBody)
            .build();

        await expect(async () => {
            return await client.conversations.getIntentsForNewConversation({
                meshId: "mesh_id",
            });
        }).rejects.toThrow(PartiteAi.NotFoundError);
    });

    test("getIntentsForNewConversation (4)", async () => {
        const server = mockServerPool.createServer();
        const client = new PartiteAiClient({
            maxRetries: 0,
            keyId: "test",
            keySecret: "test",
            environment: server.baseUrl,
        });

        const rawResponseBody = { error: "error" };

        server
            .mockEndpoint()
            .get("/conversations/new/intents")
            .respondWith()
            .statusCode(500)
            .jsonBody(rawResponseBody)
            .build();

        await expect(async () => {
            return await client.conversations.getIntentsForNewConversation({
                meshId: "mesh_id",
            });
        }).rejects.toThrow(PartiteAi.InternalServerError);
    });

    test("getConversation (1)", async () => {
        const server = mockServerPool.createServer();
        const client = new PartiteAiClient({
            maxRetries: 0,
            keyId: "test",
            keySecret: "test",
            environment: server.baseUrl,
        });

        const rawResponseBody = {
            conversation_id: "conversation_id",
            external_id: "external_id",
            mesh_id: "mesh_id",
            mesh_version_id: "mesh_version_id",
            tags: [{ name: "name", value: "value" }],
            created_at: "2024-01-15T09:30:00Z",
            updated_at: "2024-01-15T09:30:00Z",
        };

        server
            .mockEndpoint()
            .get("/conversations/conversation_id")
            .respondWith()
            .statusCode(200)
            .jsonBody(rawResponseBody)
            .build();

        const response = await client.conversations.getConversation({
            conversationId: "conversation_id",
        });
        expect(response).toEqual({
            conversationId: "conversation_id",
            externalId: "external_id",
            meshId: "mesh_id",
            meshVersionId: "mesh_version_id",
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
        const client = new PartiteAiClient({
            maxRetries: 0,
            keyId: "test",
            keySecret: "test",
            environment: server.baseUrl,
        });

        const rawResponseBody = { error: "error" };

        server
            .mockEndpoint()
            .get("/conversations/conversation_id")
            .respondWith()
            .statusCode(400)
            .jsonBody(rawResponseBody)
            .build();

        await expect(async () => {
            return await client.conversations.getConversation({
                conversationId: "conversation_id",
            });
        }).rejects.toThrow(PartiteAi.BadRequestError);
    });

    test("getConversation (3)", async () => {
        const server = mockServerPool.createServer();
        const client = new PartiteAiClient({
            maxRetries: 0,
            keyId: "test",
            keySecret: "test",
            environment: server.baseUrl,
        });

        const rawResponseBody = { error: "error" };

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

    test("getConversation (4)", async () => {
        const server = mockServerPool.createServer();
        const client = new PartiteAiClient({
            maxRetries: 0,
            keyId: "test",
            keySecret: "test",
            environment: server.baseUrl,
        });

        const rawResponseBody = { error: "error" };

        server
            .mockEndpoint()
            .get("/conversations/conversation_id")
            .respondWith()
            .statusCode(500)
            .jsonBody(rawResponseBody)
            .build();

        await expect(async () => {
            return await client.conversations.getConversation({
                conversationId: "conversation_id",
            });
        }).rejects.toThrow(PartiteAi.InternalServerError);
    });

    test("getIntentsForConversation (1)", async () => {
        const server = mockServerPool.createServer();
        const client = new PartiteAiClient({
            maxRetries: 0,
            keyId: "test",
            keySecret: "test",
            environment: server.baseUrl,
        });

        const rawResponseBody = {
            intents: [{ name: "name", description: "description", schema: { key: "value" }, responses: [{}] }],
        };

        server
            .mockEndpoint()
            .get("/conversations/conversation_id/intents")
            .respondWith()
            .statusCode(200)
            .jsonBody(rawResponseBody)
            .build();

        const response = await client.conversations.getIntentsForConversation({
            conversationId: "conversation_id",
        });
        expect(response).toEqual({
            intents: [
                {
                    name: "name",
                    description: "description",
                    schema: {
                        key: "value",
                    },
                    responses: [{}],
                },
            ],
        });
    });

    test("getIntentsForConversation (2)", async () => {
        const server = mockServerPool.createServer();
        const client = new PartiteAiClient({
            maxRetries: 0,
            keyId: "test",
            keySecret: "test",
            environment: server.baseUrl,
        });

        const rawResponseBody = { error: "error" };

        server
            .mockEndpoint()
            .get("/conversations/conversation_id/intents")
            .respondWith()
            .statusCode(400)
            .jsonBody(rawResponseBody)
            .build();

        await expect(async () => {
            return await client.conversations.getIntentsForConversation({
                conversationId: "conversation_id",
            });
        }).rejects.toThrow(PartiteAi.BadRequestError);
    });

    test("getIntentsForConversation (3)", async () => {
        const server = mockServerPool.createServer();
        const client = new PartiteAiClient({
            maxRetries: 0,
            keyId: "test",
            keySecret: "test",
            environment: server.baseUrl,
        });

        const rawResponseBody = { error: "error" };

        server
            .mockEndpoint()
            .get("/conversations/conversation_id/intents")
            .respondWith()
            .statusCode(404)
            .jsonBody(rawResponseBody)
            .build();

        await expect(async () => {
            return await client.conversations.getIntentsForConversation({
                conversationId: "conversation_id",
            });
        }).rejects.toThrow(PartiteAi.NotFoundError);
    });

    test("getIntentsForConversation (4)", async () => {
        const server = mockServerPool.createServer();
        const client = new PartiteAiClient({
            maxRetries: 0,
            keyId: "test",
            keySecret: "test",
            environment: server.baseUrl,
        });

        const rawResponseBody = { error: "error" };

        server
            .mockEndpoint()
            .get("/conversations/conversation_id/intents")
            .respondWith()
            .statusCode(500)
            .jsonBody(rawResponseBody)
            .build();

        await expect(async () => {
            return await client.conversations.getIntentsForConversation({
                conversationId: "conversation_id",
            });
        }).rejects.toThrow(PartiteAi.InternalServerError);
    });

    test("getConversationRequests (1)", async () => {
        const server = mockServerPool.createServer();
        const client = new PartiteAiClient({
            maxRetries: 0,
            keyId: "test",
            keySecret: "test",
            environment: server.baseUrl,
        });

        const rawResponseBody = {
            requests: [
                {
                    request_id: "request_id",
                    input_message: { key: "value" },
                    status: "active",
                    tags: [{ name: "name", value: "value" }],
                    events: [
                        {
                            type: "task",
                            id: "id",
                            data: { input: { key: "value" }, task_type: "task_type", output_schema: { key: "value" } },
                        },
                    ],
                },
            ],
        };

        server
            .mockEndpoint()
            .get("/conversations/conversation_id/requests")
            .respondWith()
            .statusCode(200)
            .jsonBody(rawResponseBody)
            .build();

        const response = await client.conversations.getConversationRequests({
            conversationId: "conversation_id",
        });
        expect(response).toEqual({
            requests: [
                {
                    requestId: "request_id",
                    inputMessage: {
                        key: "value",
                    },
                    status: "active",
                    tags: [
                        {
                            name: "name",
                            value: "value",
                        },
                    ],
                    events: [
                        {
                            type: "task",
                            id: "id",
                            data: {
                                input: {
                                    key: "value",
                                },
                                taskType: "task_type",
                                outputSchema: {
                                    key: "value",
                                },
                            },
                        },
                    ],
                },
            ],
        });
    });

    test("getConversationRequests (2)", async () => {
        const server = mockServerPool.createServer();
        const client = new PartiteAiClient({
            maxRetries: 0,
            keyId: "test",
            keySecret: "test",
            environment: server.baseUrl,
        });

        const rawResponseBody = { error: "error" };

        server
            .mockEndpoint()
            .get("/conversations/conversation_id/requests")
            .respondWith()
            .statusCode(400)
            .jsonBody(rawResponseBody)
            .build();

        await expect(async () => {
            return await client.conversations.getConversationRequests({
                conversationId: "conversation_id",
            });
        }).rejects.toThrow(PartiteAi.BadRequestError);
    });

    test("getConversationRequests (3)", async () => {
        const server = mockServerPool.createServer();
        const client = new PartiteAiClient({
            maxRetries: 0,
            keyId: "test",
            keySecret: "test",
            environment: server.baseUrl,
        });

        const rawResponseBody = { error: "error" };

        server
            .mockEndpoint()
            .get("/conversations/conversation_id/requests")
            .respondWith()
            .statusCode(404)
            .jsonBody(rawResponseBody)
            .build();

        await expect(async () => {
            return await client.conversations.getConversationRequests({
                conversationId: "conversation_id",
            });
        }).rejects.toThrow(PartiteAi.NotFoundError);
    });

    test("getConversationRequests (4)", async () => {
        const server = mockServerPool.createServer();
        const client = new PartiteAiClient({
            maxRetries: 0,
            keyId: "test",
            keySecret: "test",
            environment: server.baseUrl,
        });

        const rawResponseBody = { error: "error" };

        server
            .mockEndpoint()
            .get("/conversations/conversation_id/requests")
            .respondWith()
            .statusCode(500)
            .jsonBody(rawResponseBody)
            .build();

        await expect(async () => {
            return await client.conversations.getConversationRequests({
                conversationId: "conversation_id",
            });
        }).rejects.toThrow(PartiteAi.InternalServerError);
    });

    test("cancelRequest (1)", async () => {
        const server = mockServerPool.createServer();
        const client = new PartiteAiClient({
            maxRetries: 0,
            keyId: "test",
            keySecret: "test",
            environment: server.baseUrl,
        });

        server
            .mockEndpoint()
            .post("/conversations/conversation_id/requests/request_id/cancel")
            .respondWith()
            .statusCode(200)
            .build();

        const response = await client.conversations.cancelRequest({
            conversationId: "conversation_id",
            requestId: "request_id",
        });
        expect(response).toEqual(undefined);
    });

    test("cancelRequest (2)", async () => {
        const server = mockServerPool.createServer();
        const client = new PartiteAiClient({
            maxRetries: 0,
            keyId: "test",
            keySecret: "test",
            environment: server.baseUrl,
        });

        const rawResponseBody = { error: "error" };

        server
            .mockEndpoint()
            .post("/conversations/conversation_id/requests/request_id/cancel")
            .respondWith()
            .statusCode(400)
            .jsonBody(rawResponseBody)
            .build();

        await expect(async () => {
            return await client.conversations.cancelRequest({
                conversationId: "conversation_id",
                requestId: "request_id",
            });
        }).rejects.toThrow(PartiteAi.BadRequestError);
    });

    test("cancelRequest (3)", async () => {
        const server = mockServerPool.createServer();
        const client = new PartiteAiClient({
            maxRetries: 0,
            keyId: "test",
            keySecret: "test",
            environment: server.baseUrl,
        });

        const rawResponseBody = { error: "error" };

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

    test("cancelRequest (4)", async () => {
        const server = mockServerPool.createServer();
        const client = new PartiteAiClient({
            maxRetries: 0,
            keyId: "test",
            keySecret: "test",
            environment: server.baseUrl,
        });

        const rawResponseBody = { error: "error" };

        server
            .mockEndpoint()
            .post("/conversations/conversation_id/requests/request_id/cancel")
            .respondWith()
            .statusCode(409)
            .jsonBody(rawResponseBody)
            .build();

        await expect(async () => {
            return await client.conversations.cancelRequest({
                conversationId: "conversation_id",
                requestId: "request_id",
            });
        }).rejects.toThrow(PartiteAi.ConflictError);
    });

    test("cancelRequest (5)", async () => {
        const server = mockServerPool.createServer();
        const client = new PartiteAiClient({
            maxRetries: 0,
            keyId: "test",
            keySecret: "test",
            environment: server.baseUrl,
        });

        const rawResponseBody = { error: "error" };

        server
            .mockEndpoint()
            .post("/conversations/conversation_id/requests/request_id/cancel")
            .respondWith()
            .statusCode(500)
            .jsonBody(rawResponseBody)
            .build();

        await expect(async () => {
            return await client.conversations.cancelRequest({
                conversationId: "conversation_id",
                requestId: "request_id",
            });
        }).rejects.toThrow(PartiteAi.InternalServerError);
    });

    test("completeTask (1)", async () => {
        const server = mockServerPool.createServer();
        const client = new PartiteAiClient({
            maxRetries: 0,
            keyId: "test",
            keySecret: "test",
            environment: server.baseUrl,
        });
        const rawRequestBody = { key: "value" };

        server
            .mockEndpoint()
            .post("/conversations/conversation_id/requests/request_id/tasks/task_id/complete")
            .jsonBody(rawRequestBody)
            .respondWith()
            .statusCode(200)
            .build();

        const response = await client.conversations.completeTask({
            conversationId: "conversation_id",
            requestId: "request_id",
            taskId: "task_id",
            body: {
                key: "value",
            },
        });
        expect(response).toEqual(undefined);
    });

    test("completeTask (2)", async () => {
        const server = mockServerPool.createServer();
        const client = new PartiteAiClient({
            maxRetries: 0,
            keyId: "test",
            keySecret: "test",
            environment: server.baseUrl,
        });
        const rawRequestBody = { string: { key: "value" } };
        const rawResponseBody = { error: "error" };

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
        const client = new PartiteAiClient({
            maxRetries: 0,
            keyId: "test",
            keySecret: "test",
            environment: server.baseUrl,
        });
        const rawRequestBody = { string: { key: "value" } };
        const rawResponseBody = { error: "error" };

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
        const client = new PartiteAiClient({
            maxRetries: 0,
            keyId: "test",
            keySecret: "test",
            environment: server.baseUrl,
        });
        const rawRequestBody = { string: { key: "value" } };
        const rawResponseBody = { error: "error" };

        server
            .mockEndpoint()
            .post("/conversations/conversation_id/requests/request_id/tasks/task_id/complete")
            .jsonBody(rawRequestBody)
            .respondWith()
            .statusCode(500)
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
        }).rejects.toThrow(PartiteAi.InternalServerError);
    });

    test("getRequestEvents (1)", async () => {
        const server = mockServerPool.createServer();
        const client = new PartiteAiClient({
            maxRetries: 0,
            keyId: "test",
            keySecret: "test",
            environment: server.baseUrl,
        });

        const rawResponseBody =
            'event: \ndata: {"id":"id","data":{"input":{"key":"value"},"task_type":"task_type","output_schema":{"key":"value"},"presentations":[{"content":{"catalogId":"catalogId","open":{"components":[{"key":"value"}]}},"type":"a2ui"}]},"type":"task"}\n\n';

        server
            .mockEndpoint()
            .get("/conversations/conversation_id/requests/request_id/events")
            .respondWith()
            .statusCode(200)
            .sseBody(rawResponseBody)
            .build();

        const response = await client.conversations.getRequestEvents({
            conversationId: "conversation_id",
            requestId: "request_id",
        });
        const events: unknown[] = [];
        for await (const event of response) {
            events.push(event);
        }
        expect(events).toEqual([
            {
                type: "task",
                id: "id",
                data: {
                    input: {
                        key: "value",
                    },
                    taskType: "task_type",
                    outputSchema: {
                        key: "value",
                    },
                    presentations: [
                        {
                            type: "a2ui",
                            content: {
                                catalogId: "catalogId",
                                open: {
                                    components: [
                                        {
                                            key: "value",
                                        },
                                    ],
                                },
                            },
                        },
                    ],
                },
            },
        ]);
    });

    test("getRequestEvents (2)", async () => {
        const server = mockServerPool.createServer();
        const client = new PartiteAiClient({
            maxRetries: 0,
            keyId: "test",
            keySecret: "test",
            environment: server.baseUrl,
        });

        const rawResponseBody = { error: "error" };

        server
            .mockEndpoint()
            .get("/conversations/conversation_id/requests/request_id/events")
            .respondWith()
            .statusCode(400)
            .jsonBody(rawResponseBody)
            .build();

        await expect(async () => {
            return await client.conversations.getRequestEvents({
                conversationId: "conversation_id",
                requestId: "request_id",
            });
        }).rejects.toThrow(PartiteAi.BadRequestError);
    });

    test("getRequestEvents (3)", async () => {
        const server = mockServerPool.createServer();
        const client = new PartiteAiClient({
            maxRetries: 0,
            keyId: "test",
            keySecret: "test",
            environment: server.baseUrl,
        });

        const rawResponseBody = { error: "error" };

        server
            .mockEndpoint()
            .get("/conversations/conversation_id/requests/request_id/events")
            .respondWith()
            .statusCode(404)
            .jsonBody(rawResponseBody)
            .build();

        await expect(async () => {
            return await client.conversations.getRequestEvents({
                conversationId: "conversation_id",
                requestId: "request_id",
            });
        }).rejects.toThrow(PartiteAi.NotFoundError);
    });

    test("getRequestEvents (4)", async () => {
        const server = mockServerPool.createServer();
        const client = new PartiteAiClient({
            maxRetries: 0,
            keyId: "test",
            keySecret: "test",
            environment: server.baseUrl,
        });

        const rawResponseBody = { error: "error" };

        server
            .mockEndpoint()
            .get("/conversations/conversation_id/requests/request_id/events")
            .respondWith()
            .statusCode(406)
            .jsonBody(rawResponseBody)
            .build();

        await expect(async () => {
            return await client.conversations.getRequestEvents({
                conversationId: "conversation_id",
                requestId: "request_id",
            });
        }).rejects.toThrow(PartiteAi.NotAcceptableError);
    });

    test("getRequestEvents (5)", async () => {
        const server = mockServerPool.createServer();
        const client = new PartiteAiClient({
            maxRetries: 0,
            keyId: "test",
            keySecret: "test",
            environment: server.baseUrl,
        });

        const rawResponseBody = { error: "error" };

        server
            .mockEndpoint()
            .get("/conversations/conversation_id/requests/request_id/events")
            .respondWith()
            .statusCode(500)
            .jsonBody(rawResponseBody)
            .build();

        await expect(async () => {
            return await client.conversations.getRequestEvents({
                conversationId: "conversation_id",
                requestId: "request_id",
            });
        }).rejects.toThrow(PartiteAi.InternalServerError);
    });

    test("getRequestResponse (1)", async () => {
        const server = mockServerPool.createServer();
        const client = new PartiteAiClient({
            maxRetries: 0,
            keyId: "test",
            keySecret: "test",
            environment: server.baseUrl,
        });

        const rawResponseBody = { key: "value" };

        server
            .mockEndpoint()
            .get("/conversations/conversation_id/requests/request_id/response")
            .respondWith()
            .statusCode(200)
            .jsonBody(rawResponseBody)
            .build();

        const response = await client.conversations.getRequestResponse({
            conversationId: "conversation_id",
            requestId: "request_id",
        });
        expect(response).toEqual({
            key: "value",
        });
    });

    test("getRequestResponse (2)", async () => {
        const server = mockServerPool.createServer();
        const client = new PartiteAiClient({
            maxRetries: 0,
            keyId: "test",
            keySecret: "test",
            environment: server.baseUrl,
        });

        const rawResponseBody = { error: "error" };

        server
            .mockEndpoint()
            .get("/conversations/conversation_id/requests/request_id/response")
            .respondWith()
            .statusCode(400)
            .jsonBody(rawResponseBody)
            .build();

        await expect(async () => {
            return await client.conversations.getRequestResponse({
                conversationId: "conversation_id",
                requestId: "request_id",
            });
        }).rejects.toThrow(PartiteAi.BadRequestError);
    });

    test("getRequestResponse (3)", async () => {
        const server = mockServerPool.createServer();
        const client = new PartiteAiClient({
            maxRetries: 0,
            keyId: "test",
            keySecret: "test",
            environment: server.baseUrl,
        });

        const rawResponseBody = { error: "error" };

        server
            .mockEndpoint()
            .get("/conversations/conversation_id/requests/request_id/response")
            .respondWith()
            .statusCode(404)
            .jsonBody(rawResponseBody)
            .build();

        await expect(async () => {
            return await client.conversations.getRequestResponse({
                conversationId: "conversation_id",
                requestId: "request_id",
            });
        }).rejects.toThrow(PartiteAi.NotFoundError);
    });

    test("getRequestResponse (4)", async () => {
        const server = mockServerPool.createServer();
        const client = new PartiteAiClient({
            maxRetries: 0,
            keyId: "test",
            keySecret: "test",
            environment: server.baseUrl,
        });

        const rawResponseBody = { error: "error" };

        server
            .mockEndpoint()
            .get("/conversations/conversation_id/requests/request_id/response")
            .respondWith()
            .statusCode(409)
            .jsonBody(rawResponseBody)
            .build();

        await expect(async () => {
            return await client.conversations.getRequestResponse({
                conversationId: "conversation_id",
                requestId: "request_id",
            });
        }).rejects.toThrow(PartiteAi.ConflictError);
    });

    test("getRequestResponse (5)", async () => {
        const server = mockServerPool.createServer();
        const client = new PartiteAiClient({
            maxRetries: 0,
            keyId: "test",
            keySecret: "test",
            environment: server.baseUrl,
        });

        const rawResponseBody = { error: "error" };

        server
            .mockEndpoint()
            .get("/conversations/conversation_id/requests/request_id/response")
            .respondWith()
            .statusCode(500)
            .jsonBody(rawResponseBody)
            .build();

        await expect(async () => {
            return await client.conversations.getRequestResponse({
                conversationId: "conversation_id",
                requestId: "request_id",
            });
        }).rejects.toThrow(PartiteAi.InternalServerError);
    });

    test("getRequestResponse (6)", async () => {
        const server = mockServerPool.createServer();
        const client = new PartiteAiClient({
            maxRetries: 0,
            keyId: "test",
            keySecret: "test",
            environment: server.baseUrl,
        });

        const rawResponseBody = { key: "value" };

        server
            .mockEndpoint()
            .get("/conversations/conversation_id/requests/request_id/response")
            .respondWith()
            .statusCode(504)
            .jsonBody(rawResponseBody)
            .build();

        await expect(async () => {
            return await client.conversations.getRequestResponse({
                conversationId: "conversation_id",
                requestId: "request_id",
            });
        }).rejects.toThrow(PartiteAi.GatewayTimeoutError);
    });

    test("getRequestTask (1)", async () => {
        const server = mockServerPool.createServer();
        const client = new PartiteAiClient({
            maxRetries: 0,
            keyId: "test",
            keySecret: "test",
            environment: server.baseUrl,
        });

        const rawResponseBody = {
            task_id: "task_id",
            data: {
                input: { key: "value" },
                task_type: "task_type",
                output_schema: { key: "value" },
                presentations: [
                    { type: "a2ui", content: { catalogId: "catalogId", open: { components: [{ key: "value" }] } } },
                ],
            },
        };

        server
            .mockEndpoint()
            .get("/conversations/conversation_id/requests/request_id/task")
            .respondWith()
            .statusCode(200)
            .jsonBody(rawResponseBody)
            .build();

        const response = await client.conversations.getRequestTask({
            conversationId: "conversation_id",
            requestId: "request_id",
        });
        expect(response).toEqual({
            taskId: "task_id",
            data: {
                input: {
                    key: "value",
                },
                taskType: "task_type",
                outputSchema: {
                    key: "value",
                },
                presentations: [
                    {
                        type: "a2ui",
                        content: {
                            catalogId: "catalogId",
                            open: {
                                components: [
                                    {
                                        key: "value",
                                    },
                                ],
                            },
                        },
                    },
                ],
            },
        });
    });

    test("getRequestTask (2)", async () => {
        const server = mockServerPool.createServer();
        const client = new PartiteAiClient({
            maxRetries: 0,
            keyId: "test",
            keySecret: "test",
            environment: server.baseUrl,
        });

        const rawResponseBody = { error: "error" };

        server
            .mockEndpoint()
            .get("/conversations/conversation_id/requests/request_id/task")
            .respondWith()
            .statusCode(400)
            .jsonBody(rawResponseBody)
            .build();

        await expect(async () => {
            return await client.conversations.getRequestTask({
                conversationId: "conversation_id",
                requestId: "request_id",
            });
        }).rejects.toThrow(PartiteAi.BadRequestError);
    });

    test("getRequestTask (3)", async () => {
        const server = mockServerPool.createServer();
        const client = new PartiteAiClient({
            maxRetries: 0,
            keyId: "test",
            keySecret: "test",
            environment: server.baseUrl,
        });

        const rawResponseBody = { error: "error" };

        server
            .mockEndpoint()
            .get("/conversations/conversation_id/requests/request_id/task")
            .respondWith()
            .statusCode(404)
            .jsonBody(rawResponseBody)
            .build();

        await expect(async () => {
            return await client.conversations.getRequestTask({
                conversationId: "conversation_id",
                requestId: "request_id",
            });
        }).rejects.toThrow(PartiteAi.NotFoundError);
    });

    test("getRequestTask (4)", async () => {
        const server = mockServerPool.createServer();
        const client = new PartiteAiClient({
            maxRetries: 0,
            keyId: "test",
            keySecret: "test",
            environment: server.baseUrl,
        });

        const rawResponseBody = { error: "error" };

        server
            .mockEndpoint()
            .get("/conversations/conversation_id/requests/request_id/task")
            .respondWith()
            .statusCode(409)
            .jsonBody(rawResponseBody)
            .build();

        await expect(async () => {
            return await client.conversations.getRequestTask({
                conversationId: "conversation_id",
                requestId: "request_id",
            });
        }).rejects.toThrow(PartiteAi.ConflictError);
    });

    test("getRequestTask (5)", async () => {
        const server = mockServerPool.createServer();
        const client = new PartiteAiClient({
            maxRetries: 0,
            keyId: "test",
            keySecret: "test",
            environment: server.baseUrl,
        });

        const rawResponseBody = { error: "error" };

        server
            .mockEndpoint()
            .get("/conversations/conversation_id/requests/request_id/task")
            .respondWith()
            .statusCode(500)
            .jsonBody(rawResponseBody)
            .build();

        await expect(async () => {
            return await client.conversations.getRequestTask({
                conversationId: "conversation_id",
                requestId: "request_id",
            });
        }).rejects.toThrow(PartiteAi.InternalServerError);
    });

    test("getRequestTask (6)", async () => {
        const server = mockServerPool.createServer();
        const client = new PartiteAiClient({
            maxRetries: 0,
            keyId: "test",
            keySecret: "test",
            environment: server.baseUrl,
        });

        const rawResponseBody = { key: "value" };

        server
            .mockEndpoint()
            .get("/conversations/conversation_id/requests/request_id/task")
            .respondWith()
            .statusCode(504)
            .jsonBody(rawResponseBody)
            .build();

        await expect(async () => {
            return await client.conversations.getRequestTask({
                conversationId: "conversation_id",
                requestId: "request_id",
            });
        }).rejects.toThrow(PartiteAi.GatewayTimeoutError);
    });

    test("getConversationByExternalID (1)", async () => {
        const server = mockServerPool.createServer();
        const client = new PartiteAiClient({
            maxRetries: 0,
            keyId: "test",
            keySecret: "test",
            environment: server.baseUrl,
        });

        const rawResponseBody = {
            conversation_id: "conversation_id",
            external_id: "external_id",
            mesh_id: "mesh_id",
            mesh_version_id: "mesh_version_id",
            tags: [{ name: "name", value: "value" }],
            created_at: "2024-01-15T09:30:00Z",
            updated_at: "2024-01-15T09:30:00Z",
        };

        server
            .mockEndpoint()
            .get("/conversations/lookup/external-id/external_id")
            .respondWith()
            .statusCode(200)
            .jsonBody(rawResponseBody)
            .build();

        const response = await client.conversations.getConversationByExternalId({
            externalId: "external_id",
        });
        expect(response).toEqual({
            conversationId: "conversation_id",
            externalId: "external_id",
            meshId: "mesh_id",
            meshVersionId: "mesh_version_id",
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

    test("getConversationByExternalID (2)", async () => {
        const server = mockServerPool.createServer();
        const client = new PartiteAiClient({
            maxRetries: 0,
            keyId: "test",
            keySecret: "test",
            environment: server.baseUrl,
        });

        const rawResponseBody = { error: "error" };

        server
            .mockEndpoint()
            .get("/conversations/lookup/external-id/external_id")
            .respondWith()
            .statusCode(400)
            .jsonBody(rawResponseBody)
            .build();

        await expect(async () => {
            return await client.conversations.getConversationByExternalId({
                externalId: "external_id",
            });
        }).rejects.toThrow(PartiteAi.BadRequestError);
    });

    test("getConversationByExternalID (3)", async () => {
        const server = mockServerPool.createServer();
        const client = new PartiteAiClient({
            maxRetries: 0,
            keyId: "test",
            keySecret: "test",
            environment: server.baseUrl,
        });

        const rawResponseBody = { error: "error" };

        server
            .mockEndpoint()
            .get("/conversations/lookup/external-id/external_id")
            .respondWith()
            .statusCode(404)
            .jsonBody(rawResponseBody)
            .build();

        await expect(async () => {
            return await client.conversations.getConversationByExternalId({
                externalId: "external_id",
            });
        }).rejects.toThrow(PartiteAi.NotFoundError);
    });

    test("getConversationByExternalID (4)", async () => {
        const server = mockServerPool.createServer();
        const client = new PartiteAiClient({
            maxRetries: 0,
            keyId: "test",
            keySecret: "test",
            environment: server.baseUrl,
        });

        const rawResponseBody = { error: "error" };

        server
            .mockEndpoint()
            .get("/conversations/lookup/external-id/external_id")
            .respondWith()
            .statusCode(500)
            .jsonBody(rawResponseBody)
            .build();

        await expect(async () => {
            return await client.conversations.getConversationByExternalId({
                externalId: "external_id",
            });
        }).rejects.toThrow(PartiteAi.InternalServerError);
    });
});
