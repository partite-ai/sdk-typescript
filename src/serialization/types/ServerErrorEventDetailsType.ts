//  This file was auto-generated from our API Definition.

import type * as PartiteAi from "../../api/index.js";
import * as core from "../../core/index.js";
import type * as serializers from "../index.js";

export const ServerErrorEventDetailsType: core.serialization.Schema<
    serializers.ServerErrorEventDetailsType.Raw,
    PartiteAi.ServerErrorEventDetailsType
> = core.serialization.enum_(["server_error"]);

export declare namespace ServerErrorEventDetailsType {
    export type Raw = "server_error";
}
