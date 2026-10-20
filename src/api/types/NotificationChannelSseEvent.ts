//  This file was auto-generated from our API Definition.

import type * as PartiteAi from "../index.js";

/**
 * One server-sent event of a notification channel stream. `data` is the event as JSON.
 */
export type NotificationChannelSseEvent =
    | PartiteAi.NotificationChannelSseEvent.ServerError
    | PartiteAi.NotificationChannelSseEvent.Message;

export namespace NotificationChannelSseEvent {
    export interface ServerError extends PartiteAi.NotificationChannelServerErrorEvent {
        event: "server_error";
    }

    export interface Message extends PartiteAi.NotificationChannelMessageEvent {
        event: "message";
    }
}
