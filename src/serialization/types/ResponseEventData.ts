//  This file was auto-generated from our API Definition.

import type * as PartiteAi from "../../api/index.js";
import * as core from "../../core/index.js";
import type * as serializers from "../index.js";
import { CancelEventDetails } from "./CancelEventDetails.js";
import { ErrorEventDetails } from "./ErrorEventDetails.js";
import { MessageEventDetails } from "./MessageEventDetails.js";
import { ResponseEventDetails } from "./ResponseEventDetails.js";
import { ServerErrorEventDetails } from "./ServerErrorEventDetails.js";
import { TaskEventDetails } from "./TaskEventDetails.js";
import { TaskResponseEventDetails } from "./TaskResponseEventDetails.js";
import { ThinkingEventDetails } from "./ThinkingEventDetails.js";

export const ResponseEventData: core.serialization.Schema<
    serializers.ResponseEventData.Raw,
    PartiteAi.ResponseEventData
> = core.serialization
    .union("type", {
        task: TaskEventDetails,
        task_response: TaskResponseEventDetails,
        message: MessageEventDetails,
        thinking: ThinkingEventDetails,
        response: ResponseEventDetails,
        error: ErrorEventDetails,
        cancelled: CancelEventDetails,
        server_error: ServerErrorEventDetails,
    })
    .transform<PartiteAi.ResponseEventData>({
        transform: (value) => value,
        untransform: (value) => value,
    });

export declare namespace ResponseEventData {
    export type Raw =
        | ResponseEventData.Task
        | ResponseEventData.TaskResponse
        | ResponseEventData.Message
        | ResponseEventData.Thinking
        | ResponseEventData.Response
        | ResponseEventData.Error
        | ResponseEventData.Cancelled
        | ResponseEventData.ServerError;

    export interface Task extends TaskEventDetails.Raw {
        type: "task";
    }

    export interface TaskResponse extends TaskResponseEventDetails.Raw {
        type: "task_response";
    }

    export interface Message extends MessageEventDetails.Raw {
        type: "message";
    }

    export interface Thinking extends ThinkingEventDetails.Raw {
        type: "thinking";
    }

    export interface Response extends ResponseEventDetails.Raw {
        type: "response";
    }

    export interface Error extends ErrorEventDetails.Raw {
        type: "error";
    }

    export interface Cancelled extends CancelEventDetails.Raw {
        type: "cancelled";
    }

    export interface ServerError extends ServerErrorEventDetails.Raw {
        type: "server_error";
    }
}
