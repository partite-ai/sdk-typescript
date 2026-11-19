//  This file was auto-generated from our API Definition.

import type * as PartiteAi from "../../api/index.js";
import * as core from "../../core/index.js";
import type * as serializers from "../index.js";

export const ResourceKind: core.serialization.Schema<serializers.ResourceKind.Raw, PartiteAi.ResourceKind> =
    core.serialization.enum_(["file", "tool_media", "embedded", "link", "read_result"]);

export declare namespace ResourceKind {
    export type Raw = "file" | "tool_media" | "embedded" | "link" | "read_result";
}
