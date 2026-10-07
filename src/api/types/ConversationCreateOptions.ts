//  This file was auto-generated from our API Definition.

import type * as PartiteAi from "../index.js";

/**
 * Settings for conversation.
 */
export interface ConversationCreateOptions {
    /** Tags to apply to the conversation. */
    tags?: PartiteAi.Tag[];
    /** Optional client-chosen external ID for the new conversation: 1 to 255 bytes. Immutable and unique (per organization). Use `GET /conversations/lookup/external-id/{external_id}` to find the conversation again. */
    externalId?: string;
    /** Optional notification channel for the new conversation: 1 to 255 bytes. Every request output the conversation writes is also appended to this channel, readable via `GET /notification-channels/{notification_channel_id}/events`. The channel is created implicitly on first use and cannot be changed later. */
    notificationChannel?: string;
    /** Optional. `false` turns off tracing for the new conversation, so the mesh records no trace for any of its requests. Defaults to `true`. Cannot be changed later. */
    tracingEnabled?: boolean;
}
