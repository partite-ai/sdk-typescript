/**
 * This file was auto-generated from our API Definition.
 */

import type * as PartiteAi from "../../api/index.js";
import * as core from "../../core/index.js";
import type * as serializers from "../index.js";

export const BadRequestErrorResponse: core.serialization.ObjectSchema<
    serializers.BadRequestErrorResponse.Raw,
    PartiteAi.BadRequestErrorResponse
> = core.serialization.object({
    error: core.serialization.string(),
    parameter: core.serialization.string().optional(),
});

export declare namespace BadRequestErrorResponse {
    export interface Raw {
        error: string;
        parameter?: string | null;
    }
}
