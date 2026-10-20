//  This file was auto-generated from our API Definition.

import type * as PartiteAi from "../../api/index.js";
import * as core from "../../core/index.js";
import type * as serializers from "../index.js";
import { OpenClientTask } from "./OpenClientTask.js";
import { OpenToolCallApproval } from "./OpenToolCallApproval.js";

export const Task: core.serialization.Schema<serializers.Task.Raw, PartiteAi.Task> = core.serialization
    .union("kind", {
        client_task: OpenClientTask,
        tool_call_approval: OpenToolCallApproval,
    })
    .transform<PartiteAi.Task>({
        transform: (value) => value,
        untransform: (value) => value,
    });

export declare namespace Task {
    export type Raw = Task.ClientTask | Task.ToolCallApproval;

    export interface ClientTask extends OpenClientTask.Raw {
        kind: "client_task";
    }

    export interface ToolCallApproval extends OpenToolCallApproval.Raw {
        kind: "tool_call_approval";
    }
}
