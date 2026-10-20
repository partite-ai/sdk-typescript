//  This file was auto-generated from our API Definition.

import type * as PartiteAi from "../../api/index.js";
import * as core from "../../core/index.js";
import type * as serializers from "../index.js";

export const RequestStatus: core.serialization.Schema<serializers.RequestStatus.Raw, PartiteAi.RequestStatus> =
    core.serialization.enum_(["running", "waiting", "completed", "failed", "cancelled"]);

export declare namespace RequestStatus {
    export type Raw = "running" | "waiting" | "completed" | "failed" | "cancelled";
}
