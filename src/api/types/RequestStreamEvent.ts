//  This file was auto-generated from our API Definition.

import type * as PartiteAi from "../index.js";

/**
 * One event of a request's stream.
 */
export type RequestStreamEvent =
    | PartiteAi.RequestStreamEvent.Started
    | PartiteAi.RequestStreamEvent.Task
    | PartiteAi.RequestStreamEvent.TaskResponse
    | PartiteAi.RequestStreamEvent.Message
    | PartiteAi.RequestStreamEvent.Thinking
    | PartiteAi.RequestStreamEvent.Response
    | PartiteAi.RequestStreamEvent.Error
    | PartiteAi.RequestStreamEvent.Cancelled
    | PartiteAi.RequestStreamEvent.ServerError;

export namespace RequestStreamEvent {
    export interface Started extends PartiteAi.StartedEvent {
        type: "started";
    }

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

    export interface ServerError extends PartiteAi.ServerErrorEvent {
        type: "server_error";
    }
}
