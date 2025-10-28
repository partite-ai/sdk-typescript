/**
 * This file was auto-generated from our API Definition.
 */

import { Conversations } from "./api/resources/conversations/client/Client.js";
import type { BaseClientOptions, BaseRequestOptions } from "./BaseClient.js";
import { mergeHeaders } from "./core/headers.js";
import * as core from "./core/index.js";

export declare namespace PartiteAiClient {
    export interface Options extends BaseClientOptions {}

    export interface RequestOptions extends BaseRequestOptions {}
}

export class PartiteAiClient {
    protected readonly _options: PartiteAiClient.Options;
    protected _conversations: Conversations | undefined;

    constructor(_options: PartiteAiClient.Options = {}) {
        this._options = {
            ..._options,
            headers: mergeHeaders(
                {
                    "X-Fern-Language": "JavaScript",
                    "X-Fern-SDK-Name": "@partite-ai/sdk",
                    "X-Fern-SDK-Version": "1.0.0-beta1",
                    "X-Fern-Runtime": core.RUNTIME.type,
                    "X-Fern-Runtime-Version": core.RUNTIME.version,
                },
                _options?.headers,
            ),
        };
    }

    public get conversations(): Conversations {
        return (this._conversations ??= new Conversations(this._options));
    }
}
