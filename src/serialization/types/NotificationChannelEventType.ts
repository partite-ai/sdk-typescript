//  This file was auto-generated from our API Definition.

import type * as PartiteAi from "../../api/index.js";
import * as core from "../../core/index.js";
import type * as serializers from "../index.js";

export const NotificationChannelEventType: core.serialization.Schema<
    serializers.NotificationChannelEventType.Raw,
    PartiteAi.NotificationChannelEventType
> = core.serialization.enum_(["notification"]);

export declare namespace NotificationChannelEventType {
    export type Raw = "notification";
}
