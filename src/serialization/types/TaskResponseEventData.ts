//  This file was auto-generated from our API Definition.

import type * as PartiteAi from "../../api/index.js";
import * as core from "../../core/index.js";
import type * as serializers from "../index.js";
import { TaskResponseEventDataOne } from "./TaskResponseEventDataOne.js";

export const TaskResponseEventData: core.serialization.Schema<
    serializers.TaskResponseEventData.Raw,
    PartiteAi.TaskResponseEventData
> = core.serialization.undiscriminatedUnion([
    core.serialization.record(core.serialization.string(), core.serialization.unknown()),
    TaskResponseEventDataOne,
]);

export declare namespace TaskResponseEventData {
    export type Raw = Record<string, unknown> | TaskResponseEventDataOne.Raw;
}
