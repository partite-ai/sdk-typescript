//  This file was auto-generated from our API Definition.

import type * as PartiteAi from "../../api/index.js";
import * as core from "../../core/index.js";
import type * as serializers from "../index.js";
import { CancelledEvent } from "./CancelledEvent.js";
import { ErrorEvent } from "./ErrorEvent.js";
import { MessageEvent } from "./MessageEvent.js";
import { ResponseEvent } from "./ResponseEvent.js";
import { TaskEvent } from "./TaskEvent.js";
import { TaskResponseEvent } from "./TaskResponseEvent.js";
import { ThinkingEvent } from "./ThinkingEvent.js";

export const RequestEvent: core.serialization.Schema<serializers.RequestEvent.Raw, PartiteAi.RequestEvent> =
    core.serialization
        .union("type", {
            task: TaskEvent,
            task_response: TaskResponseEvent,
            message: MessageEvent,
            thinking: ThinkingEvent,
            response: ResponseEvent,
            error: ErrorEvent,
            cancelled: CancelledEvent,
        })
        .transform<PartiteAi.RequestEvent>({
            transform: (value) => value,
            untransform: (value) => value,
        });

export declare namespace RequestEvent {
    export type Raw =
        | RequestEvent.Task
        | RequestEvent.TaskResponse
        | RequestEvent.Message
        | RequestEvent.Thinking
        | RequestEvent.Response
        | RequestEvent.Error
        | RequestEvent.Cancelled;

    export interface Task extends TaskEvent.Raw {
        type: "task";
    }

    export interface TaskResponse extends TaskResponseEvent.Raw {
        type: "task_response";
    }

    export interface Message extends MessageEvent.Raw {
        type: "message";
    }

    export interface Thinking extends ThinkingEvent.Raw {
        type: "thinking";
    }

    export interface Response extends ResponseEvent.Raw {
        type: "response";
    }

    export interface Error extends ErrorEvent.Raw {
        type: "error";
    }

    export interface Cancelled extends CancelledEvent.Raw {
        type: "cancelled";
    }
}
