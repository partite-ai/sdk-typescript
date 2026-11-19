//  This file was auto-generated from our API Definition.

import type * as PartiteAi from "../../api/index.js";
import * as core from "../../core/index.js";
import type * as serializers from "../index.js";
import { Reference } from "./Reference.js";
import { ResourceKind } from "./ResourceKind.js";

export const Resource: core.serialization.ObjectSchema<serializers.Resource.Raw, PartiteAi.Resource> =
    core.serialization.object({
        reference: Reference,
        kind: ResourceKind,
        name: core.serialization.string(),
        description: core.serialization.string(),
        mimeType: core.serialization.property("mime_type", core.serialization.string()),
        userOnly: core.serialization.property("user_only", core.serialization.boolean()),
        of: Reference.optional(),
    });

export declare namespace Resource {
    export interface Raw {
        reference: Reference.Raw;
        kind: ResourceKind.Raw;
        name: string;
        description: string;
        mime_type: string;
        user_only: boolean;
        of?: Reference.Raw | null;
    }
}
