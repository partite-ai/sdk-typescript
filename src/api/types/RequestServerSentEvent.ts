//  This file was auto-generated from our API Definition.

import type * as PartiteAi from "../index.js";

/**
 * One server-sent event of a request's stream. `event` is the event's `type`, except that an `error` is named `request_error`, because a browser's `EventSource` also fires `error` when the connection fails. `data` is the event as JSON. The `started` and `server_error` events have no `id`.
 */
export interface RequestServerSentEvent {
    /** The event's ID. Send it as `Last-Event-ID` to resume after this event. */
    id?: string;
    event: PartiteAi.RequestServerSentEventEvent;
    data: string;
}
