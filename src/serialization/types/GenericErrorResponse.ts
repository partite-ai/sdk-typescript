/**
 * This file was auto-generated from our API Definition.
 */

import type * as PartiteAi from "../../api/index.js";
import * as core from "../../core/index.js";
import type * as serializers from "../index.js";

export const GenericErrorResponse: core.serialization.ObjectSchema<
    serializers.GenericErrorResponse.Raw,
    PartiteAi.GenericErrorResponse
> = core.serialization.object({
    error: core.serialization.string(),
});

export declare namespace GenericErrorResponse {
    export interface Raw {
        error: string;
    }
}
