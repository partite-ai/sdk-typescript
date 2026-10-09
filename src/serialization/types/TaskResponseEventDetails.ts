//  This file was auto-generated from our API Definition.

import type * as PartiteAi from "../../api/index.js";
import * as core from "../../core/index.js";
import type * as serializers from "../index.js";
import { TaskResponseEventDetailsData } from "./TaskResponseEventDetailsData.js";

export const TaskResponseEventDetails: core.serialization.ObjectSchema<
    serializers.TaskResponseEventDetails.Raw,
    PartiteAi.TaskResponseEventDetails
> = core.serialization.object({
    id: core.serialization.string(),
    data: TaskResponseEventDetailsData,
    inReplyTo: core.serialization.property("in_reply_to", core.serialization.string()),
});

export declare namespace TaskResponseEventDetails {
    export interface Raw {
        id: string;
        data: TaskResponseEventDetailsData.Raw;
        in_reply_to: string;
    }
}
