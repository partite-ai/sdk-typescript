//  This file was auto-generated from our API Definition.

import type { BaseClientOptions, BaseRequestOptions } from "../../../../BaseClient.js";
import { type NormalizedClientOptionsWithAuth, normalizeClientOptionsWithAuth } from "../../../../BaseClient.js";
import { mergeHeaders, mergeOnlyDefinedHeaders } from "../../../../core/headers.js";
import * as core from "../../../../core/index.js";
import { toJson } from "../../../../core/json.js";
import { mergeAdditionalBodyParameters } from "../../../../core/requestBody.js";
import * as environments from "../../../../environments.js";
import { handleNonStatusCodeError } from "../../../../errors/handleNonStatusCodeError.js";
import * as errors from "../../../../errors/index.js";
import * as serializers from "../../../../serialization/index.js";
import { CreateConversationParams } from "../../../../serialization/types/CreateConversationParams.js";
import { CreateRequestParams } from "../../../../serialization/types/CreateRequestParams.js";
import * as PartiteAi from "../../../index.js";

export declare namespace ConversationsClient {
    export type Options = BaseClientOptions;

    export interface RequestOptions extends BaseRequestOptions {}
}

/**
 * Start conversations and read them.
 */
export class ConversationsClient {
    protected readonly _options: NormalizedClientOptionsWithAuth<ConversationsClient.Options>;

    constructor(options: ConversationsClient.Options = {}) {
        this._options = normalizeClientOptionsWithAuth(options);
    }

    /**
     * Starts a conversation on a mesh version or a route. With `input`, it also sends the first message, and answers like sending a message does: `wait` and a streaming `Accept` apply to that first request. An external ID already in use is a 409.
     *
     * @param {PartiteAi.CreateConversationRequest} request
     * @param {ConversationsClient.RequestOptions} requestOptions - Request-specific configuration.
     *
     * @throws {@link PartiteAi.BadRequestError}
     * @throws {@link PartiteAi.ForbiddenError}
     * @throws {@link PartiteAi.NotFoundError}
     * @throws {@link PartiteAi.NotAcceptableError}
     * @throws {@link PartiteAi.ConflictError}
     * @throws {@link PartiteAi.ContentTooLargeError}
     * @throws {@link PartiteAi.UnsupportedMediaTypeError}
     * @throws {@link errors.PartiteAiError}
     * @throws {@link errors.PartiteAiTimeoutError}
     *
     * @example
     *     import { createReadStream } from "fs";
     *     await client.conversations.createConversation({
     *         params: {}
     *     })
     */
    public createConversation(
        request: PartiteAi.CreateConversationRequest,
        requestOptions?: ConversationsClient.RequestOptions,
    ): core.HttpResponsePromise<PartiteAi.CreatedConversation> {
        return core.HttpResponsePromise.fromPromise(this.__createConversation(request, requestOptions));
    }

    private async __createConversation(
        request: PartiteAi.CreateConversationRequest,
        requestOptions?: ConversationsClient.RequestOptions,
    ): Promise<core.WithRawResponse<PartiteAi.CreatedConversation>> {
        const _queryParams: Record<string, unknown> = {
            wait: request.wait,
        };
        const _body = await core.newFormData();
        _body.append(
            "params",
            toJson(
                CreateConversationParams.jsonOrThrow(request.params, {
                    unrecognizedObjectKeys: "passthrough",
                    allowUnrecognizedUnionMembers: true,
                    allowUnrecognizedEnumValues: true,
                    omitUndefined: true,
                    breadcrumbsPrefix: ["request", "params"],
                }),
            ),
        );
        if (request.attachments != null) {
            for (const _file of request.attachments) {
                await _body.appendFile("attachments", _file);
            }
        }

        const _maybeEncodedRequest = await _body.getRequest();
        const _authRequest: core.AuthRequest = await this._options.authProvider.getAuthRequest();
        const _headers: core.Fetcher.Args["headers"] = mergeHeaders(
            _authRequest.headers,
            this._options?.headers,
            mergeOnlyDefinedHeaders({ ..._maybeEncodedRequest.headers }),
            requestOptions?.headers,
        );
        const _response = await core.fetcher({
            url: core.url.join(
                (await core.Supplier.get(this._options.baseUrl)) ??
                    (await core.Supplier.get(this._options.environment)) ??
                    environments.PartiteAiEnvironment.Default,
                "conversations",
            ),
            method: "POST",
            headers: _headers,
            queryString: core.url
                .queryBuilder()
                .addMany(_queryParams)
                .mergeAdditional(requestOptions?.queryParams)
                .build(),
            requestType: "file",
            duplex: _maybeEncodedRequest.duplex,
            body: _maybeEncodedRequest.body,
            timeoutMs: (requestOptions?.timeoutInSeconds ?? this._options?.timeoutInSeconds ?? 60) * 1000,
            maxRetries: 0,
            abortSignal: requestOptions?.abortSignal,
            fetchFn: this._options?.fetch,
            logging: this._options.logging,
        });
        if (_response.ok) {
            return {
                data: serializers.CreatedConversation.parseOrThrow(_response.body, {
                    unrecognizedObjectKeys: "passthrough",
                    allowUnrecognizedUnionMembers: true,
                    allowUnrecognizedEnumValues: true,
                    skipValidation: true,
                    breadcrumbsPrefix: ["response"],
                }),
                rawResponse: _response.rawResponse,
            };
        }

        if (_response.error.reason === "status-code") {
            switch (_response.error.statusCode) {
                case 400:
                    throw new PartiteAi.BadRequestError(
                        serializers.Problem.parseOrThrow(_response.error.body, {
                            unrecognizedObjectKeys: "passthrough",
                            allowUnrecognizedUnionMembers: true,
                            allowUnrecognizedEnumValues: true,
                            skipValidation: true,
                            breadcrumbsPrefix: ["response"],
                        }),
                        _response.rawResponse,
                    );
                case 403:
                    throw new PartiteAi.ForbiddenError(
                        serializers.BoundaryProblem.parseOrThrow(_response.error.body, {
                            unrecognizedObjectKeys: "passthrough",
                            allowUnrecognizedUnionMembers: true,
                            allowUnrecognizedEnumValues: true,
                            skipValidation: true,
                            breadcrumbsPrefix: ["response"],
                        }),
                        _response.rawResponse,
                    );
                case 404:
                    throw new PartiteAi.NotFoundError(
                        serializers.Problem.parseOrThrow(_response.error.body, {
                            unrecognizedObjectKeys: "passthrough",
                            allowUnrecognizedUnionMembers: true,
                            allowUnrecognizedEnumValues: true,
                            skipValidation: true,
                            breadcrumbsPrefix: ["response"],
                        }),
                        _response.rawResponse,
                    );
                case 406:
                    throw new PartiteAi.NotAcceptableError(
                        serializers.Problem.parseOrThrow(_response.error.body, {
                            unrecognizedObjectKeys: "passthrough",
                            allowUnrecognizedUnionMembers: true,
                            allowUnrecognizedEnumValues: true,
                            skipValidation: true,
                            breadcrumbsPrefix: ["response"],
                        }),
                        _response.rawResponse,
                    );
                case 409:
                    throw new PartiteAi.ConflictError(
                        serializers.Problem.parseOrThrow(_response.error.body, {
                            unrecognizedObjectKeys: "passthrough",
                            allowUnrecognizedUnionMembers: true,
                            allowUnrecognizedEnumValues: true,
                            skipValidation: true,
                            breadcrumbsPrefix: ["response"],
                        }),
                        _response.rawResponse,
                    );
                case 413:
                    throw new PartiteAi.ContentTooLargeError(
                        serializers.Problem.parseOrThrow(_response.error.body, {
                            unrecognizedObjectKeys: "passthrough",
                            allowUnrecognizedUnionMembers: true,
                            allowUnrecognizedEnumValues: true,
                            skipValidation: true,
                            breadcrumbsPrefix: ["response"],
                        }),
                        _response.rawResponse,
                    );
                case 415:
                    throw new PartiteAi.UnsupportedMediaTypeError(
                        serializers.Problem.parseOrThrow(_response.error.body, {
                            unrecognizedObjectKeys: "passthrough",
                            allowUnrecognizedUnionMembers: true,
                            allowUnrecognizedEnumValues: true,
                            skipValidation: true,
                            breadcrumbsPrefix: ["response"],
                        }),
                        _response.rawResponse,
                    );
                default:
                    throw new errors.PartiteAiError({
                        statusCode: _response.error.statusCode,
                        body: _response.error.body,
                        rawResponse: _response.rawResponse,
                    });
            }
        }

        return handleNonStatusCodeError(_response.error, _response.rawResponse, "POST", "/conversations");
    }

