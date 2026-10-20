//  This file was auto-generated from our API Definition.

import type * as PartiteAi from "../../api/index.js";
import * as core from "../../core/index.js";
import type * as serializers from "../index.js";
import { TaskData } from "./TaskData.js";

export const TaskEvent: core.serialization.ObjectSchema<serializers.TaskEvent.Raw, PartiteAi.TaskEvent> =
    core.serialization.object({
        id: core.serialization.string(),
        data: TaskData,
    });

export declare namespace TaskEvent {
    export interface Raw {
        id: string;
        data: TaskData.Raw;
    }
}
