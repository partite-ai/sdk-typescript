/**
 * This file was auto-generated from our API Definition.
 */

import type * as core from "../../core/index.js";
import * as errors from "../../errors/index.js";
import type * as PartiteAi from "../index.js";

export class InternalServerError extends errors.PartiteAiError {
    constructor(body: PartiteAi.GenericErrorResponse, rawResponse?: core.RawResponse) {
        super({
            message: "InternalServerError",
            statusCode: 500,
            body: body,
            rawResponse: rawResponse,
        });
        Object.setPrototypeOf(this, InternalServerError.prototype);
    }
}