    /**
     * @param {PartiteAi.GetConversationRequest} request
     * @param {ConversationsClient.RequestOptions} requestOptions - Request-specific configuration.
     *
     * @throws {@link PartiteAi.NotFoundError}
     * @throws {@link errors.PartiteAiError}
     * @throws {@link errors.PartiteAiTimeoutError}
     *
     * @example
     *     await client.conversations.getConversation({
     *         conversationId: "extid=thread-42"
     *     })
     */
    public getConversation(
        request: PartiteAi.GetConversationRequest,
        requestOptions?: ConversationsClient.RequestOptions,
    ): core.HttpResponsePromise<PartiteAi.Conversation> {
        return core.HttpResponsePromise.fromPromise(this.__getConversation(request, requestOptions));
    }

    private async __getConversation(
        request: PartiteAi.GetConversationRequest,
        requestOptions?: ConversationsClient.RequestOptions,
    ): Promise<core.WithRawResponse<PartiteAi.Conversation>> {
        const { conversationId } = request;
        const _authRequest: core.AuthRequest = await this._options.authProvider.getAuthRequest();
        const _headers: core.Fetcher.Args["headers"] = mergeHeaders(
            _authRequest.headers,
            this._options?.headers,
            requestOptions?.headers,
        );
        const _response = await core.fetcher({
            url: core.url.join(
                (await core.Supplier.get(this._options.baseUrl)) ??
                    (await core.Supplier.get(this._options.environment)) ??
                    environments.PartiteAiEnvironment.Default,
                `conversations/${core.url.encodePathParam(conversationId)}`,
            ),
            method: "GET",
            headers: _headers,
            queryString: core.url.queryBuilder().mergeAdditional(requestOptions?.queryParams).build(),
            timeoutMs: (requestOptions?.timeoutInSeconds ?? this._options?.timeoutInSeconds ?? 60) * 1000,
            maxRetries: requestOptions?.maxRetries ?? this._options?.maxRetries,
            abortSignal: requestOptions?.abortSignal,
            fetchFn: this._options?.fetch,
            logging: this._options.logging,
        });
        if (_response.ok) {
            return {
                data: serializers.Conversation.parseOrThrow(_response.body, {
                    unrecognizedObjectKeys: "passthrough",
                    allowUnrecognizedUnionMembers: true,
                    allowUnrecognizedEnumValues: true,
                    skipValidation: true,
                    breadcrumbsPrefix: ["response"],
                }),
                rawResponse: _response.rawResponse,
            };
        }

        if (_response.error.reason === "status-code") {
            switch (_response.error.statusCode) {
                case 404:
                    throw new PartiteAi.NotFoundError(
                        serializers.Problem.parseOrThrow(_response.error.body, {
                            unrecognizedObjectKeys: "passthrough",
                            allowUnrecognizedUnionMembers: true,
                            allowUnrecognizedEnumValues: true,
                            skipValidation: true,
                            breadcrumbsPrefix: ["response"],
                        }),
                        _response.rawResponse,
                    );
                default:
                    throw new errors.PartiteAiError({
                        statusCode: _response.error.statusCode,
                        body: _response.error.body,
                        rawResponse: _response.rawResponse,
                    });
            }
        }

        return handleNonStatusCodeError(
            _response.error,
            _response.rawResponse,
            "GET",
            "/conversations/{conversation_id}",
        );
    }

    /**
     * The intents of the mesh version the conversation runs on, with the schema of the input each takes and of the responses each gives. An intent the caller's boundaries don't allow is left out.
     *
     * @param {PartiteAi.ListIntentsRequest} request
     * @param {ConversationsClient.RequestOptions} requestOptions - Request-specific configuration.
     *
     * @throws {@link PartiteAi.NotFoundError}
     * @throws {@link errors.PartiteAiError}
     * @throws {@link errors.PartiteAiTimeoutError}
     *
     * @example
     *     await client.conversations.listIntents({
     *         conversationId: "extid=thread-42"
     *     })
     */
    public listIntents(
        request: PartiteAi.ListIntentsRequest,
        requestOptions?: ConversationsClient.RequestOptions,
    ): core.HttpResponsePromise<PartiteAi.ListIntentsResponse> {
        return core.HttpResponsePromise.fromPromise(this.__listIntents(request, requestOptions));
    }

    private async __listIntents(
        request: PartiteAi.ListIntentsRequest,
        requestOptions?: ConversationsClient.RequestOptions,
    ): Promise<core.WithRawResponse<PartiteAi.ListIntentsResponse>> {
        const { conversationId } = request;
        const _authRequest: core.AuthRequest = await this._options.authProvider.getAuthRequest();
        const _headers: core.Fetcher.Args["headers"] = mergeHeaders(
            _authRequest.headers,
            this._options?.headers,
            requestOptions?.headers,
        );
        const _response = await core.fetcher({
            url: core.url.join(
                (await core.Supplier.get(this._options.baseUrl)) ??
                    (await core.Supplier.get(this._options.environment)) ??
                    environments.PartiteAiEnvironment.Default,
                `conversations/${core.url.encodePathParam(conversationId)}/intents`,
            ),
            method: "GET",
            headers: _headers,
            queryString: core.url.queryBuilder().mergeAdditional(requestOptions?.queryParams).build(),
            timeoutMs: (requestOptions?.timeoutInSeconds ?? this._options?.timeoutInSeconds ?? 60) * 1000,
            maxRetries: requestOptions?.maxRetries ?? this._options?.maxRetries,
            abortSignal: requestOptions?.abortSignal,
            fetchFn: this._options?.fetch,
            logging: this._options.logging,
        });
        if (_response.ok) {
            return {
                data: serializers.ListIntentsResponse.parseOrThrow(_response.body, {
                    unrecognizedObjectKeys: "passthrough",
                    allowUnrecognizedUnionMembers: true,
                    allowUnrecognizedEnumValues: true,
                    skipValidation: true,
                    breadcrumbsPrefix: ["response"],
                }),
                rawResponse: _response.rawResponse,
            };
        }

        if (_response.error.reason === "status-code") {
            switch (_response.error.statusCode) {
                case 404:
                    throw new PartiteAi.NotFoundError(
                        serializers.Problem.parseOrThrow(_response.error.body, {
                            unrecognizedObjectKeys: "passthrough",
                            allowUnrecognizedUnionMembers: true,
                            allowUnrecognizedEnumValues: true,
                            skipValidation: true,
                            breadcrumbsPrefix: ["response"],
                        }),
                        _response.rawResponse,
                    );
                default:
                    throw new errors.PartiteAiError({
                        statusCode: _response.error.statusCode,
                        body: _response.error.body,
                        rawResponse: _response.rawResponse,
                    });
            }
        }

        return handleNonStatusCodeError(
            _response.error,
            _response.rawResponse,
            "GET",
            "/conversations/{conversation_id}/intents",
        );
    }

