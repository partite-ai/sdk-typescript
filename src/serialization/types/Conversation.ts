//  This file was auto-generated from our API Definition.

import type * as PartiteAi from "../../api/index.js";
import * as core from "../../core/index.js";
import type * as serializers from "../index.js";
import { ConversationMeshVersion } from "./ConversationMeshVersion.js";
import { Tag } from "./Tag.js";

export const Conversation: core.serialization.ObjectSchema<serializers.Conversation.Raw, PartiteAi.Conversation> =
    core.serialization.object({
        id: core.serialization.string(),
        externalId: core.serialization.property("external_id", core.serialization.string().optional()),
        mesh: ConversationMeshVersion,
        tags: core.serialization.list(Tag),
        createdAt: core.serialization.property("created_at", core.serialization.date()),
        updatedAt: core.serialization.property("updated_at", core.serialization.date()),
    });

export declare namespace Conversation {
    export interface Raw {
        id: string;
        external_id?: string | null;
        mesh: ConversationMeshVersion.Raw;
        tags: Tag.Raw[];
        created_at: string;
        updated_at: string;
    }
}
