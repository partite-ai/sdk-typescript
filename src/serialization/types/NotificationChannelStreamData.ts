//  This file was auto-generated from our API Definition.

import type * as PartiteAi from "../../api/index.js";
import * as core from "../../core/index.js";
import type * as serializers from "../index.js";
import { NotificationChannelEvent } from "./NotificationChannelEvent.js";
import { ServerErrorEventDetails } from "./ServerErrorEventDetails.js";

export const NotificationChannelStreamData: core.serialization.Schema<
    serializers.NotificationChannelStreamData.Raw,
    PartiteAi.NotificationChannelStreamData
> = core.serialization
    .union("type", {
        notification: NotificationChannelEvent,
        server_error: ServerErrorEventDetails,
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

    export interface ServerError extends ServerErrorEventDetails.Raw {
        type: "server_error";
    }
}