    /**
     * A page of the conversation's requests, oldest first. A `waiting` request shows at most five of its open tasks.
     *
     * @param {PartiteAi.ListRequestsRequest} request
     * @param {ConversationsClient.RequestOptions} requestOptions - Request-specific configuration.
     *
     * @throws {@link PartiteAi.BadRequestError}
     * @throws {@link PartiteAi.NotFoundError}
     * @throws {@link errors.PartiteAiError}
     * @throws {@link errors.PartiteAiTimeoutError}
     *
     * @example
     *     await client.conversations.listRequests({
     *         conversationId: "extid=thread-42"
     *     })
     */
    public listRequests(
        request: PartiteAi.ListRequestsRequest,
        requestOptions?: ConversationsClient.RequestOptions,
    ): core.HttpResponsePromise<PartiteAi.ListRequestsResponse> {
        return core.HttpResponsePromise.fromPromise(this.__listRequests(request, requestOptions));
    }

    private async __listRequests(
        request: PartiteAi.ListRequestsRequest,
        requestOptions?: ConversationsClient.RequestOptions,
    ): Promise<core.WithRawResponse<PartiteAi.ListRequestsResponse>> {
        const { conversationId, limit, after } = request;
        const _queryParams: Record<string, unknown> = {
            limit,
            after,
        };
        const _authRequest: core.AuthRequest = await this._options.authProvider.getAuthRequest();
        const _headers: core.Fetcher.Args["headers"] = mergeHeaders(
            _authRequest.headers,
            this._options?.headers,
            requestOptions?.headers,
        );
        const _response = await core.fetcher({
            url: core.url.join(
                (await core.Supplier.get(this._options.baseUrl)) ??
                    (await core.Supplier.get(this._options.environment)) ??
                    environments.PartiteAiEnvironment.Default,
                `conversations/${core.url.encodePathParam(conversationId)}/requests`,
            ),
            method: "GET",
            headers: _headers,
            queryString: core.url
                .queryBuilder()
                .addMany(_queryParams)
                .mergeAdditional(requestOptions?.queryParams)
                .build(),
            timeoutMs: (requestOptions?.timeoutInSeconds ?? this._options?.timeoutInSeconds ?? 60) * 1000,
            maxRetries: requestOptions?.maxRetries ?? this._options?.maxRetries,
            abortSignal: requestOptions?.abortSignal,
            fetchFn: this._options?.fetch,
            logging: this._options.logging,
        });
        if (_response.ok) {
            return {
                data: serializers.ListRequestsResponse.parseOrThrow(_response.body, {
                    unrecognizedObjectKeys: "passthrough",
                    allowUnrecognizedUnionMembers: true,
                    allowUnrecognizedEnumValues: true,
                    skipValidation: true,
                    breadcrumbsPrefix: ["response"],
                }),
                rawResponse: _response.rawResponse,
            };
        }

        if (_response.error.reason === "status-code") {
            switch (_response.error.statusCode) {
                case 400:
                    throw new PartiteAi.BadRequestError(
                        serializers.Problem.parseOrThrow(_response.error.body, {
                            unrecognizedObjectKeys: "passthrough",
                            allowUnrecognizedUnionMembers: true,
                            allowUnrecognizedEnumValues: true,
                            skipValidation: true,
                            breadcrumbsPrefix: ["response"],
                        }),
                        _response.rawResponse,
                    );
                case 404:
                    throw new PartiteAi.NotFoundError(
                        serializers.Problem.parseOrThrow(_response.error.body, {
                            unrecognizedObjectKeys: "passthrough",
                            allowUnrecognizedUnionMembers: true,
                            allowUnrecognizedEnumValues: true,
                            skipValidation: true,
                            breadcrumbsPrefix: ["response"],
                        }),
                        _response.rawResponse,
                    );
                default:
                    throw new errors.PartiteAiError({
                        statusCode: _response.error.statusCode,
                        body: _response.error.body,
                        rawResponse: _response.rawResponse,
                    });
            }
        }

        return handleNonStatusCodeError(
            _response.error,
            _response.rawResponse,
            "GET",
            "/conversations/{conversation_id}/requests",
        );
    }

    /**
     * Sends a message to the conversation, which starts a request.
     *
     * @param {PartiteAi.CreateRequestRequest} request
     * @param {ConversationsClient.RequestOptions} requestOptions - Request-specific configuration.
     *
     * @throws {@link PartiteAi.BadRequestError}
     * @throws {@link PartiteAi.ForbiddenError}
     * @throws {@link PartiteAi.NotFoundError}
     * @throws {@link PartiteAi.NotAcceptableError}
     * @throws {@link PartiteAi.ContentTooLargeError}
     * @throws {@link PartiteAi.UnsupportedMediaTypeError}
     * @throws {@link errors.PartiteAiError}
     * @throws {@link errors.PartiteAiTimeoutError}
     *
     * @example
     *     import { createReadStream } from "fs";
     *     await client.conversations.createRequest({
     *         conversationId: "extid=thread-42",
     *         params: {
     *             input: {
     *                 "key": "value"
     *             }
     *         }
     *     })
     */
    public createRequest(
        request: PartiteAi.CreateRequestRequest,
        requestOptions?: ConversationsClient.RequestOptions,
    ): core.HttpResponsePromise<PartiteAi.Request> {
        return core.HttpResponsePromise.fromPromise(this.__createRequest(request, requestOptions));
    }

