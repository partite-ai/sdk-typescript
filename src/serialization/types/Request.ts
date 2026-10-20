//  This file was auto-generated from our API Definition.

import type * as PartiteAi from "../../api/index.js";
import * as core from "../../core/index.js";
import type * as serializers from "../index.js";
import { RequestStatus } from "./RequestStatus.js";
import { Tag } from "./Tag.js";
import { Task } from "./Task.js";

export const Request: core.serialization.ObjectSchema<serializers.Request.Raw, PartiteAi.Request> =
    core.serialization.object({
        id: core.serialization.string(),
        status: RequestStatus,
        input: core.serialization.record(core.serialization.string(), core.serialization.unknown()),
        tags: core.serialization.list(Tag),
        createdAt: core.serialization.property("created_at", core.serialization.date()),
        response: core.serialization.record(core.serialization.string(), core.serialization.unknown()).optional(),
        tasks: core.serialization.list(Task).optional(),
        error: core.serialization.string().optional(),
    });

export declare namespace Request {
    export interface Raw {
        id: string;
        status: RequestStatus.Raw;
        input: Record<string, unknown>;
        tags: Tag.Raw[];
        created_at: string;
        response?: Record<string, unknown> | null;
        tasks?: Task.Raw[] | null;
        error?: string | null;
    }
}
