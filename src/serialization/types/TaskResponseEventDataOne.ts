//  This file was auto-generated from our API Definition.

import type * as PartiteAi from "../../api/index.js";
import * as core from "../../core/index.js";
import type * as serializers from "../index.js";

export const TaskResponseEventDataOne: core.serialization.Schema<
    serializers.TaskResponseEventDataOne.Raw,
    PartiteAi.TaskResponseEventDataOne
> = core.serialization.enum_(["cancelled"]);

export declare namespace TaskResponseEventDataOne {
    export type Raw = "cancelled";
}