    private async __createRequest(
        request: PartiteAi.CreateRequestRequest,
        requestOptions?: ConversationsClient.RequestOptions,
    ): Promise<core.WithRawResponse<PartiteAi.Request>> {
        const _queryParams: Record<string, unknown> = {
            wait: request.wait,
        };
        const _body = await core.newFormData();
        _body.append(
            "params",
            toJson(
                CreateRequestParams.jsonOrThrow(request.params, {
                    unrecognizedObjectKeys: "passthrough",
                    allowUnrecognizedUnionMembers: true,
                    allowUnrecognizedEnumValues: true,
                    omitUndefined: true,
                    breadcrumbsPrefix: ["request", "params"],
                }),
            ),
        );
        if (request.attachments != null) {
            for (const _file of request.attachments) {
                await _body.appendFile("attachments", _file);
            }
        }

        const _maybeEncodedRequest = await _body.getRequest();
        const _authRequest: core.AuthRequest = await this._options.authProvider.getAuthRequest();
        const _headers: core.Fetcher.Args["headers"] = mergeHeaders(
            _authRequest.headers,
            this._options?.headers,
            mergeOnlyDefinedHeaders({ ..._maybeEncodedRequest.headers }),
            requestOptions?.headers,
        );
        const _response = await core.fetcher({
            url: core.url.join(
                (await core.Supplier.get(this._options.baseUrl)) ??
                    (await core.Supplier.get(this._options.environment)) ??
                    environments.PartiteAiEnvironment.Default,
                `conversations/${core.url.encodePathParam(request.conversationId)}/requests`,
            ),
            method: "POST",
            headers: _headers,
            queryString: core.url
                .queryBuilder()
                .addMany(_queryParams)
                .mergeAdditional(requestOptions?.queryParams)
                .build(),
            requestType: "file",
            duplex: _maybeEncodedRequest.duplex,
            body: _maybeEncodedRequest.body,
            timeoutMs: (requestOptions?.timeoutInSeconds ?? this._options?.timeoutInSeconds ?? 60) * 1000,
            maxRetries: requestOptions?.maxRetries ?? this._options?.maxRetries,
            abortSignal: requestOptions?.abortSignal,
            fetchFn: this._options?.fetch,
            logging: this._options.logging,
        });
        if (_response.ok) {
            return {
                data: serializers.Request.parseOrThrow(_response.body, {
                    unrecognizedObjectKeys: "passthrough",
                    allowUnrecognizedUnionMembers: true,
                    allowUnrecognizedEnumValues: true,
                    skipValidation: true,
                    breadcrumbsPrefix: ["response"],
                }),
                rawResponse: _response.rawResponse,
            };
        }

        if (_response.error.reason === "status-code") {
            switch (_response.error.statusCode) {
                case 400:
                    throw new PartiteAi.BadRequestError(
                        serializers.Problem.parseOrThrow(_response.error.body, {
                            unrecognizedObjectKeys: "passthrough",
                            allowUnrecognizedUnionMembers: true,
                            allowUnrecognizedEnumValues: true,
                            skipValidation: true,
                            breadcrumbsPrefix: ["response"],
                        }),
                        _response.rawResponse,
                    );
                case 403:
                    throw new PartiteAi.ForbiddenError(
                        serializers.BoundaryProblem.parseOrThrow(_response.error.body, {
                            unrecognizedObjectKeys: "passthrough",
                            allowUnrecognizedUnionMembers: true,
                            allowUnrecognizedEnumValues: true,
                            skipValidation: true,
                            breadcrumbsPrefix: ["response"],
                        }),
                        _response.rawResponse,
                    );
                case 404:
                    throw new PartiteAi.NotFoundError(
                        serializers.Problem.parseOrThrow(_response.error.body, {
                            unrecognizedObjectKeys: "passthrough",
                            allowUnrecognizedUnionMembers: true,
                            allowUnrecognizedEnumValues: true,
                            skipValidation: true,
                            breadcrumbsPrefix: ["response"],
                        }),
                        _response.rawResponse,
                    );
                case 406:
                    throw new PartiteAi.NotAcceptableError(
                        serializers.Problem.parseOrThrow(_response.error.body, {
                            unrecognizedObjectKeys: "passthrough",
                            allowUnrecognizedUnionMembers: true,
                            allowUnrecognizedEnumValues: true,
                            skipValidation: true,
                            breadcrumbsPrefix: ["response"],
                        }),
                        _response.rawResponse,
                    );
                case 413:
                    throw new PartiteAi.ContentTooLargeError(
                        serializers.Problem.parseOrThrow(_response.error.body, {
                            unrecognizedObjectKeys: "passthrough",
                            allowUnrecognizedUnionMembers: true,
                            allowUnrecognizedEnumValues: true,
                            skipValidation: true,
                            breadcrumbsPrefix: ["response"],
                        }),
                        _response.rawResponse,
                    );
                case 415:
                    throw new PartiteAi.UnsupportedMediaTypeError(
                        serializers.Problem.parseOrThrow(_response.error.body, {
                            unrecognizedObjectKeys: "passthrough",
                            allowUnrecognizedUnionMembers: true,
                            allowUnrecognizedEnumValues: true,
                            skipValidation: true,
                            breadcrumbsPrefix: ["response"],
                        }),
                        _response.rawResponse,
                    );
                default:
                    throw new errors.PartiteAiError({
                        statusCode: _response.error.statusCode,
                        body: _response.error.body,
                        rawResponse: _response.rawResponse,
                    });
            }
        }

        return handleNonStatusCodeError(
            _response.error,
            _response.rawResponse,
            "POST",
            "/conversations/{conversation_id}/requests",
        );
    }

    /**
     * The request's state. With `?wait=N`, the answer waits until the request leaves `running`, for up to N seconds; a request still running then is reported as `running`.
     *
     * @param {PartiteAi.GetRequestRequest} request
     * @param {ConversationsClient.RequestOptions} requestOptions - Request-specific configuration.
     *
     * @throws {@link PartiteAi.NotFoundError}
     * @throws {@link PartiteAi.NotAcceptableError}
     * @throws {@link errors.PartiteAiError}
     * @throws {@link errors.PartiteAiTimeoutError}
     *
     * @example
     *     await client.conversations.getRequest({
     *         conversationId: "extid=thread-42",
     *         requestId: "request_id"
     *     })
     */
    public getRequest(
        request: PartiteAi.GetRequestRequest,
        requestOptions?: ConversationsClient.RequestOptions,
    ): core.HttpResponsePromise<PartiteAi.Request> {
        return core.HttpResponsePromise.fromPromise(this.__getRequest(request, requestOptions));
    }

    private async __getRequest(
        request: PartiteAi.GetRequestRequest,
        requestOptions?: ConversationsClient.RequestOptions,
    ): Promise<core.WithRawResponse<PartiteAi.Request>> {
        const { conversationId, requestId, wait } = request;
        const _queryParams: Record<string, unknown> = {
            wait,
        };
        const _authRequest: core.AuthRequest = await this._options.authProvider.getAuthRequest();
        const _headers: core.Fetcher.Args["headers"] = mergeHeaders(
            _authRequest.headers,
            this._options?.headers,
            requestOptions?.headers,
        );
        const _response = await core.fetcher({
            url: core.url.join(
                (await core.Supplier.get(this._options.baseUrl)) ??
                    (await core.Supplier.get(this._options.environment)) ??
                    environments.PartiteAiEnvironment.Default,
                `conversations/${core.url.encodePathParam(conversationId)}/requests/${core.url.encodePathParam(requestId)}`,
            ),
            method: "GET",
            headers: _headers,
            queryString: core.url
                .queryBuilder()
                .addMany(_queryParams)
                .mergeAdditional(requestOptions?.queryParams)
                .build(),
            timeoutMs: (requestOptions?.timeoutInSeconds ?? this._options?.timeoutInSeconds ?? 60) * 1000,
            maxRetries: requestOptions?.maxRetries ?? this._options?.maxRetries,
            abortSignal: requestOptions?.abortSignal,
            fetchFn: this._options?.fetch,
            logging: this._options.logging,
        });
        if (_response.ok) {
            return {
                data: serializers.Request.parseOrThrow(_response.body, {
                    unrecognizedObjectKeys: "passthrough",
                    allowUnrecognizedUnionMembers: true,
                    allowUnrecognizedEnumValues: true,
                    skipValidation: true,
                    breadcrumbsPrefix: ["response"],
                }),
                rawResponse: _response.rawResponse,
            };
        }

        if (_response.error.reason === "status-code") {
            switch (_response.error.statusCode) {
                case 404:
                    throw new PartiteAi.NotFoundError(
                        serializers.Problem.parseOrThrow(_response.error.body, {
                            unrecognizedObjectKeys: "passthrough",
                            allowUnrecognizedUnionMembers: true,
                            allowUnrecognizedEnumValues: true,
                            skipValidation: true,
                            breadcrumbsPrefix: ["response"],
                        }),
                        _response.rawResponse,
                    );
                case 406:
                    throw new PartiteAi.NotAcceptableError(
                        serializers.Problem.parseOrThrow(_response.error.body, {
                            unrecognizedObjectKeys: "passthrough",
                            allowUnrecognizedUnionMembers: true,
                            allowUnrecognizedEnumValues: true,
                            skipValidation: true,
                            breadcrumbsPrefix: ["response"],
                        }),
                        _response.rawResponse,
                    );
                default:
                    throw new errors.PartiteAiError({
                        statusCode: _response.error.statusCode,
                        body: _response.error.body,
                        rawResponse: _response.rawResponse,
                    });
            }
        }

        return handleNonStatusCodeError(
            _response.error,
            _response.rawResponse,
            "GET",
            "/conversations/{conversation_id}/requests/{request_id}",
        );
    }

