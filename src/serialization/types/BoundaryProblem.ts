//  This file was auto-generated from our API Definition.

import type * as PartiteAi from "../../api/index.js";
import * as core from "../../core/index.js";
import type * as serializers from "../index.js";
import { Problem } from "./Problem.js";

export const BoundaryProblem: core.serialization.ObjectSchema<
    serializers.BoundaryProblem.Raw,
    PartiteAi.BoundaryProblem
> = core.serialization
    .object({
        decisionId: core.serialization.property("decision_id", core.serialization.string()),
        boundary: core.serialization.string().optional(),
        rule: core.serialization.string().optional(),
    })
    .extend(Problem);

export declare namespace BoundaryProblem {
    export interface Raw extends Problem.Raw {
        decision_id: string;
        boundary?: string | null;
        rule?: string | null;
    }
}
