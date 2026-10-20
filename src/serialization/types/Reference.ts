//  This file was auto-generated from our API Definition.

import type * as PartiteAi from "../../api/index.js";
import * as core from "../../core/index.js";
import type * as serializers from "../index.js";

export const Reference: core.serialization.Schema<serializers.Reference.Raw, PartiteAi.Reference> =
    core.serialization.record(core.serialization.string(), core.serialization.string());

export declare namespace Reference {
    export type Raw = Record<string, string>;
}