    /**
     * The request's events: a `started` event, then every stored event from the first, or from after `Last-Event-ID`, live until the request ends. A stream does not end while the request waits on a task. In SSE, each event's `event:` line is its `type` (`request_error` for an `error`) and its `data:` is the event; in JSON Lines, each line is the event. The `started` event has no ID, so it never changes where a resumed stream starts.
     */
    public streamRequestEvents(
        request: PartiteAi.StreamRequestEventsRequest,
        requestOptions?: ConversationsClient.RequestOptions,
    ): core.HttpResponsePromise<core.Stream<PartiteAi.RequestStreamEvent>> {
        return core.HttpResponsePromise.fromPromise(this.__streamRequestEvents(request, requestOptions));
    }

    private async __streamRequestEvents(
        request: PartiteAi.StreamRequestEventsRequest,
        requestOptions?: ConversationsClient.RequestOptions,
    ): Promise<core.WithRawResponse<core.Stream<PartiteAi.RequestStreamEvent>>> {
        const { conversationId, requestId, lastEventId } = request;
        const _authRequest: core.AuthRequest = await this._options.authProvider.getAuthRequest();
        const _headers: core.Fetcher.Args["headers"] = mergeHeaders(
            _authRequest.headers,
            this._options?.headers,
            mergeOnlyDefinedHeaders({ "Last-Event-ID": lastEventId }),
            requestOptions?.headers,
        );
        const _response = await core.fetcher<ReadableStream>({
            url: core.url.join(
                (await core.Supplier.get(this._options.baseUrl)) ??
                    (await core.Supplier.get(this._options.environment)) ??
                    environments.PartiteAiEnvironment.Default,
                `conversations/${core.url.encodePathParam(conversationId)}/requests/${core.url.encodePathParam(requestId)}/events`,
            ),
            method: "GET",
            headers: _headers,
            queryString: core.url.queryBuilder().mergeAdditional(requestOptions?.queryParams).build(),
            responseType: "sse",
            timeoutMs: (requestOptions?.timeoutInSeconds ?? this._options?.timeoutInSeconds ?? 60) * 1000,
            maxRetries: requestOptions?.maxRetries ?? this._options?.maxRetries,
            abortSignal: requestOptions?.abortSignal,
            fetchFn: this._options?.fetch,
            logging: this._options.logging,
        });
        if (_response.ok) {
            return {
                data: new core.Stream({
                    stream: _response.body,
                    parse: async (data) => {
                        return serializers.RequestStreamEvent.parseOrThrow(data, {
                            unrecognizedObjectKeys: "passthrough",
                            allowUnrecognizedUnionMembers: true,
                            allowUnrecognizedEnumValues: true,
                            skipValidation: true,
                            breadcrumbsPrefix: ["response"],
                        });
                    },
                    signal: requestOptions?.abortSignal,
                    eventShape: {
                        type: "sse",
                    },
                }),
                rawResponse: _response.rawResponse,
            };
        }

        if (_response.error.reason === "status-code") {
            switch (_response.error.statusCode) {
                case 400:
                    throw new PartiteAi.BadRequestError(
                        serializers.Problem.parseOrThrow(_response.error.body, {
                            unrecognizedObjectKeys: "passthrough",
                            allowUnrecognizedUnionMembers: true,
                            allowUnrecognizedEnumValues: true,
                            skipValidation: true,
                            breadcrumbsPrefix: ["response"],
                        }),
                        _response.rawResponse,
                    );
                case 404:
                    throw new PartiteAi.NotFoundError(
                        serializers.Problem.parseOrThrow(_response.error.body, {
                            unrecognizedObjectKeys: "passthrough",
                            allowUnrecognizedUnionMembers: true,
                            allowUnrecognizedEnumValues: true,
                            skipValidation: true,
                            breadcrumbsPrefix: ["response"],
                        }),
                        _response.rawResponse,
                    );
                case 406:
                    throw new PartiteAi.NotAcceptableError(
                        serializers.Problem.parseOrThrow(_response.error.body, {
                            unrecognizedObjectKeys: "passthrough",
                            allowUnrecognizedUnionMembers: true,
                            allowUnrecognizedEnumValues: true,
                            skipValidation: true,
                            breadcrumbsPrefix: ["response"],
                        }),
                        _response.rawResponse,
                    );
                default:
                    throw new errors.PartiteAiError({
                        statusCode: _response.error.statusCode,
                        body: _response.error.body,
                        rawResponse: _response.rawResponse,
                    });
            }
        }

        return handleNonStatusCodeError(
            _response.error,
            _response.rawResponse,
            "GET",
            "/conversations/{conversation_id}/requests/{request_id}/events",
        );
    }

    /**
     * Cancels the request at once: it is `cancelled` in the answer. Work already in flight is dropped at the mesh's next checkpoint, though a tool call already sent may still have its effect. Cancelling a request that has ended answers with its final state.
     *
     * @param {PartiteAi.CancelRequestRequest} request
     * @param {ConversationsClient.RequestOptions} requestOptions - Request-specific configuration.
     *
     * @throws {@link PartiteAi.NotFoundError}
     * @throws {@link errors.PartiteAiError}
     * @throws {@link errors.PartiteAiTimeoutError}
     *
     * @example
     *     await client.conversations.cancelRequest({
     *         conversationId: "extid=thread-42",
     *         requestId: "request_id"
     *     })
     */
    public cancelRequest(
        request: PartiteAi.CancelRequestRequest,
        requestOptions?: ConversationsClient.RequestOptions,
    ): core.HttpResponsePromise<PartiteAi.Request> {
        return core.HttpResponsePromise.fromPromise(this.__cancelRequest(request, requestOptions));
    }

    private async __cancelRequest(
        request: PartiteAi.CancelRequestRequest,
        requestOptions?: ConversationsClient.RequestOptions,
    ): Promise<core.WithRawResponse<PartiteAi.Request>> {
        const { conversationId, requestId } = request;
        const _authRequest: core.AuthRequest = await this._options.authProvider.getAuthRequest();
        const _headers: core.Fetcher.Args["headers"] = mergeHeaders(
            _authRequest.headers,
            this._options?.headers,
            requestOptions?.headers,
        );
        const _response = await core.fetcher({
            url: core.url.join(
                (await core.Supplier.get(this._options.baseUrl)) ??
                    (await core.Supplier.get(this._options.environment)) ??
                    environments.PartiteAiEnvironment.Default,
                `conversations/${core.url.encodePathParam(conversationId)}/requests/${core.url.encodePathParam(requestId)}/cancel`,
            ),
            method: "POST",
            headers: _headers,
            queryString: core.url.queryBuilder().mergeAdditional(requestOptions?.queryParams).build(),
            timeoutMs: (requestOptions?.timeoutInSeconds ?? this._options?.timeoutInSeconds ?? 60) * 1000,
            maxRetries: requestOptions?.maxRetries ?? this._options?.maxRetries,
            abortSignal: requestOptions?.abortSignal,
            fetchFn: this._options?.fetch,
            logging: this._options.logging,
        });
        if (_response.ok) {
            return {
                data: serializers.Request.parseOrThrow(_response.body, {
                    unrecognizedObjectKeys: "passthrough",
                    allowUnrecognizedUnionMembers: true,
                    allowUnrecognizedEnumValues: true,
                    skipValidation: true,
                    breadcrumbsPrefix: ["response"],
                }),
                rawResponse: _response.rawResponse,
            };
        }

        if (_response.error.reason === "status-code") {
            switch (_response.error.statusCode) {
                case 404:
                    throw new PartiteAi.NotFoundError(
                        serializers.Problem.parseOrThrow(_response.error.body, {
                            unrecognizedObjectKeys: "passthrough",
                            allowUnrecognizedUnionMembers: true,
                            allowUnrecognizedEnumValues: true,
                            skipValidation: true,
                            breadcrumbsPrefix: ["response"],
                        }),
                        _response.rawResponse,
                    );
                default:
                    throw new errors.PartiteAiError({
                        statusCode: _response.error.statusCode,
                        body: _response.error.body,
                        rawResponse: _response.rawResponse,
                    });
            }
        }

        return handleNonStatusCodeError(
            _response.error,
            _response.rawResponse,
            "POST",
            "/conversations/{conversation_id}/requests/{request_id}/cancel",
        );
    }

