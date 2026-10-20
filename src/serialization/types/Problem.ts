//  This file was auto-generated from our API Definition.

import type * as PartiteAi from "../../api/index.js";
import * as core from "../../core/index.js";
import type * as serializers from "../index.js";

export const Problem: core.serialization.ObjectSchema<serializers.Problem.Raw, PartiteAi.Problem> =
    core.serialization.object({
        type: core.serialization.string(),
        title: core.serialization.string(),
        status: core.serialization.number(),
        detail: core.serialization.string(),
        param: core.serialization.string().optional(),
    });

export declare namespace Problem {
    export interface Raw {
        type: string;
        title: string;
        status: number;
        detail: string;
        param?: string | null;
    }
}
