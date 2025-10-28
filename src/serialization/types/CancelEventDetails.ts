/**
 * This file was auto-generated from our API Definition.
 */

import type * as PartiteAi from "../../api/index.js";
import * as core from "../../core/index.js";
import type * as serializers from "../index.js";

export const CancelEventDetails: core.serialization.ObjectSchema<
    serializers.CancelEventDetails.Raw,
    PartiteAi.CancelEventDetails
> = core.serialization.object({
    id: core.serialization.string(),
    data: core.serialization.string(),
});

export declare namespace CancelEventDetails {
    export interface Raw {
        id: string;
        data: string;
    }
}