    /**
     * Answers an open task of the request. The body is the task's response and must match the task's `response_schema`; a response that does not is a 400 and leaves the task open. A `tool_call_approval` is answered with `{"approved": true}` to let the call go ahead, or with `approved` false to decline it, optionally with a `comment` for the agent.
     *
     * @param {PartiteAi.CompleteTaskRequest} request
     * @param {ConversationsClient.RequestOptions} requestOptions - Request-specific configuration.
     *
     * @throws {@link PartiteAi.BadRequestError}
     * @throws {@link PartiteAi.NotFoundError}
     * @throws {@link PartiteAi.ConflictError}
     * @throws {@link PartiteAi.ContentTooLargeError}
     * @throws {@link errors.PartiteAiError}
     * @throws {@link errors.PartiteAiTimeoutError}
     *
     * @example
     *     await client.conversations.completeTask({
     *         conversationId: "extid=thread-42",
     *         requestId: "request_id",
     *         taskId: "task_id",
     *         body: {
     *             "key": "value"
     *         }
     *     })
     */
    public completeTask(
        request: PartiteAi.CompleteTaskRequest,
        requestOptions?: ConversationsClient.RequestOptions,
    ): core.HttpResponsePromise<PartiteAi.Request> {
        return core.HttpResponsePromise.fromPromise(this.__completeTask(request, requestOptions));
    }

    private async __completeTask(
        request: PartiteAi.CompleteTaskRequest,
        requestOptions?: ConversationsClient.RequestOptions,
    ): Promise<core.WithRawResponse<PartiteAi.Request>> {
        const { conversationId, requestId, taskId, body: _body } = request;
        const _authRequest: core.AuthRequest = await this._options.authProvider.getAuthRequest();
        const _headers: core.Fetcher.Args["headers"] = mergeHeaders(
            _authRequest.headers,
            this._options?.headers,
            requestOptions?.headers,
        );
        const _response = await core.fetcher({
            url: core.url.join(
                (await core.Supplier.get(this._options.baseUrl)) ??
                    (await core.Supplier.get(this._options.environment)) ??
                    environments.PartiteAiEnvironment.Default,
                `conversations/${core.url.encodePathParam(conversationId)}/requests/${core.url.encodePathParam(requestId)}/tasks/${core.url.encodePathParam(taskId)}/complete`,
            ),
            method: "POST",
            headers: _headers,
            contentType: "application/json",
            queryString: core.url.queryBuilder().mergeAdditional(requestOptions?.queryParams).build(),
            requestType: "json",
            body: mergeAdditionalBodyParameters(
                serializers.conversations.completeTask.Request.jsonOrThrow(_body, {
                    unrecognizedObjectKeys: "strip",
                    omitUndefined: true,
                }),
                requestOptions?.additionalBodyParameters,
            ),
            timeoutMs: (requestOptions?.timeoutInSeconds ?? this._options?.timeoutInSeconds ?? 60) * 1000,
            maxRetries: requestOptions?.maxRetries ?? this._options?.maxRetries,
            abortSignal: requestOptions?.abortSignal,
            fetchFn: this._options?.fetch,
            logging: this._options.logging,
        });
        if (_response.ok) {
            return {
                data: serializers.Request.parseOrThrow(_response.body, {
                    unrecognizedObjectKeys: "passthrough",
                    allowUnrecognizedUnionMembers: true,
                    allowUnrecognizedEnumValues: true,
                    skipValidation: true,
                    breadcrumbsPrefix: ["response"],
                }),
                rawResponse: _response.rawResponse,
            };
        }

        if (_response.error.reason === "status-code") {
            switch (_response.error.statusCode) {
                case 400:
                    throw new PartiteAi.BadRequestError(
                        serializers.Problem.parseOrThrow(_response.error.body, {
                            unrecognizedObjectKeys: "passthrough",
                            allowUnrecognizedUnionMembers: true,
                            allowUnrecognizedEnumValues: true,
                            skipValidation: true,
                            breadcrumbsPrefix: ["response"],
                        }),
                        _response.rawResponse,
                    );
                case 404:
                    throw new PartiteAi.NotFoundError(
                        serializers.Problem.parseOrThrow(_response.error.body, {
                            unrecognizedObjectKeys: "passthrough",
                            allowUnrecognizedUnionMembers: true,
                            allowUnrecognizedEnumValues: true,
                            skipValidation: true,
                            breadcrumbsPrefix: ["response"],
                        }),
                        _response.rawResponse,
                    );
                case 409:
                    throw new PartiteAi.ConflictError(
                        serializers.Problem.parseOrThrow(_response.error.body, {
                            unrecognizedObjectKeys: "passthrough",
                            allowUnrecognizedUnionMembers: true,
                            allowUnrecognizedEnumValues: true,
                            skipValidation: true,
                            breadcrumbsPrefix: ["response"],
                        }),
                        _response.rawResponse,
                    );
                case 413:
                    throw new PartiteAi.ContentTooLargeError(
                        serializers.Problem.parseOrThrow(_response.error.body, {
                            unrecognizedObjectKeys: "passthrough",
                            allowUnrecognizedUnionMembers: true,
                            allowUnrecognizedEnumValues: true,
                            skipValidation: true,
                            breadcrumbsPrefix: ["response"],
                        }),
                        _response.rawResponse,
                    );
                default:
                    throw new errors.PartiteAiError({
                        statusCode: _response.error.statusCode,
                        body: _response.error.body,
                        rawResponse: _response.rawResponse,
                    });
            }
        }

        return handleNonStatusCodeError(
            _response.error,
            _response.rawResponse,
            "POST",
            "/conversations/{conversation_id}/requests/{request_id}/tasks/{task_id}/complete",
        );
    }

    /**
     * Declines an open task, and the request goes on. For a `client_task`, the tool call that started it returns an error to the agent. For a `tool_call_approval`, the call is declined, as if it was answered with `approved` false.
     *
     * @param {PartiteAi.CancelTaskRequest} request
     * @param {ConversationsClient.RequestOptions} requestOptions - Request-specific configuration.
     *
     * @throws {@link PartiteAi.NotFoundError}
     * @throws {@link PartiteAi.ConflictError}
     * @throws {@link errors.PartiteAiError}
     * @throws {@link errors.PartiteAiTimeoutError}
     *
     * @example
     *     await client.conversations.cancelTask({
     *         conversationId: "extid=thread-42",
     *         requestId: "request_id",
     *         taskId: "task_id"
     *     })
     */
    public cancelTask(
        request: PartiteAi.CancelTaskRequest,
        requestOptions?: ConversationsClient.RequestOptions,
    ): core.HttpResponsePromise<PartiteAi.Request> {
        return core.HttpResponsePromise.fromPromise(this.__cancelTask(request, requestOptions));
    }

