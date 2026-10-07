//  This file was auto-generated from our API Definition.

import type * as PartiteAi from "../../api/index.js";
import * as core from "../../core/index.js";
import type * as serializers from "../index.js";
import { NotificationChannelEvent } from "./NotificationChannelEvent.js";

export const NotificationChannelEventList: core.serialization.ObjectSchema<
    serializers.NotificationChannelEventList.Raw,
    PartiteAi.NotificationChannelEventList
> = core.serialization.object({
    events: core.serialization.list(NotificationChannelEvent),
    next: core.serialization.string(),
});

export declare namespace NotificationChannelEventList {
    export interface Raw {
        events: NotificationChannelEvent.Raw[];
        next: string;
    }
}
