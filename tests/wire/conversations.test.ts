/**
 * This file was auto-generated from our API Definition.
 */

import * as PartiteAi from "../../src/api/index";
import { PartiteAiClient } from "../../src/Client";
import { mockServerPool } from "../mock-server/MockServerPool";

describe("Conversations", () => {
    test("createEmptyConversation (1)", async () => {
        const server = mockServerPool.createServer();
        const client = new PartiteAiClient({ keyId: "test", keySecret: "test", environment: server.baseUrl });

        const rawResponseBody = {
            conversation_id: "conversation_id",
            intents: [{ name: "name", description: "description", schema: { key: "value" }, responses: [{}] }],
        };
        server
            .mockEndpoint()
            .post("/conversations/new")
            .respondWith()
            .statusCode(200)
            .jsonBody(rawResponseBody)
            .build();

        const response = await client.conversations.createEmptyConversation({
            meshId: "mesh_id",
            versionOrdinal: 1,
            versionLabel: "version_label",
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
        const client = new PartiteAiClient({ keyId: "test", keySecret: "test", environment: server.baseUrl });

        const rawResponseBody = { error: "error" };
        server
            .mockEndpoint()
            .post("/conversations/new")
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
        const client = new PartiteAiClient({ keyId: "test", keySecret: "test", environment: server.baseUrl });

        const rawResponseBody = { error: "error" };
        server
            .mockEndpoint()
            .post("/conversations/new")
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
        const client = new PartiteAiClient({ keyId: "test", keySecret: "test", environment: server.baseUrl });

        const rawResponseBody = { error: "error" };
        server
            .mockEndpoint()
            .post("/conversations/new")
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
        const client = new PartiteAiClient({ keyId: "test", keySecret: "test", environment: server.baseUrl });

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
            versionOrdinal: 1,
            versionLabel: "version_label",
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
        const client = new PartiteAiClient({ keyId: "test", keySecret: "test", environment: server.baseUrl });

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
        const client = new PartiteAiClient({ keyId: "test", keySecret: "test", environment: server.baseUrl });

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
        const client = new PartiteAiClient({ keyId: "test", keySecret: "test", environment: server.baseUrl });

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

    test("getIntentsForConversation (1)", async () => {
        const server = mockServerPool.createServer();
        const client = new PartiteAiClient({ keyId: "test", keySecret: "test", environment: server.baseUrl });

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
        const client = new PartiteAiClient({ keyId: "test", keySecret: "test", environment: server.baseUrl });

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
        const client = new PartiteAiClient({ keyId: "test", keySecret: "test", environment: server.baseUrl });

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
        const client = new PartiteAiClient({ keyId: "test", keySecret: "test", environment: server.baseUrl });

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
        const client = new PartiteAiClient({ keyId: "test", keySecret: "test", environment: server.baseUrl });

        const rawResponseBody = {
            requests: [
                {
                    request_id: "request_id",
                    input_message: { key: "value" },
                    status: "active",
                    events: [{ type: "task", id: "id", data: { input: { key: "value" }, task_type: "task_type" } }],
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
                    events: [
                        {
                            type: "task",
                            id: "id",
                            data: {
                                input: {
                                    key: "value",
                                },
                                taskType: "task_type",
                            },
                        },
                    ],
                },
            ],
        });
    });

    test("getConversationRequests (2)", async () => {
        const server = mockServerPool.createServer();
        const client = new PartiteAiClient({ keyId: "test", keySecret: "test", environment: server.baseUrl });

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
        const client = new PartiteAiClient({ keyId: "test", keySecret: "test", environment: server.baseUrl });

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
        const client = new PartiteAiClient({ keyId: "test", keySecret: "test", environment: server.baseUrl });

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
        const client = new PartiteAiClient({ keyId: "test", keySecret: "test", environment: server.baseUrl });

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
        const client = new PartiteAiClient({ keyId: "test", keySecret: "test", environment: server.baseUrl });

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
        const client = new PartiteAiClient({ keyId: "test", keySecret: "test", environment: server.baseUrl });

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
        const client = new PartiteAiClient({ keyId: "test", keySecret: "test", environment: server.baseUrl });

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
        const client = new PartiteAiClient({ keyId: "test", keySecret: "test", environment: server.baseUrl });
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
        const client = new PartiteAiClient({ keyId: "test", keySecret: "test", environment: server.baseUrl });
        const rawRequestBody = { key: "value" };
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
                    key: "value",
                },
            });
        }).rejects.toThrow(PartiteAi.BadRequestError);
    });

    test("completeTask (3)", async () => {
        const server = mockServerPool.createServer();
        const client = new PartiteAiClient({ keyId: "test", keySecret: "test", environment: server.baseUrl });
        const rawRequestBody = { key: "value" };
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
                    key: "value",
                },
            });
        }).rejects.toThrow(PartiteAi.NotFoundError);
    });

    test("completeTask (4)", async () => {
        const server = mockServerPool.createServer();
        const client = new PartiteAiClient({ keyId: "test", keySecret: "test", environment: server.baseUrl });
        const rawRequestBody = { key: "value" };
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
                    key: "value",
                },
            });
        }).rejects.toThrow(PartiteAi.InternalServerError);
    });

    test("getRequestResponse (1)", async () => {
        const server = mockServerPool.createServer();
        const client = new PartiteAiClient({ keyId: "test", keySecret: "test", environment: server.baseUrl });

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
        const client = new PartiteAiClient({ keyId: "test", keySecret: "test", environment: server.baseUrl });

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
        const client = new PartiteAiClient({ keyId: "test", keySecret: "test", environment: server.baseUrl });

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
        const client = new PartiteAiClient({ keyId: "test", keySecret: "test", environment: server.baseUrl });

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
        const client = new PartiteAiClient({ keyId: "test", keySecret: "test", environment: server.baseUrl });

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

    test("getRequestTask (1)", async () => {
        const server = mockServerPool.createServer();
        const client = new PartiteAiClient({ keyId: "test", keySecret: "test", environment: server.baseUrl });

        const rawResponseBody = { task_id: "task_id", data: { input: { key: "value" }, task_type: "task_type" } };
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
            },
        });
    });

    test("getRequestTask (2)", async () => {
        const server = mockServerPool.createServer();
        const client = new PartiteAiClient({ keyId: "test", keySecret: "test", environment: server.baseUrl });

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
        const client = new PartiteAiClient({ keyId: "test", keySecret: "test", environment: server.baseUrl });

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
        const client = new PartiteAiClient({ keyId: "test", keySecret: "test", environment: server.baseUrl });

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
        const client = new PartiteAiClient({ keyId: "test", keySecret: "test", environment: server.baseUrl });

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
});
