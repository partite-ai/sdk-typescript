//  This file was auto-generated from our API Definition.

import type * as PartiteAi from "../../api/index.js";
import * as core from "../../core/index.js";
import type * as serializers from "../index.js";
import { Reference } from "./Reference.js";

export const Resource: core.serialization.ObjectSchema<serializers.Resource.Raw, PartiteAi.Resource> =
    core.serialization.object({
        reference: Reference,
        name: core.serialization.string(),
        description: core.serialization.string(),
        mimeType: core.serialization.property("mime_type", core.serialization.string()),
    });

export declare namespace Resource {
    export interface Raw {
        reference: Reference.Raw;
        name: string;
        description: string;
        mime_type: string;
    }
}
