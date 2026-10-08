//  This file was auto-generated from our API Definition.

import type * as PartiteAi from "../index.js";

/**
 * One line of a notification channel stream, either an event or a server error.
 */
export type NotificationChannelStreamData =
    | PartiteAi.NotificationChannelStreamData.Notification
    | PartiteAi.NotificationChannelStreamData.ServerError;

export namespace NotificationChannelStreamData {
    export interface Notification extends PartiteAi.NotificationChannelEvent {
        type: "notification";
    }

    export interface ServerError extends PartiteAi.ServerErrorEventDetails {
        type: "server_error";
    }
}
