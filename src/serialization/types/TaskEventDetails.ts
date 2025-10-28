/**
 * This file was auto-generated from our API Definition.
 */

import type * as PartiteAi from "../../api/index.js";
import * as core from "../../core/index.js";
import type * as serializers from "../index.js";
import { TaskEventDetailsData } from "./TaskEventDetailsData.js";

export const TaskEventDetails: core.serialization.ObjectSchema<
    serializers.TaskEventDetails.Raw,
    PartiteAi.TaskEventDetails
> = core.serialization.object({
    id: core.serialization.string(),
    data: TaskEventDetailsData,
});

export declare namespace TaskEventDetails {
    export interface Raw {
        id: string;
        data: TaskEventDetailsData.Raw;
    }
}
