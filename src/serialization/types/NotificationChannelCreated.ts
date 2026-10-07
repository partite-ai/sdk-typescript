//  This file was auto-generated from our API Definition.

import type * as PartiteAi from "../../api/index.js";
import * as core from "../../core/index.js";
import type * as serializers from "../index.js";

export const NotificationChannelCreated: core.serialization.ObjectSchema<
    serializers.NotificationChannelCreated.Raw,
    PartiteAi.NotificationChannelCreated
> = core.serialization.object({
    id: core.serialization.string(),
});

export declare namespace NotificationChannelCreated {
    export interface Raw {
        id: string;
    }
}
