//  This file was auto-generated from our API Definition.

import type * as PartiteAi from "../../api/index.js";
import * as core from "../../core/index.js";
import type * as serializers from "../index.js";

export const ServerErrorEvent: core.serialization.ObjectSchema<
    serializers.ServerErrorEvent.Raw,
    PartiteAi.ServerErrorEvent
> = core.serialization.object({
    error: core.serialization.string(),
});

export declare namespace ServerErrorEvent {
    export interface Raw {
        error: string;
    }
}
