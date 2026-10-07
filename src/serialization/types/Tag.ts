//  This file was auto-generated from our API Definition.

import type * as PartiteAi from "../../api/index.js";
import * as core from "../../core/index.js";
import type * as serializers from "../index.js";

export const Tag: core.serialization.ObjectSchema<serializers.Tag.Raw, PartiteAi.Tag> = core.serialization.object({
    name: core.serialization.string(),
    value: core.serialization.string(),
});

export declare namespace Tag {
    export interface Raw {
        name: string;
        value: string;
    }
}
