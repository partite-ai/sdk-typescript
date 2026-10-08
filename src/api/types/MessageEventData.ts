//  This file was auto-generated from our API Definition.

import type * as PartiteAi from "../index.js";

/**
 * Details about a message from the model
 */
export type MessageEventData =
    | PartiteAi.MessageEventData.Task
    | PartiteAi.MessageEventData.TaskResponse
    | PartiteAi.MessageEventData.Message
    | PartiteAi.MessageEventData.Thinking
    | PartiteAi.MessageEventData.Response
    | PartiteAi.MessageEventData.Error
    | PartiteAi.MessageEventData.Cancelled;

export namespace MessageEventData {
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
}
