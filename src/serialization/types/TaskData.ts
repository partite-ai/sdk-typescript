//  This file was auto-generated from our API Definition.

import type * as PartiteAi from "../../api/index.js";
import * as core from "../../core/index.js";
import type * as serializers from "../index.js";
import { Presentation } from "./Presentation.js";

export const TaskData: core.serialization.ObjectSchema<serializers.TaskData.Raw, PartiteAi.TaskData> =
    core.serialization.object({
        input: core.serialization.record(core.serialization.string(), core.serialization.unknown()),
        taskType: core.serialization.property("task_type", core.serialization.string()),
        outputSchema: core.serialization.property(
            "output_schema",
            core.serialization.record(core.serialization.string(), core.serialization.unknown()),
        ),
        presentations: core.serialization.list(Presentation).optional(),
    });

export declare namespace TaskData {
    export interface Raw {
        input: Record<string, unknown>;
        task_type: string;
        output_schema: Record<string, unknown>;
        presentations?: Presentation.Raw[] | null;
    }
}
