//  This file was auto-generated from our API Definition.

import type * as PartiteAi from "../../api/index.js";
import * as core from "../../core/index.js";
import type * as serializers from "../index.js";
import { ErrorEvent } from "./ErrorEvent.js";
import { NotificationChannelMessageEvent } from "./NotificationChannelMessageEvent.js";

export const NotificationChannelSseEvent: core.serialization.Schema<
    serializers.NotificationChannelSseEvent.Raw,
    PartiteAi.NotificationChannelSseEvent
> = core.serialization
    .union("event", {
        error: ErrorEvent,
        message: NotificationChannelMessageEvent,
    })
    .transform<PartiteAi.NotificationChannelSseEvent>({
        transform: (value) => value,
        untransform: (value) => value,
    });

export declare namespace NotificationChannelSseEvent {
    export type Raw = NotificationChannelSseEvent.Error | NotificationChannelSseEvent.Message;

    export interface Error extends ErrorEvent.Raw {
        event: "error";
    }

    export interface Message extends NotificationChannelMessageEvent.Raw {
        event: "message";
    }
}
