//  This file was auto-generated from our API Definition.

import type * as PartiteAi from "../../api/index.js";
import * as core from "../../core/index.js";
import type * as serializers from "../index.js";
import { ConversationMesh } from "./ConversationMesh.js";
import { Tag } from "./Tag.js";

export const CreateConversationParams: core.serialization.ObjectSchema<
    serializers.CreateConversationParams.Raw,
    PartiteAi.CreateConversationParams
> = core.serialization.object({
    mesh: ConversationMesh.optional(),
    routeId: core.serialization.property("route_id", core.serialization.string().optional()),
    externalId: core.serialization.property("external_id", core.serialization.string().optional()),
    tags: core.serialization.list(Tag).optional(),
    notificationChannel: core.serialization.property("notification_channel", core.serialization.string().optional()),
    tracing: core.serialization.boolean().optional(),
    intent: core.serialization.string().optional(),
    input: core.serialization.record(core.serialization.string(), core.serialization.unknown()).optional(),
});

export declare namespace CreateConversationParams {
    export interface Raw {
        mesh?: ConversationMesh.Raw | null;
        route_id?: string | null;
        external_id?: string | null;
        tags?: Tag.Raw[] | null;
        notification_channel?: string | null;
        tracing?: boolean | null;
        intent?: string | null;
        input?: Record<string, unknown> | null;
    }
}
