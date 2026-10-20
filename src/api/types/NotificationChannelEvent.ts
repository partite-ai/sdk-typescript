//  This file was auto-generated from our API Definition.

import type * as PartiteAi from "../index.js";

/**
 * One event delivered on a notification channel: a request's event, exactly as the request's events endpoint delivers it, wrapped in the channel's event id and the conversation and request ids.
 */
export interface NotificationChannelEvent {
    type: PartiteAi.NotificationChannelEventType;
    /** The event's opaque id (`rnco_…`). Send it as `Last-Event-ID` to resume this channel after this event. Ids are ordered and unique per channel, not globally. */
    id: string;
    /** The conversation that produced the event. */
    conversationId: string;
    /** The conversation's client-chosen external ID, when one was set. */
    conversationExternalId?: string;
    /** The request that produced the event. */
    requestId: string;
    /** The request's event. Its `id` can be sent as `Last-Event-ID` to the request's events endpoint. */
    event: PartiteAi.RequestEvent;
}
