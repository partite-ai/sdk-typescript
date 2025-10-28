/**
 * This file was auto-generated from our API Definition.
 */

import type * as PartiteAi from "../../api/index.js";
import * as core from "../../core/index.js";
import type * as serializers from "../index.js";

export const ThinkingEventDetails: core.serialization.ObjectSchema<
    serializers.ThinkingEventDetails.Raw,
    PartiteAi.ThinkingEventDetails
> = core.serialization.object({
    id: core.serialization.string(),
    data: core.serialization.string(),
});

export declare namespace ThinkingEventDetails {
    export interface Raw {
        id: string;
        data: string;
    }
}
