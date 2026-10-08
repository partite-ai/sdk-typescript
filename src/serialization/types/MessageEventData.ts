//  This file was auto-generated from our API Definition.

import type * as PartiteAi from "../../api/index.js";
import * as core from "../../core/index.js";
import type * as serializers from "../index.js";
import { CancelEventDetails } from "./CancelEventDetails.js";
import { ErrorEventDetails } from "./ErrorEventDetails.js";
import { MessageEventDetails } from "./MessageEventDetails.js";
import { ResponseEventDetails } from "./ResponseEventDetails.js";
import { TaskEventDetails } from "./TaskEventDetails.js";
import { TaskResponseEventDetails } from "./TaskResponseEventDetails.js";
import { ThinkingEventDetails } from "./ThinkingEventDetails.js";

export const MessageEventData: core.serialization.Schema<serializers.MessageEventData.Raw, PartiteAi.MessageEventData> =
    core.serialization
        .union("type", {
            task: TaskEventDetails,
            task_response: TaskResponseEventDetails,
            message: MessageEventDetails,
            thinking: ThinkingEventDetails,
            response: ResponseEventDetails,
            error: ErrorEventDetails,
            cancelled: CancelEventDetails,
        })
        .transform<PartiteAi.MessageEventData>({
            transform: (value) => value,
            untransform: (value) => value,
        });

export declare namespace MessageEventData {
    export type Raw =
        | MessageEventData.Task
        | MessageEventData.TaskResponse
        | MessageEventData.Message
        | MessageEventData.Thinking
        | MessageEventData.Response
        | MessageEventData.Error
        | MessageEventData.Cancelled;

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
}
