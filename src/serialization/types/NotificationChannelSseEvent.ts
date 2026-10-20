//  This file was auto-generated from our API Definition.

import type * as PartiteAi from "../../api/index.js";
import * as core from "../../core/index.js";
import type * as serializers from "../index.js";
import { NotificationChannelMessageEvent } from "./NotificationChannelMessageEvent.js";
import { NotificationChannelServerErrorEvent } from "./NotificationChannelServerErrorEvent.js";

export const NotificationChannelSseEvent: core.serialization.Schema<
    serializers.NotificationChannelSseEvent.Raw,
    PartiteAi.NotificationChannelSseEvent
> = core.serialization
    .union("event", {
        server_error: NotificationChannelServerErrorEvent,
        message: NotificationChannelMessageEvent,
    })
    .transform<PartiteAi.NotificationChannelSseEvent>({
        transform: (value) => value,
        untransform: (value) => value,
    });

export declare namespace NotificationChannelSseEvent {
    export type Raw = NotificationChannelSseEvent.ServerError | NotificationChannelSseEvent.Message;

    export interface ServerError extends NotificationChannelServerErrorEvent.Raw {
        event: "server_error";
    }

    export interface Message extends NotificationChannelMessageEvent.Raw {
        event: "message";
    }
}
