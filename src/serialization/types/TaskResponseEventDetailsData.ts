//  This file was auto-generated from our API Definition.

import type * as PartiteAi from "../../api/index.js";
import * as core from "../../core/index.js";
import type * as serializers from "../index.js";
import { TaskResponseEventDetailsDataOne } from "./TaskResponseEventDetailsDataOne.js";

export const TaskResponseEventDetailsData: core.serialization.Schema<
    serializers.TaskResponseEventDetailsData.Raw,
    PartiteAi.TaskResponseEventDetailsData
> = core.serialization.undiscriminatedUnion([
    core.serialization.record(core.serialization.string(), core.serialization.unknown()),
    TaskResponseEventDetailsDataOne,
]);

export declare namespace TaskResponseEventDetailsData {
    export type Raw = Record<string, unknown> | TaskResponseEventDetailsDataOne.Raw;
}
