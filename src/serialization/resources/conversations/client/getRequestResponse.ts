/**
 * This file was auto-generated from our API Definition.
 */

import * as core from "../../../../core/index.js";
import type * as serializers from "../../../index.js";

export const Response: core.serialization.Schema<
    serializers.conversations.getRequestResponse.Response.Raw,
    Record<string, unknown>
> = core.serialization.record(core.serialization.string(), core.serialization.unknown());

export declare namespace Response {
    export type Raw = Record<string, unknown>;
}
