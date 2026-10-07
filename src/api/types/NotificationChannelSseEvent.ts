//  This file was auto-generated from our API Definition.

import type * as PartiteAi from "../index.js";

export type NotificationChannelSseEvent =
    | PartiteAi.NotificationChannelSseEvent.Error
    | PartiteAi.NotificationChannelSseEvent.Message;

export namespace NotificationChannelSseEvent {
    export interface Error extends PartiteAi.ErrorEvent {
        event: "error";
    }

    export interface Message extends PartiteAi.NotificationChannelMessageEvent {
        event: "message";
    }
}
