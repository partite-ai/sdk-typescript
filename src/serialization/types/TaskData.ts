//  This file was auto-generated from our API Definition.

import type * as PartiteAi from "../../api/index.js";
import * as core from "../../core/index.js";
import type * as serializers from "../index.js";
import { ClientTaskData } from "./ClientTaskData.js";
import { ToolCallApprovalData } from "./ToolCallApprovalData.js";

export const TaskData: core.serialization.Schema<serializers.TaskData.Raw, PartiteAi.TaskData> = core.serialization
    .union("kind", {
        client_task: ClientTaskData,
        tool_call_approval: ToolCallApprovalData,
    })
    .transform<PartiteAi.TaskData>({
        transform: (value) => value,
        untransform: (value) => value,
    });

export declare namespace TaskData {
    export type Raw = TaskData.ClientTask | TaskData.ToolCallApproval;

    export interface ClientTask extends ClientTaskData.Raw {
        kind: "client_task";
    }

    export interface ToolCallApproval extends ToolCallApprovalData.Raw {
        kind: "tool_call_approval";
    }
}
