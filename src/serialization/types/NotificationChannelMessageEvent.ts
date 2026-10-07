//  This file was auto-generated from our API Definition.

import type * as PartiteAi from "../../api/index.js";
import * as core from "../../core/index.js";
import type * as serializers from "../index.js";
import { NotificationChannelEvent } from "./NotificationChannelEvent.js";

export const NotificationChannelMessageEvent: core.serialization.ObjectSchema<
    serializers.NotificationChannelMessageEvent.Raw,
    PartiteAi.NotificationChannelMessageEvent
> = core.serialization.object({
    id: core.serialization.string(),
    data: NotificationChannelEvent,
});

export declare namespace NotificationChannelMessageEvent {
    export interface Raw {
        id: string;
        data: NotificationChannelEvent.Raw;
    }
}
