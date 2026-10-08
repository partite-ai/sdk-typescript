//  This file was auto-generated from our API Definition.

import type * as PartiteAi from "../index.js";

/**
 * One event delivered on a notification channel: the request output, exactly as the per-request events endpoint delivers it, wrapped in the event id and routing ids.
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
    output: PartiteAi.MessageEventData;
}
