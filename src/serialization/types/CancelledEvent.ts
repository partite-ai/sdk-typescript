//  This file was auto-generated from our API Definition.

import type * as PartiteAi from "../../api/index.js";
import * as core from "../../core/index.js";
import type * as serializers from "../index.js";

export const CancelledEvent: core.serialization.ObjectSchema<serializers.CancelledEvent.Raw, PartiteAi.CancelledEvent> =
    core.serialization.object({
        id: core.serialization.string(),
        data: core.serialization.string(),
    });

export declare namespace CancelledEvent {
    export interface Raw {
        id: string;
        data: string;
    }
}
