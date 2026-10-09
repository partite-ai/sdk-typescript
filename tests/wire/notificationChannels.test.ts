//  This file was auto-generated from our API Definition.

import * as PartiteAi from "../../src/api/index";
import { PartiteAiClient } from "../../src/Client";
import { mockServerPool } from "../mock-server/MockServerPool";

describe("NotificationChannelsClient", () => {
    test("getNotificationChannelEvents (1)", async () => {
        const server = mockServerPool.createServer();
        const client = new PartiteAiClient({
            maxRetries: 0,
            keyId: "test",
            keySecret: "test",
            environment: server.baseUrl,
        });

        const rawResponseBody =
            'event: \ndata: {"type":"notification","id":"id","conversation_id":"conversation_id","conversation_external_id":"conversation_external_id","request_id":"request_id","output":{"id":"id","data":{"input":{"key":"value"},"task_type":"task_type","output_schema":{"key":"value"},"presentations":[{"content":{"catalogId":"catalogId","open":{"components":[{"key":"value"}]}},"type":"a2ui"}]},"type":"task"}}\n\n';

        server
            .mockEndpoint()
            .get("/notification-channels/notification_channel_id/events")
            .respondWith()
            .statusCode(200)
            .sseBody(rawResponseBody)
            .build();

        const response = await client.notificationChannels.getNotificationChannelEvents({
            notificationChannelId: "notification_channel_id",
        });
        const events: unknown[] = [];
        for await (const event of response) {
            events.push(event);
        }
        expect(events).toEqual([
            {
                type: "notification",
                id: "id",
                conversationId: "conversation_id",
                conversationExternalId: "conversation_external_id",
                requestId: "request_id",
                output: {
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
            },
        ]);
    });

    test("getNotificationChannelEvents (2)", async () => {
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
            .get("/notification-channels/notification_channel_id/events")
            .respondWith()
            .statusCode(400)
            .jsonBody(rawResponseBody)
            .build();

        await expect(async () => {
            return await client.notificationChannels.getNotificationChannelEvents({
                notificationChannelId: "notification_channel_id",
            });
        }).rejects.toThrow(PartiteAi.BadRequestError);
    });

    test("getNotificationChannelEvents (3)", async () => {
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
            .get("/notification-channels/notification_channel_id/events")
            .respondWith()
            .statusCode(404)
            .jsonBody(rawResponseBody)
            .build();

        await expect(async () => {
            return await client.notificationChannels.getNotificationChannelEvents({
                notificationChannelId: "notification_channel_id",
            });
        }).rejects.toThrow(PartiteAi.NotFoundError);
    });

    test("getNotificationChannelEvents (4)", async () => {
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
            .get("/notification-channels/notification_channel_id/events")
            .respondWith()
            .statusCode(406)
            .jsonBody(rawResponseBody)
            .build();

        await expect(async () => {
            return await client.notificationChannels.getNotificationChannelEvents({
                notificationChannelId: "notification_channel_id",
            });
        }).rejects.toThrow(PartiteAi.NotAcceptableError);
    });

    test("getNotificationChannelEvents (5)", async () => {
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
            .get("/notification-channels/notification_channel_id/events")
            .respondWith()
            .statusCode(500)
            .jsonBody(rawResponseBody)
            .build();

        await expect(async () => {
            return await client.notificationChannels.getNotificationChannelEvents({
                notificationChannelId: "notification_channel_id",
            });
        }).rejects.toThrow(PartiteAi.InternalServerError);
    });

    test("createNotificationChannel (1)", async () => {
        const server = mockServerPool.createServer();
        const client = new PartiteAiClient({
            maxRetries: 0,
            keyId: "test",
            keySecret: "test",
            environment: server.baseUrl,
        });

        const rawResponseBody = { id: "id" };

        server
            .mockEndpoint()
            .put("/notification-channels/notification_channel_id")
            .respondWith()
            .statusCode(200)
            .jsonBody(rawResponseBody)
            .build();

        const response = await client.notificationChannels.createNotificationChannel({
            notificationChannelId: "notification_channel_id",
        });
        expect(response).toEqual({
            id: "id",
        });
    });

    test("createNotificationChannel (2)", async () => {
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
            .put("/notification-channels/notification_channel_id")
            .respondWith()
            .statusCode(400)
            .jsonBody(rawResponseBody)
            .build();

        await expect(async () => {
            return await client.notificationChannels.createNotificationChannel({
                notificationChannelId: "notification_channel_id",
            });
        }).rejects.toThrow(PartiteAi.BadRequestError);
    });

    test("createNotificationChannel (3)", async () => {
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
            .put("/notification-channels/notification_channel_id")
            .respondWith()
            .statusCode(500)
            .jsonBody(rawResponseBody)
            .build();

        await expect(async () => {
            return await client.notificationChannels.createNotificationChannel({
                notificationChannelId: "notification_channel_id",
            });
        }).rejects.toThrow(PartiteAi.InternalServerError);
    });
});
