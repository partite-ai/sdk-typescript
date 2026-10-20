//  This file was auto-generated from our API Definition.

import type * as PartiteAi from "../index.js";

/**
 * One stored event of a request.
 */
export type RequestEvent =
    | PartiteAi.RequestEvent.Task
    | PartiteAi.RequestEvent.TaskResponse
    | PartiteAi.RequestEvent.Message
    | PartiteAi.RequestEvent.Thinking
    | PartiteAi.RequestEvent.Response
    | PartiteAi.RequestEvent.Error
    | PartiteAi.RequestEvent.Cancelled;

export namespace RequestEvent {
    export interface Task extends PartiteAi.TaskEvent {
        type: "task";
    }

    export interface TaskResponse extends PartiteAi.TaskResponseEvent {
        type: "task_response";
    }

    export interface Message extends PartiteAi.MessageEvent {
        type: "message";
    }

    export interface Thinking extends PartiteAi.ThinkingEvent {
        type: "thinking";
    }

    export interface Response extends PartiteAi.ResponseEvent {
        type: "response";
    }

    export interface Error extends PartiteAi.ErrorEvent {
        type: "error";
    }

    export interface Cancelled extends PartiteAi.CancelledEvent {
        type: "cancelled";
    }
}
