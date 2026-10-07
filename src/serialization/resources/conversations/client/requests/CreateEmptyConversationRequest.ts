//  This file was auto-generated from our API Definition.

import type * as PartiteAi from "../../../../../api/index.js";
import * as core from "../../../../../core/index.js";
import type * as serializers from "../../../../index.js";
import { Tag } from "../../../../types/Tag.js";

export const CreateEmptyConversationRequest: core.serialization.Schema<
    serializers.CreateEmptyConversationRequest.Raw,
    Omit<PartiteAi.CreateEmptyConversationRequest, "meshId" | "versionOrdinal" | "versionLabel">
> = core.serialization.object({
    tags: core.serialization.list(Tag).optional(),
    externalId: core.serialization.property("external_id", core.serialization.string().optional()),
    notificationChannel: core.serialization.property("notification_channel", core.serialization.string().optional()),
    tracingEnabled: core.serialization.property("tracing_enabled", core.serialization.boolean().optional()),
});

export declare namespace CreateEmptyConversationRequest {
    export interface Raw {
        tags?: Tag.Raw[] | null;
        external_id?: string | null;
        notification_channel?: string | null;
        tracing_enabled?: boolean | null;
    }
}
