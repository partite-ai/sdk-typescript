//  This file was auto-generated from our API Definition.

import type * as PartiteAi from "../../api/index.js";
import * as core from "../../core/index.js";
import type * as serializers from "../index.js";
import { Tag } from "./Tag.js";

export const RequestOptions: core.serialization.ObjectSchema<serializers.RequestOptions.Raw, PartiteAi.RequestOptions> =
    core.serialization.object({
        tags: core.serialization.list(Tag).optional(),
    });

export declare namespace RequestOptions {
    export interface Raw {
        tags?: Tag.Raw[] | null;
    }
}