    private async __cancelTask(
        request: PartiteAi.CancelTaskRequest,
        requestOptions?: ConversationsClient.RequestOptions,
    ): Promise<core.WithRawResponse<PartiteAi.Request>> {
        const { conversationId, requestId, taskId } = request;
        const _authRequest: core.AuthRequest = await this._options.authProvider.getAuthRequest();
        const _headers: core.Fetcher.Args["headers"] = mergeHeaders(
            _authRequest.headers,
            this._options?.headers,
            requestOptions?.headers,
        );
        const _response = await core.fetcher({
            url: core.url.join(
                (await core.Supplier.get(this._options.baseUrl)) ??
                    (await core.Supplier.get(this._options.environment)) ??
                    environments.PartiteAiEnvironment.Default,
                `conversations/${core.url.encodePathParam(conversationId)}/requests/${core.url.encodePathParam(requestId)}/tasks/${core.url.encodePathParam(taskId)}/cancel`,
            ),
            method: "POST",
            headers: _headers,
            queryString: core.url.queryBuilder().mergeAdditional(requestOptions?.queryParams).build(),
            timeoutMs: (requestOptions?.timeoutInSeconds ?? this._options?.timeoutInSeconds ?? 60) * 1000,
            maxRetries: requestOptions?.maxRetries ?? this._options?.maxRetries,
            abortSignal: requestOptions?.abortSignal,
            fetchFn: this._options?.fetch,
            logging: this._options.logging,
        });
        if (_response.ok) {
            return {
                data: serializers.Request.parseOrThrow(_response.body, {
                    unrecognizedObjectKeys: "passthrough",
                    allowUnrecognizedUnionMembers: true,
                    allowUnrecognizedEnumValues: true,
                    skipValidation: true,
                    breadcrumbsPrefix: ["response"],
                }),
                rawResponse: _response.rawResponse,
            };
        }

        if (_response.error.reason === "status-code") {
            switch (_response.error.statusCode) {
                case 404:
                    throw new PartiteAi.NotFoundError(
                        serializers.Problem.parseOrThrow(_response.error.body, {
                            unrecognizedObjectKeys: "passthrough",
                            allowUnrecognizedUnionMembers: true,
                            allowUnrecognizedEnumValues: true,
                            skipValidation: true,
                            breadcrumbsPrefix: ["response"],
                        }),
                        _response.rawResponse,
                    );
                case 409:
                    throw new PartiteAi.ConflictError(
                        serializers.Problem.parseOrThrow(_response.error.body, {
                            unrecognizedObjectKeys: "passthrough",
                            allowUnrecognizedUnionMembers: true,
                            allowUnrecognizedEnumValues: true,
                            skipValidation: true,
                            breadcrumbsPrefix: ["response"],
                        }),
                        _response.rawResponse,
                    );
                default:
                    throw new errors.PartiteAiError({
                        statusCode: _response.error.statusCode,
                        body: _response.error.body,
                        rawResponse: _response.rawResponse,
                    });
            }
        }

        return handleNonStatusCodeError(
            _response.error,
            _response.rawResponse,
            "POST",
            "/conversations/{conversation_id}/requests/{request_id}/tasks/{task_id}/cancel",
        );
    }

    /**
     * Everything the conversation holds, in the order it entered, including what MCP servers and other activity added.
     *
     * @param {PartiteAi.ListResourcesRequest} request
     * @param {ConversationsClient.RequestOptions} requestOptions - Request-specific configuration.
     *
     * @throws {@link PartiteAi.NotFoundError}
     * @throws {@link errors.PartiteAiError}
     * @throws {@link errors.PartiteAiTimeoutError}
     *
     * @example
     *     await client.conversations.listResources({
     *         conversationId: "extid=thread-42"
     *     })
     */
    public listResources(
        request: PartiteAi.ListResourcesRequest,
        requestOptions?: ConversationsClient.RequestOptions,
    ): core.HttpResponsePromise<PartiteAi.ResourceList> {
        return core.HttpResponsePromise.fromPromise(this.__listResources(request, requestOptions));
    }

    private async __listResources(
        request: PartiteAi.ListResourcesRequest,
        requestOptions?: ConversationsClient.RequestOptions,
    ): Promise<core.WithRawResponse<PartiteAi.ResourceList>> {
        const { conversationId } = request;
        const _authRequest: core.AuthRequest = await this._options.authProvider.getAuthRequest();
        const _headers: core.Fetcher.Args["headers"] = mergeHeaders(
            _authRequest.headers,
            this._options?.headers,
            requestOptions?.headers,
        );
        const _response = await core.fetcher({
            url: core.url.join(
                (await core.Supplier.get(this._options.baseUrl)) ??
                    (await core.Supplier.get(this._options.environment)) ??
                    environments.PartiteAiEnvironment.Default,
                `conversations/${core.url.encodePathParam(conversationId)}/resources`,
            ),
            method: "GET",
            headers: _headers,
            queryString: core.url.queryBuilder().mergeAdditional(requestOptions?.queryParams).build(),
            timeoutMs: (requestOptions?.timeoutInSeconds ?? this._options?.timeoutInSeconds ?? 60) * 1000,
            maxRetries: requestOptions?.maxRetries ?? this._options?.maxRetries,
            abortSignal: requestOptions?.abortSignal,
            fetchFn: this._options?.fetch,
            logging: this._options.logging,
        });
        if (_response.ok) {
            return {
                data: serializers.ResourceList.parseOrThrow(_response.body, {
                    unrecognizedObjectKeys: "passthrough",
                    allowUnrecognizedUnionMembers: true,
                    allowUnrecognizedEnumValues: true,
                    skipValidation: true,
                    breadcrumbsPrefix: ["response"],
                }),
                rawResponse: _response.rawResponse,
            };
        }

        if (_response.error.reason === "status-code") {
            switch (_response.error.statusCode) {
                case 404:
                    throw new PartiteAi.NotFoundError(
                        serializers.Problem.parseOrThrow(_response.error.body, {
                            unrecognizedObjectKeys: "passthrough",
                            allowUnrecognizedUnionMembers: true,
                            allowUnrecognizedEnumValues: true,
                            skipValidation: true,
                            breadcrumbsPrefix: ["response"],
                        }),
                        _response.rawResponse,
                    );
                default:
                    throw new errors.PartiteAiError({
                        statusCode: _response.error.statusCode,
                        body: _response.error.body,
                        rawResponse: _response.rawResponse,
                    });
            }
        }

        return handleNonStatusCodeError(
            _response.error,
            _response.rawResponse,
            "GET",
            "/conversations/{conversation_id}/resources",
        );
    }

    /**
     * Each file part becomes a resource of the conversation, which later inputs can refer to by its `reference`.
     *
     * @param {PartiteAi.AddResourcesRequest} request
     * @param {ConversationsClient.RequestOptions} requestOptions - Request-specific configuration.
     *
     * @throws {@link PartiteAi.BadRequestError}
     * @throws {@link PartiteAi.NotFoundError}
     * @throws {@link PartiteAi.ContentTooLargeError}
     * @throws {@link errors.PartiteAiError}
     * @throws {@link errors.PartiteAiTimeoutError}
     *
     * @example
     *     import { createReadStream } from "fs";
     *     await client.conversations.addResources({
     *         conversationId: "extid=thread-42"
     *     })
     */
    public addResources(
        request: PartiteAi.AddResourcesRequest,
        requestOptions?: ConversationsClient.RequestOptions,
    ): core.HttpResponsePromise<PartiteAi.ResourceList> {
        return core.HttpResponsePromise.fromPromise(this.__addResources(request, requestOptions));
    }

