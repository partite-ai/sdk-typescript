//  This file was auto-generated from our API Definition.

import type * as PartiteAi from "../../api/index.js";
import * as core from "../../core/index.js";
import type * as serializers from "../index.js";

export const NotificationChannelServerErrorEvent: core.serialization.ObjectSchema<
    serializers.NotificationChannelServerErrorEvent.Raw,
    PartiteAi.NotificationChannelServerErrorEvent
> = core.serialization.object({
    data: core.serialization.string(),
});

export declare namespace NotificationChannelServerErrorEvent {
    export interface Raw {
        data: string;
    }
}
