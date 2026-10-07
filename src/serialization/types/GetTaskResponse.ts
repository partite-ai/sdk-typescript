//  This file was auto-generated from our API Definition.

import type * as PartiteAi from "../../api/index.js";
import * as core from "../../core/index.js";
import type * as serializers from "../index.js";
import { TaskData } from "./TaskData.js";

export const GetTaskResponse: core.serialization.ObjectSchema<
    serializers.GetTaskResponse.Raw,
    PartiteAi.GetTaskResponse
> = core.serialization.object({
    taskId: core.serialization.property("task_id", core.serialization.string()),
    data: TaskData,
});

export declare namespace GetTaskResponse {
    export interface Raw {
        task_id: string;
        data: TaskData.Raw;
    }
}
