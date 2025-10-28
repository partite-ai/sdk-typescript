/**
 * This file was auto-generated from our API Definition.
 */

import type * as PartiteAi from "../../api/index.js";
import * as core from "../../core/index.js";
import type * as serializers from "../index.js";

export const AttachmentInfo: core.serialization.ObjectSchema<serializers.AttachmentInfo.Raw, PartiteAi.AttachmentInfo> =
    core.serialization.object({
        referenceUrl: core.serialization.property("reference_url", core.serialization.string()),
        filename: core.serialization.string(),
    });

export declare namespace AttachmentInfo {
    export interface Raw {
        reference_url: string;
        filename: string;
    }
}
