/**
 * This file was auto-generated from our API Definition.
 */

import type * as PartiteAi from "../../api/index.js";
import * as core from "../../core/index.js";
import type * as serializers from "../index.js";
import { ErrorEvent } from "./ErrorEvent.js";
import { MessageEvent } from "./MessageEvent.js";

export const SseEvent: core.serialization.Schema<serializers.SseEvent.Raw, PartiteAi.SseEvent> = core.serialization
    .union("event", {
        error: ErrorEvent,
        message: MessageEvent,
    })
    .transform<PartiteAi.SseEvent>({
        transform: (value) => value,
        untransform: (value) => value,
    });

export declare namespace SseEvent {
    export type Raw = SseEvent.Error | SseEvent.Message;

    export interface Error extends ErrorEvent.Raw {
        event: "error";
    }

    export interface Message extends MessageEvent.Raw {
        event: "message";
    }
}
