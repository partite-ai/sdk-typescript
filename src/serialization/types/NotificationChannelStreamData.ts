//  This file was auto-generated from our API Definition.

import type * as PartiteAi from "../../api/index.js";
import * as core from "../../core/index.js";
import type * as serializers from "../index.js";
import { NotificationChannelEvent } from "./NotificationChannelEvent.js";
import { ServerErrorEvent } from "./ServerErrorEvent.js";

export const NotificationChannelStreamData: core.serialization.Schema<
    serializers.NotificationChannelStreamData.Raw,
    PartiteAi.NotificationChannelStreamData
> = core.serialization
    .union("type", {
        notification: NotificationChannelEvent,
        server_error: ServerErrorEvent,
    })
    .transform<PartiteAi.NotificationChannelStreamData>({
        transform: (value) => value,
        untransform: (value) => value,
    });

export declare namespace NotificationChannelStreamData {
    export type Raw = NotificationChannelStreamData.Notification | NotificationChannelStreamData.ServerError;

    export interface Notification extends NotificationChannelEvent.Raw {
        type: "notification";
    }

    export interface ServerError extends ServerErrorEvent.Raw {
        type: "server_error";
    }
}
