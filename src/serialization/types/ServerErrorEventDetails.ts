//  This file was auto-generated from our API Definition.

import type * as PartiteAi from "../../api/index.js";
import * as core from "../../core/index.js";
import type * as serializers from "../index.js";
import { ServerErrorEventDetailsType } from "./ServerErrorEventDetailsType.js";

export const ServerErrorEventDetails: core.serialization.ObjectSchema<
    serializers.ServerErrorEventDetails.Raw,
    PartiteAi.ServerErrorEventDetails
> = core.serialization.object({
    type: ServerErrorEventDetailsType,
    error: core.serialization.string(),
});

export declare namespace ServerErrorEventDetails {
    export interface Raw {
        type: ServerErrorEventDetailsType.Raw;
        error: string;
    }
}
