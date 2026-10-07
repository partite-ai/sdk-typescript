//  This file was auto-generated from our API Definition.

import type * as PartiteAi from "../../api/index.js";
import * as core from "../../core/index.js";
import type * as serializers from "../index.js";
import { Tag } from "./Tag.js";

export const Conversation: core.serialization.ObjectSchema<serializers.Conversation.Raw, PartiteAi.Conversation> =
    core.serialization.object({
        conversationId: core.serialization.property("conversation_id", core.serialization.string()),
        externalId: core.serialization.property("external_id", core.serialization.string().optional()),
        meshId: core.serialization.property("mesh_id", core.serialization.string()),
        meshVersionId: core.serialization.property("mesh_version_id", core.serialization.string()),
        tags: core.serialization.list(Tag),
        createdAt: core.serialization.property("created_at", core.serialization.date()),
        updatedAt: core.serialization.property("updated_at", core.serialization.date()),
    });

export declare namespace Conversation {
    export interface Raw {
        conversation_id: string;
        external_id?: string | null;
        mesh_id: string;
        mesh_version_id: string;
        tags: Tag.Raw[];
        created_at: string;
        updated_at: string;
    }
}
