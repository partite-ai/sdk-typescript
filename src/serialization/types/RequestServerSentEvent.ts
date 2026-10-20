//  This file was auto-generated from our API Definition.

import type * as PartiteAi from "../../api/index.js";
import * as core from "../../core/index.js";
import type * as serializers from "../index.js";
import { RequestServerSentEventEvent } from "./RequestServerSentEventEvent.js";

export const RequestServerSentEvent: core.serialization.ObjectSchema<
    serializers.RequestServerSentEvent.Raw,
    PartiteAi.RequestServerSentEvent
> = core.serialization.object({
    id: core.serialization.string().optional(),
    event: RequestServerSentEventEvent,
    data: core.serialization.string(),
});

export declare namespace RequestServerSentEvent {
    export interface Raw {
        id?: string | null;
        event: RequestServerSentEventEvent.Raw;
        data: string;
    }
}
