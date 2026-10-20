//  This file was auto-generated from our API Definition.

import type * as PartiteAi from "../../api/index.js";
import * as core from "../../core/index.js";
import type * as serializers from "../index.js";
import { TaskResponseEventData } from "./TaskResponseEventData.js";

export const TaskResponseEvent: core.serialization.ObjectSchema<
    serializers.TaskResponseEvent.Raw,
    PartiteAi.TaskResponseEvent
> = core.serialization.object({
    id: core.serialization.string(),
    data: TaskResponseEventData,
    inReplyTo: core.serialization.property("in_reply_to", core.serialization.string()),
});

export declare namespace TaskResponseEvent {
    export interface Raw {
        id: string;
        data: TaskResponseEventData.Raw;
        in_reply_to: string;
    }
}