    private async __addResources(
        request: PartiteAi.AddResourcesRequest,
        requestOptions?: ConversationsClient.RequestOptions,
    ): Promise<core.WithRawResponse<PartiteAi.ResourceList>> {
        const _body = await core.newFormData();
        if (request.files != null) {
            for (const _file of request.files) {
                await _body.appendFile("files", _file);
            }
        }

        const _maybeEncodedRequest = await _body.getRequest();
        const _authRequest: core.AuthRequest = await this._options.authProvider.getAuthRequest();
        const _headers: core.Fetcher.Args["headers"] = mergeHeaders(
            _authRequest.headers,
            this._options?.headers,
            mergeOnlyDefinedHeaders({ ..._maybeEncodedRequest.headers }),
            requestOptions?.headers,
        );
        const _response = await core.fetcher({
            url: core.url.join(
                (await core.Supplier.get(this._options.baseUrl)) ??
                    (await core.Supplier.get(this._options.environment)) ??
                    environments.PartiteAiEnvironment.Default,
                `conversations/${core.url.encodePathParam(request.conversationId)}/resources`,
            ),
            method: "POST",
            headers: _headers,
            queryString: core.url.queryBuilder().mergeAdditional(requestOptions?.queryParams).build(),
            requestType: "file",
            duplex: _maybeEncodedRequest.duplex,
            body: _maybeEncodedRequest.body,
            timeoutMs: (requestOptions?.timeoutInSeconds ?? this._options?.timeoutInSeconds ?? 60) * 1000,
            maxRetries: 0,
            abortSignal: requestOptions?.abortSignal,
            fetchFn: this._options?.fetch,
            logging: this._options.logging,
        });
        if (_response.ok) {
            return {
                data: serializers.ResourceList.parseOrThrow(_response.body, {
                    unrecognizedObjectKeys: "passthrough",
                    allowUnrecognizedUnionMembers: true,
                    allowUnrecognizedEnumValues: true,
                    skipValidation: true,
                    breadcrumbsPrefix: ["response"],
                }),
                rawResponse: _response.rawResponse,
            };
        }

        if (_response.error.reason === "status-code") {
            switch (_response.error.statusCode) {
                case 400:
                    throw new PartiteAi.BadRequestError(
                        serializers.Problem.parseOrThrow(_response.error.body, {
                            unrecognizedObjectKeys: "passthrough",
                            allowUnrecognizedUnionMembers: true,
                            allowUnrecognizedEnumValues: true,
                            skipValidation: true,
                            breadcrumbsPrefix: ["response"],
                        }),
                        _response.rawResponse,
                    );
                case 404:
                    throw new PartiteAi.NotFoundError(
                        serializers.Problem.parseOrThrow(_response.error.body, {
                            unrecognizedObjectKeys: "passthrough",
                            allowUnrecognizedUnionMembers: true,
                            allowUnrecognizedEnumValues: true,
                            skipValidation: true,
                            breadcrumbsPrefix: ["response"],
                        }),
                        _response.rawResponse,
                    );
                case 413:
                    throw new PartiteAi.ContentTooLargeError(
                        serializers.Problem.parseOrThrow(_response.error.body, {
                            unrecognizedObjectKeys: "passthrough",
                            allowUnrecognizedUnionMembers: true,
                            allowUnrecognizedEnumValues: true,
                            skipValidation: true,
                            breadcrumbsPrefix: ["response"],
                        }),
                        _response.rawResponse,
                    );
                default:
                    throw new errors.PartiteAiError({
                        statusCode: _response.error.statusCode,
                        body: _response.error.body,
                        rawResponse: _response.rawResponse,
                    });
            }
        }

        return handleNonStatusCodeError(
            _response.error,
            _response.rawResponse,
            "POST",
            "/conversations/{conversation_id}/resources",
        );
    }

    /**
     * Returns the content of a resource whose content mesh holds: a file a client attached, an image or audio a tool returned, a document a server sent with its content, or what a read returned. Resources only for the user are included. A link is refused, since only its server has the content, and the API never asks a server for it. The content is always sent as a download, never to be shown in a browser.
     *
     * @throws {@link PartiteAi.NotFoundError}
     * @throws {@link PartiteAi.ConflictError}
     * @throws {@link errors.PartiteAiError}
     * @throws {@link errors.PartiteAiTimeoutError}
     */
    public getResourceContent(
        request: PartiteAi.GetResourceContentRequest,
        requestOptions?: ConversationsClient.RequestOptions,
    ): core.HttpResponsePromise<core.BinaryResponse> {
        return core.HttpResponsePromise.fromPromise(this.__getResourceContent(request, requestOptions));
    }

    private async __getResourceContent(
        request: PartiteAi.GetResourceContentRequest,
        requestOptions?: ConversationsClient.RequestOptions,
    ): Promise<core.WithRawResponse<core.BinaryResponse>> {
        const { conversationId, handle } = request;
        const _authRequest: core.AuthRequest = await this._options.authProvider.getAuthRequest();
        const _headers: core.Fetcher.Args["headers"] = mergeHeaders(
            _authRequest.headers,
            this._options?.headers,
            requestOptions?.headers,
        );
        const _response = await core.fetcher<core.BinaryResponse>({
            url: core.url.join(
                (await core.Supplier.get(this._options.baseUrl)) ??
                    (await core.Supplier.get(this._options.environment)) ??
                    environments.PartiteAiEnvironment.Default,
                `conversations/${core.url.encodePathParam(conversationId)}/resources/${core.url.encodePathParam(handle)}/content`,
            ),
            method: "GET",
            headers: _headers,
            queryString: core.url.queryBuilder().mergeAdditional(requestOptions?.queryParams).build(),
            responseType: "binary-response",
            timeoutMs: (requestOptions?.timeoutInSeconds ?? this._options?.timeoutInSeconds ?? 60) * 1000,
            maxRetries: requestOptions?.maxRetries ?? this._options?.maxRetries,
            abortSignal: requestOptions?.abortSignal,
            fetchFn: this._options?.fetch,
            logging: this._options.logging,
        });
        if (_response.ok) {
            return { data: _response.body, rawResponse: _response.rawResponse };
        }

        if (_response.error.reason === "status-code") {
            switch (_response.error.statusCode) {
                case 404:
                    throw new PartiteAi.NotFoundError(
                        serializers.Problem.parseOrThrow(_response.error.body, {
                            unrecognizedObjectKeys: "passthrough",
                            allowUnrecognizedUnionMembers: true,
                            allowUnrecognizedEnumValues: true,
                            skipValidation: true,
                            breadcrumbsPrefix: ["response"],
                        }),
                        _response.rawResponse,
                    );
                case 409:
                    throw new PartiteAi.ConflictError(
                        serializers.Problem.parseOrThrow(_response.error.body, {
                            unrecognizedObjectKeys: "passthrough",
                            allowUnrecognizedUnionMembers: true,
                            allowUnrecognizedEnumValues: true,
                            skipValidation: true,
                            breadcrumbsPrefix: ["response"],
                        }),
                        _response.rawResponse,
                    );
                default:
                    throw new errors.PartiteAiError({
                        statusCode: _response.error.statusCode,
                        body: _response.error.body,
                        rawResponse: _response.rawResponse,
                    });
            }
        }

        return handleNonStatusCodeError(
            _response.error,
            _response.rawResponse,
            "GET",
            "/conversations/{conversation_id}/resources/{handle}/content",
        );
    }
}
