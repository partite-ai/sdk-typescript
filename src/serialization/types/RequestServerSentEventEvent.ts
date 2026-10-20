//  This file was auto-generated from our API Definition.

import type * as PartiteAi from "../../api/index.js";
import * as core from "../../core/index.js";
import type * as serializers from "../index.js";

export const RequestServerSentEventEvent: core.serialization.Schema<
    serializers.RequestServerSentEventEvent.Raw,
    PartiteAi.RequestServerSentEventEvent
> = core.serialization.enum_([
    "started",
    "task",
    "task_response",
    "message",
    "thinking",
    "response",
    "request_error",
    "cancelled",
    "server_error",
]);

export declare namespace RequestServerSentEventEvent {
    export type Raw =
        | "started"
        | "task"
        | "task_response"
        | "message"
        | "thinking"
        | "response"
        | "request_error"
        | "cancelled"
        | "server_error";
}
