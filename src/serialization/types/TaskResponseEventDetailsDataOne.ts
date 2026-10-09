//  This file was auto-generated from our API Definition.

import type * as PartiteAi from "../../api/index.js";
import * as core from "../../core/index.js";
import type * as serializers from "../index.js";

export const TaskResponseEventDetailsDataOne: core.serialization.Schema<
    serializers.TaskResponseEventDetailsDataOne.Raw,
    PartiteAi.TaskResponseEventDetailsDataOne
> = core.serialization.enum_(["cancelled"]);

export declare namespace TaskResponseEventDetailsDataOne {
    export type Raw = "cancelled";
}
