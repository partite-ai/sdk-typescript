//  This file was auto-generated from our API Definition.

import type * as PartiteAi from "../index.js";

/**
 * A chunk of data in the event stream
 */
export type ResponseEventData =
    | PartiteAi.ResponseEventData.Task
    | PartiteAi.ResponseEventData.TaskResponse
    | PartiteAi.ResponseEventData.Message
    | PartiteAi.ResponseEventData.Thinking
    | PartiteAi.ResponseEventData.Response
    | PartiteAi.ResponseEventData.Error
    | PartiteAi.ResponseEventData.Cancelled
    | PartiteAi.ResponseEventData.ServerError;

export namespace ResponseEventData {
    export interface Task extends PartiteAi.TaskEventDetails {
        type: "task";
    }

    export interface TaskResponse extends PartiteAi.TaskResponseEventDetails {
        type: "task_response";
    }

    export interface Message extends PartiteAi.MessageEventDetails {
        type: "message";
    }

    export interface Thinking extends PartiteAi.ThinkingEventDetails {
        type: "thinking";
    }

    export interface Response extends PartiteAi.ResponseEventDetails {
        type: "response";
    }

    export interface Error extends PartiteAi.ErrorEventDetails {
        type: "error";
    }

    export interface Cancelled extends PartiteAi.CancelEventDetails {
        type: "cancelled";
    }

    export interface ServerError extends PartiteAi.ServerErrorEventDetails {
        type: "server_error";
    }
}
