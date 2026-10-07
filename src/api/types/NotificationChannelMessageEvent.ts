//  This file was auto-generated from our API Definition.

import type * as PartiteAi from "../index.js";

/**
 * A server-sent event containing one notification channel event.
 */
export interface NotificationChannelMessageEvent {
    /** The event's id (`rnco_…`), also sent as the SSE `id:` line; use it as `Last-Event-ID` to resume. */
    id: string;
    data: PartiteAi.NotificationChannelEvent;
}
