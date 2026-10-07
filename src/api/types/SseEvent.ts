//  This file was auto-generated from our API Definition.

import type * as PartiteAi from "../index.js";

export type SseEvent = PartiteAi.SseEvent.Error | PartiteAi.SseEvent.Message;

export namespace SseEvent {
    export interface Error extends PartiteAi.ErrorEvent {
        event: "error";
    }

    export interface Message extends PartiteAi.MessageEvent {
        event: "message";
    }
}
