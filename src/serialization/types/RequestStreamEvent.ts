//  This file was auto-generated from our API Definition.

import type * as PartiteAi from "../../api/index.js";
import * as core from "../../core/index.js";
import type * as serializers from "../index.js";
import { CancelledEvent } from "./CancelledEvent.js";
import { ErrorEvent } from "./ErrorEvent.js";
import { MessageEvent } from "./MessageEvent.js";
import { ResponseEvent } from "./ResponseEvent.js";
import { ServerErrorEvent } from "./ServerErrorEvent.js";
import { StartedEvent } from "./StartedEvent.js";
import { TaskEvent } from "./TaskEvent.js";
import { TaskResponseEvent } from "./TaskResponseEvent.js";
import { ThinkingEvent } from "./ThinkingEvent.js";

export const RequestStreamEvent: core.serialization.Schema<
    serializers.RequestStreamEvent.Raw,
    PartiteAi.RequestStreamEvent
> = core.serialization
    .union("type", {
        started: StartedEvent,
        task: TaskEvent,
        task_response: TaskResponseEvent,
        message: MessageEvent,
        thinking: ThinkingEvent,
        response: ResponseEvent,
        error: ErrorEvent,
        cancelled: CancelledEvent,
        server_error: ServerErrorEvent,
    })
    .transform<PartiteAi.RequestStreamEvent>({
        transform: (value) => value,
        untransform: (value) => value,
    });

export declare namespace RequestStreamEvent {
    export type Raw =
        | RequestStreamEvent.Started
        | RequestStreamEvent.Task
        | RequestStreamEvent.TaskResponse
        | RequestStreamEvent.Message
        | RequestStreamEvent.Thinking
        | RequestStreamEvent.Response
        | RequestStreamEvent.Error
        | RequestStreamEvent.Cancelled
        | RequestStreamEvent.ServerError;

    export interface Started extends StartedEvent.Raw {
        type: "started";
    }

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

    export interface ServerError extends ServerErrorEvent.Raw {
        type: "server_error";
    }
}
