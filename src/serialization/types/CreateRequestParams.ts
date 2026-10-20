//  This file was auto-generated from our API Definition.

import type * as PartiteAi from "../../api/index.js";
import * as core from "../../core/index.js";
import type * as serializers from "../index.js";
import { Tag } from "./Tag.js";

export const CreateRequestParams: core.serialization.ObjectSchema<
    serializers.CreateRequestParams.Raw,
    PartiteAi.CreateRequestParams
> = core.serialization.object({
    intent: core.serialization.string().optional(),
    input: core.serialization.record(core.serialization.string(), core.serialization.unknown()),
    tags: core.serialization.list(Tag).optional(),
});

export declare namespace CreateRequestParams {
    export interface Raw {
        intent?: string | null;
        input: Record<string, unknown>;
        tags?: Tag.Raw[] | null;
    }
}
