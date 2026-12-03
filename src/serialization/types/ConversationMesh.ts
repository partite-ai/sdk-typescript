//  This file was auto-generated from our API Definition.

import type * as PartiteAi from "../../api/index.js";
import * as core from "../../core/index.js";
import type * as serializers from "../index.js";

export const ConversationMesh: core.serialization.ObjectSchema<
    serializers.ConversationMesh.Raw,
    PartiteAi.ConversationMesh
> = core.serialization.object({
    id: core.serialization.string(),
    version: core.serialization.number().optional(),
    versionLabel: core.serialization.property("version_label", core.serialization.string().optional()),
    latest: core.serialization.boolean().optional(),
});

export declare namespace ConversationMesh {
    export interface Raw {
        id: string;
        version?: number | null;
        version_label?: string | null;
        latest?: boolean | null;
    }
}
