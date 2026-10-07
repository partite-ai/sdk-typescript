//  This file was auto-generated from our API Definition.

import type * as PartiteAi from "../index.js";

/**
 * One page of notification channel events.
 */
export interface NotificationChannelEventList {
    events: PartiteAi.NotificationChannelEvent[];
    /** The event id to resume from: the last event's id, or, when `events` is empty, the position the request read from. Send it as `Last-Event-ID`. */
    next: string;
}
