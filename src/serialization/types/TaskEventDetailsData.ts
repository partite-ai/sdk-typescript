/**
 * This file was auto-generated from our API Definition.
 */

import type * as PartiteAi from "../../api/index.js";
import * as core from "../../core/index.js";
import type * as serializers from "../index.js";

export const TaskEventDetailsData: core.serialization.ObjectSchema<
    serializers.TaskEventDetailsData.Raw,
    PartiteAi.TaskEventDetailsData
> = core.serialization.object({
    input: core.serialization.record(core.serialization.string(), core.serialization.unknown()),
    taskType: core.serialization.property("task_type", core.serialization.string()),
});

export declare namespace TaskEventDetailsData {
    export interface Raw {
        input: Record<string, unknown>;
        task_type: string;
    }
}
