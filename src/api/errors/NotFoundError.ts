//  This file was auto-generated from our API Definition.

import type * as core from "../../core/index.js";
import * as errors from "../../errors/index.js";
import type * as PartiteAi from "../index.js";

export class NotFoundError extends errors.PartiteAiError {
    public declare readonly body: PartiteAi.GenericErrorResponse;

    constructor(body: PartiteAi.GenericErrorResponse, rawResponse?: core.RawResponse) {
        super({
            message: "NotFoundError",
            statusCode: 404,
            body: body,
            rawResponse: rawResponse,
        });
        Object.setPrototypeOf(this, new.target.prototype);
        if (Error.captureStackTrace) {
            Error.captureStackTrace(this, this.constructor);
        }

        this.name = "NotFoundError";
    }
}
