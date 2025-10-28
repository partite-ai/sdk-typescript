/**
 * This file was auto-generated from our API Definition.
 */

import type * as PartiteAi from "../../api/index.js";
import * as core from "../../core/index.js";
import type * as serializers from "../index.js";
import { ServerErrorEventDetails } from "./ServerErrorEventDetails.js";

export const ErrorEvent: core.serialization.ObjectSchema<serializers.ErrorEvent.Raw, PartiteAi.ErrorEvent> =
    core.serialization.object({
        id: core.serialization.string().optional(),
        data: ServerErrorEventDetails,
    });

export declare namespace ErrorEvent {
    export interface Raw {
        id?: string | null;
        data: ServerErrorEventDetails.Raw;
    }
}
