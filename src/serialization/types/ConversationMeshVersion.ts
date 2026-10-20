//  This file was auto-generated from our API Definition.

import type * as PartiteAi from "../../api/index.js";
import * as core from "../../core/index.js";
import type * as serializers from "../index.js";

export const ConversationMeshVersion: core.serialization.ObjectSchema<
    serializers.ConversationMeshVersion.Raw,
    PartiteAi.ConversationMeshVersion
> = core.serialization.object({
    id: core.serialization.string(),
    versionId: core.serialization.property("version_id", core.serialization.string()),
});

export declare namespace ConversationMeshVersion {
    export interface Raw {
        id: string;
        version_id: string;
    }
}
