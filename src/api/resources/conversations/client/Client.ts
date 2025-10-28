/**
 * This file was auto-generated from our API Definition.
 */

import type { BaseClientOptions, BaseRequestOptions } from "../../../../BaseClient.js";
import { mergeHeaders, mergeOnlyDefinedHeaders } from "../../../../core/headers.js";
import * as core from "../../../../core/index.js";
import { toJson } from "../../../../core/json.js";
import * as environments from "../../../../environments.js";
import * as errors from "../../../../errors/index.js";
import * as serializers from "../../../../serialization/index.js";
import * as PartiteAi from "../../../index.js";

export declare namespace Conversations {
    export interface Options extends BaseClientOptions {}

    export interface RequestOptions extends BaseRequestOptions {}
}

/**
 * Operations to manipulate conversations with a mesh.
 */
export class Conversations {
    protected readonly _options: Conversations.Options;

    constructor(_options: Conversations.Options = {}) {
        this._options = _options;
    }

    /**
     * Creates a new conversation, without specifying an initial request or assets. If neither the version_ordinal nor version_label query parameters are provided, the draft version of the mesh will be used.
     *
     * @param {PartiteAi.CreateEmptyConversationRequest} request
     * @param {Conversations.RequestOptions} requestOptions - Request-specific configuration.
     *
     * @throws {@link PartiteAi.BadRequestError}
     * @throws {@link PartiteAi.NotFoundError}
     * @throws {@link PartiteAi.InternalServerError}
     *
     * @example
     *     await client.conversations.createEmptyConversation({
     *         meshId: "mesh_id",
     *         versionOrdinal: 1,
     *         versionLabel: "version_label"
     *     })
     */
    public createEmptyConversation(
        request: PartiteAi.CreateEmptyConversationRequest,
        requestOptions?: Conversations.RequestOptions,
    ): core.HttpResponsePromise<PartiteAi.CreateConversationResponse> {
        return core.HttpResponsePromise.fromPromise(this.__createEmptyConversation(request, requestOptions));
    }

    private async __createEmptyConversation(
        request: PartiteAi.CreateEmptyConversationRequest,
        requestOptions?: Conversations.RequestOptions,
    ): Promise<core.WithRawResponse<PartiteAi.CreateConversationResponse>> {
        const { meshId, versionOrdinal, versionLabel } = request;
        const _queryParams: Record<string, string | string[] | object | object[] | null> = {};
        _queryParams.mesh_id = meshId;
        if (versionOrdinal != null) {
            _queryParams.version_ordinal = versionOrdinal.toString();
        }

        if (versionLabel != null) {
            _queryParams.version_label = versionLabel;
        }

        const _headers: core.Fetcher.Args["headers"] = mergeHeaders(
            this._options?.headers,
            mergeOnlyDefinedHeaders({ Authorization: await this._getAuthorizationHeader() }),
            requestOptions?.headers,
        );
        const _response = await core.fetcher({
            url: core.url.join(
                (await core.Supplier.get(this._options.baseUrl)) ??
                    (await core.Supplier.get(this._options.environment)) ??
                    environments.PartiteAiEnvironment.Default,
                "conversations/new",
            ),
            method: "POST",
            headers: _headers,
            queryParameters: { ..._queryParams, ...requestOptions?.queryParams },
            timeoutMs: (requestOptions?.timeoutInSeconds ?? this._options?.timeoutInSeconds ?? 60) * 1000,
            maxRetries: requestOptions?.maxRetries ?? this._options?.maxRetries,
            abortSignal: requestOptions?.abortSignal,
        });
        if (_response.ok) {
            return {
                data: serializers.CreateConversationResponse.parseOrThrow(_response.body, {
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
                        serializers.BadRequestErrorResponse.parseOrThrow(_response.error.body, {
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
                        serializers.GenericErrorResponse.parseOrThrow(_response.error.body, {
                            unrecognizedObjectKeys: "passthrough",
                            allowUnrecognizedUnionMembers: true,
                            allowUnrecognizedEnumValues: true,
                            skipValidation: true,
                            breadcrumbsPrefix: ["response"],
                        }),
                        _response.rawResponse,
                    );
                case 500:
                    throw new PartiteAi.InternalServerError(
                        serializers.GenericErrorResponse.parseOrThrow(_response.error.body, {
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

        switch (_response.error.reason) {
            case "non-json":
                throw new errors.PartiteAiError({
                    statusCode: _response.error.statusCode,
                    body: _response.error.rawBody,
                    rawResponse: _response.rawResponse,
                });
            case "timeout":
                throw new errors.PartiteAiTimeoutError("Timeout exceeded when calling POST /conversations/new.");
            case "unknown":
                throw new errors.PartiteAiError({
                    message: _response.error.errorMessage,
                    rawResponse: _response.rawResponse,
                });
        }
    }

    /**
     * Retrieves the list of intents defined on a particular mesh version for which a new conversation can be started.
     *
     * @param {PartiteAi.GetIntentsForNewConversationRequest} request
     * @param {Conversations.RequestOptions} requestOptions - Request-specific configuration.
     *
     * @throws {@link PartiteAi.BadRequestError}
     * @throws {@link PartiteAi.NotFoundError}
     * @throws {@link PartiteAi.InternalServerError}
     *
     * @example
     *     await client.conversations.getIntentsForNewConversation({
     *         meshId: "mesh_id",
     *         versionOrdinal: 1,
     *         versionLabel: "version_label"
     *     })
     */
    public getIntentsForNewConversation(
        request: PartiteAi.GetIntentsForNewConversationRequest,
        requestOptions?: Conversations.RequestOptions,
    ): core.HttpResponsePromise<PartiteAi.ListIntentsResponse> {
        return core.HttpResponsePromise.fromPromise(this.__getIntentsForNewConversation(request, requestOptions));
    }

    private async __getIntentsForNewConversation(
        request: PartiteAi.GetIntentsForNewConversationRequest,
        requestOptions?: Conversations.RequestOptions,
    ): Promise<core.WithRawResponse<PartiteAi.ListIntentsResponse>> {
        const { meshId, versionOrdinal, versionLabel } = request;
        const _queryParams: Record<string, string | string[] | object | object[] | null> = {};
        _queryParams.mesh_id = meshId;
        if (versionOrdinal != null) {
            _queryParams.version_ordinal = versionOrdinal.toString();
        }

        if (versionLabel != null) {
            _queryParams.version_label = versionLabel;
        }

        const _headers: core.Fetcher.Args["headers"] = mergeHeaders(
            this._options?.headers,
            mergeOnlyDefinedHeaders({ Authorization: await this._getAuthorizationHeader() }),
            requestOptions?.headers,
        );
        const _response = await core.fetcher({
            url: core.url.join(
                (await core.Supplier.get(this._options.baseUrl)) ??
                    (await core.Supplier.get(this._options.environment)) ??
                    environments.PartiteAiEnvironment.Default,
                "conversations/new/intents",
            ),
            method: "GET",
            headers: _headers,
            queryParameters: { ..._queryParams, ...requestOptions?.queryParams },
            timeoutMs: (requestOptions?.timeoutInSeconds ?? this._options?.timeoutInSeconds ?? 60) * 1000,
            maxRetries: requestOptions?.maxRetries ?? this._options?.maxRetries,
            abortSignal: requestOptions?.abortSignal,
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
                case 400:
                    throw new PartiteAi.BadRequestError(
                        serializers.BadRequestErrorResponse.parseOrThrow(_response.error.body, {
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
                        serializers.GenericErrorResponse.parseOrThrow(_response.error.body, {
                            unrecognizedObjectKeys: "passthrough",
                            allowUnrecognizedUnionMembers: true,
                            allowUnrecognizedEnumValues: true,
                            skipValidation: true,
                            breadcrumbsPrefix: ["response"],
                        }),
                        _response.rawResponse,
                    );
                case 500:
                    throw new PartiteAi.InternalServerError(
                        serializers.GenericErrorResponse.parseOrThrow(_response.error.body, {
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

        switch (_response.error.reason) {
            case "non-json":
                throw new errors.PartiteAiError({
                    statusCode: _response.error.statusCode,
                    body: _response.error.rawBody,
                    rawResponse: _response.rawResponse,
                });
            case "timeout":
                throw new errors.PartiteAiTimeoutError("Timeout exceeded when calling GET /conversations/new/intents.");
            case "unknown":
                throw new errors.PartiteAiError({
                    message: _response.error.errorMessage,
                    rawResponse: _response.rawResponse,
                });
        }
    }

    /**
     * Creates a new conversation, specifying an initial request and attachments to start the conversation. If neither the version_ordinal nor version_label query parameters are provided, the draft version of the mesh will be used.
     *
     * @param {PartiteAi.CreateConversationWithInitialRequestRequest} request
     * @param {Conversations.RequestOptions} requestOptions - Request-specific configuration.
     *
     * @throws {@link PartiteAi.BadRequestError}
     * @throws {@link PartiteAi.NotFoundError}
     * @throws {@link PartiteAi.InternalServerError}
     *
     * @example
     *     import { createReadStream } from "fs";
     *     await client.conversations.createConversationWithInitialRequest({
     *         intentName: "intent_name",
     *         meshId: "mesh_id",
     *         versionOrdinal: 1,
     *         versionLabel: "version_label",
     *         inputMessage: {
     *             "key": "value"
     *         }
     *     })
     */
    public createConversationWithInitialRequest(
        request: PartiteAi.CreateConversationWithInitialRequestRequest,
        requestOptions?: Conversations.RequestOptions,
    ): core.HttpResponsePromise<PartiteAi.CreateRequestResponse> {
        return core.HttpResponsePromise.fromPromise(
            this.__createConversationWithInitialRequest(request, requestOptions),
        );
    }

    private async __createConversationWithInitialRequest(
        request: PartiteAi.CreateConversationWithInitialRequestRequest,
        requestOptions?: Conversations.RequestOptions,
    ): Promise<core.WithRawResponse<PartiteAi.CreateRequestResponse>> {
        const _queryParams: Record<string, string | string[] | object | object[] | null> = {};
        _queryParams.mesh_id = request.meshId;
        if (request.versionOrdinal != null) {
            _queryParams.version_ordinal = request.versionOrdinal.toString();
        }

        if (request.versionLabel != null) {
            _queryParams.version_label = request.versionLabel;
        }

        const _request = await core.newFormData();
        _request.append("input_message", toJson(request.inputMessage));
        if (request.attachments != null) {
            for (const _file of request.attachments) {
                await _request.appendFile("attachments", _file);
            }
        }

        const _maybeEncodedRequest = await _request.getRequest();
        const _headers: core.Fetcher.Args["headers"] = mergeHeaders(
            this._options?.headers,
            mergeOnlyDefinedHeaders({
                Authorization: await this._getAuthorizationHeader(),
                ..._maybeEncodedRequest.headers,
            }),
            requestOptions?.headers,
        );
        const _response = await core.fetcher({
            url: core.url.join(
                (await core.Supplier.get(this._options.baseUrl)) ??
                    (await core.Supplier.get(this._options.environment)) ??
                    environments.PartiteAiEnvironment.Default,
                `conversations/new/intents/${core.url.encodePathParam(request.intentName)}`,
            ),
            method: "POST",
            headers: _headers,
            queryParameters: { ..._queryParams, ...requestOptions?.queryParams },
            requestType: "file",
            duplex: _maybeEncodedRequest.duplex,
            body: _maybeEncodedRequest.body,
            timeoutMs: (requestOptions?.timeoutInSeconds ?? this._options?.timeoutInSeconds ?? 60) * 1000,
            maxRetries: requestOptions?.maxRetries ?? this._options?.maxRetries,
            abortSignal: requestOptions?.abortSignal,
        });
        if (_response.ok) {
            return {
                data: serializers.CreateRequestResponse.parseOrThrow(_response.body, {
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
                        serializers.BadRequestErrorResponse.parseOrThrow(_response.error.body, {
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
                        serializers.GenericErrorResponse.parseOrThrow(_response.error.body, {
                            unrecognizedObjectKeys: "passthrough",
                            allowUnrecognizedUnionMembers: true,
                            allowUnrecognizedEnumValues: true,
                            skipValidation: true,
                            breadcrumbsPrefix: ["response"],
                        }),
                        _response.rawResponse,
                    );
                case 500:
                    throw new PartiteAi.InternalServerError(
                        serializers.GenericErrorResponse.parseOrThrow(_response.error.body, {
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

        switch (_response.error.reason) {
            case "non-json":
                throw new errors.PartiteAiError({
                    statusCode: _response.error.statusCode,
                    body: _response.error.rawBody,
                    rawResponse: _response.rawResponse,
                });
            case "timeout":
                throw new errors.PartiteAiTimeoutError(
                    "Timeout exceeded when calling POST /conversations/new/intents/{intent_name}.",
                );
            case "unknown":
                throw new errors.PartiteAiError({
                    message: _response.error.errorMessage,
                    rawResponse: _response.rawResponse,
                });
        }
    }

    /**
     * Retrieves the list of intents associated with a particular conversation.
     *
     * @param {PartiteAi.GetIntentsForConversationRequest} request
     * @param {Conversations.RequestOptions} requestOptions - Request-specific configuration.
     *
     * @throws {@link PartiteAi.BadRequestError}
     * @throws {@link PartiteAi.NotFoundError}
     * @throws {@link PartiteAi.InternalServerError}
     *
     * @example
     *     await client.conversations.getIntentsForConversation({
     *         conversationId: "conversation_id"
     *     })
     */
    public getIntentsForConversation(
        request: PartiteAi.GetIntentsForConversationRequest,
        requestOptions?: Conversations.RequestOptions,
    ): core.HttpResponsePromise<PartiteAi.ListIntentsResponse> {
        return core.HttpResponsePromise.fromPromise(this.__getIntentsForConversation(request, requestOptions));
    }

    private async __getIntentsForConversation(
        request: PartiteAi.GetIntentsForConversationRequest,
        requestOptions?: Conversations.RequestOptions,
    ): Promise<core.WithRawResponse<PartiteAi.ListIntentsResponse>> {
        const { conversationId } = request;
        const _headers: core.Fetcher.Args["headers"] = mergeHeaders(
            this._options?.headers,
            mergeOnlyDefinedHeaders({ Authorization: await this._getAuthorizationHeader() }),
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
            queryParameters: requestOptions?.queryParams,
            timeoutMs: (requestOptions?.timeoutInSeconds ?? this._options?.timeoutInSeconds ?? 60) * 1000,
            maxRetries: requestOptions?.maxRetries ?? this._options?.maxRetries,
            abortSignal: requestOptions?.abortSignal,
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
                case 400:
                    throw new PartiteAi.BadRequestError(
                        serializers.BadRequestErrorResponse.parseOrThrow(_response.error.body, {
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
                        serializers.GenericErrorResponse.parseOrThrow(_response.error.body, {
                            unrecognizedObjectKeys: "passthrough",
                            allowUnrecognizedUnionMembers: true,
                            allowUnrecognizedEnumValues: true,
                            skipValidation: true,
                            breadcrumbsPrefix: ["response"],
                        }),
                        _response.rawResponse,
                    );
                case 500:
                    throw new PartiteAi.InternalServerError(
                        serializers.GenericErrorResponse.parseOrThrow(_response.error.body, {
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

        switch (_response.error.reason) {
            case "non-json":
                throw new errors.PartiteAiError({
                    statusCode: _response.error.statusCode,
                    body: _response.error.rawBody,
                    rawResponse: _response.rawResponse,
                });
            case "timeout":
                throw new errors.PartiteAiTimeoutError(
                    "Timeout exceeded when calling GET /conversations/{conversation_id}/intents.",
                );
            case "unknown":
                throw new errors.PartiteAiError({
                    message: _response.error.errorMessage,
                    rawResponse: _response.rawResponse,
                });
        }
    }

    /**
     * Adds a request specified in JSON to an existing conversation.
     *
     * @param {PartiteAi.CreateConversationRequestRequest} request
     * @param {Conversations.RequestOptions} requestOptions - Request-specific configuration.
     *
     * @throws {@link PartiteAi.BadRequestError}
     * @throws {@link PartiteAi.NotFoundError}
     * @throws {@link PartiteAi.InternalServerError}
     *
     * @example
     *     import { createReadStream } from "fs";
     *     await client.conversations.createConversationRequest({
     *         conversationId: "conversation_id",
     *         intentName: "intent_name",
     *         inputMessage: {
     *             "key": "value"
     *         }
     *     })
     */
    public createConversationRequest(
        request: PartiteAi.CreateConversationRequestRequest,
        requestOptions?: Conversations.RequestOptions,
    ): core.HttpResponsePromise<PartiteAi.CreateRequestResponse> {
        return core.HttpResponsePromise.fromPromise(this.__createConversationRequest(request, requestOptions));
    }

    private async __createConversationRequest(
        request: PartiteAi.CreateConversationRequestRequest,
        requestOptions?: Conversations.RequestOptions,
    ): Promise<core.WithRawResponse<PartiteAi.CreateRequestResponse>> {
        const _request = await core.newFormData();
        _request.append("input_message", toJson(request.inputMessage));
        if (request.attachments != null) {
            for (const _file of request.attachments) {
                await _request.appendFile("attachments", _file);
            }
        }

        const _maybeEncodedRequest = await _request.getRequest();
        const _headers: core.Fetcher.Args["headers"] = mergeHeaders(
            this._options?.headers,
            mergeOnlyDefinedHeaders({
                Authorization: await this._getAuthorizationHeader(),
                ..._maybeEncodedRequest.headers,
            }),
            requestOptions?.headers,
        );
        const _response = await core.fetcher({
            url: core.url.join(
                (await core.Supplier.get(this._options.baseUrl)) ??
                    (await core.Supplier.get(this._options.environment)) ??
                    environments.PartiteAiEnvironment.Default,
                `conversations/${core.url.encodePathParam(request.conversationId)}/intents/${core.url.encodePathParam(request.intentName)}`,
            ),
            method: "POST",
            headers: _headers,
            queryParameters: requestOptions?.queryParams,
            requestType: "file",
            duplex: _maybeEncodedRequest.duplex,
            body: _maybeEncodedRequest.body,
            timeoutMs: (requestOptions?.timeoutInSeconds ?? this._options?.timeoutInSeconds ?? 60) * 1000,
            maxRetries: requestOptions?.maxRetries ?? this._options?.maxRetries,
            abortSignal: requestOptions?.abortSignal,
        });
        if (_response.ok) {
            return {
                data: serializers.CreateRequestResponse.parseOrThrow(_response.body, {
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
                        serializers.BadRequestErrorResponse.parseOrThrow(_response.error.body, {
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
                        serializers.GenericErrorResponse.parseOrThrow(_response.error.body, {
                            unrecognizedObjectKeys: "passthrough",
                            allowUnrecognizedUnionMembers: true,
                            allowUnrecognizedEnumValues: true,
                            skipValidation: true,
                            breadcrumbsPrefix: ["response"],
                        }),
                        _response.rawResponse,
                    );
                case 500:
                    throw new PartiteAi.InternalServerError(
                        serializers.GenericErrorResponse.parseOrThrow(_response.error.body, {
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

        switch (_response.error.reason) {
            case "non-json":
                throw new errors.PartiteAiError({
                    statusCode: _response.error.statusCode,
                    body: _response.error.rawBody,
                    rawResponse: _response.rawResponse,
                });
            case "timeout":
                throw new errors.PartiteAiTimeoutError(
                    "Timeout exceeded when calling POST /conversations/{conversation_id}/intents/{intent_name}.",
                );
            case "unknown":
                throw new errors.PartiteAiError({
                    message: _response.error.errorMessage,
                    rawResponse: _response.rawResponse,
                });
        }
    }

    /**
     * Retrieves a list of requests that have been made within a particular conversation.
     *
     * @param {PartiteAi.GetConversationRequestsRequest} request
     * @param {Conversations.RequestOptions} requestOptions - Request-specific configuration.
     *
     * @throws {@link PartiteAi.BadRequestError}
     * @throws {@link PartiteAi.NotFoundError}
     * @throws {@link PartiteAi.InternalServerError}
     *
     * @example
     *     await client.conversations.getConversationRequests({
     *         conversationId: "conversation_id"
     *     })
     */
    public getConversationRequests(
        request: PartiteAi.GetConversationRequestsRequest,
        requestOptions?: Conversations.RequestOptions,
    ): core.HttpResponsePromise<PartiteAi.GetConversationRequestsResponse> {
        return core.HttpResponsePromise.fromPromise(this.__getConversationRequests(request, requestOptions));
    }

    private async __getConversationRequests(
        request: PartiteAi.GetConversationRequestsRequest,
        requestOptions?: Conversations.RequestOptions,
    ): Promise<core.WithRawResponse<PartiteAi.GetConversationRequestsResponse>> {
        const { conversationId } = request;
        const _headers: core.Fetcher.Args["headers"] = mergeHeaders(
            this._options?.headers,
            mergeOnlyDefinedHeaders({ Authorization: await this._getAuthorizationHeader() }),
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
            queryParameters: requestOptions?.queryParams,
            timeoutMs: (requestOptions?.timeoutInSeconds ?? this._options?.timeoutInSeconds ?? 60) * 1000,
            maxRetries: requestOptions?.maxRetries ?? this._options?.maxRetries,
            abortSignal: requestOptions?.abortSignal,
        });
        if (_response.ok) {
            return {
                data: serializers.GetConversationRequestsResponse.parseOrThrow(_response.body, {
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
                        serializers.BadRequestErrorResponse.parseOrThrow(_response.error.body, {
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
                        serializers.GenericErrorResponse.parseOrThrow(_response.error.body, {
                            unrecognizedObjectKeys: "passthrough",
                            allowUnrecognizedUnionMembers: true,
                            allowUnrecognizedEnumValues: true,
                            skipValidation: true,
                            breadcrumbsPrefix: ["response"],
                        }),
                        _response.rawResponse,
                    );
                case 500:
                    throw new PartiteAi.InternalServerError(
                        serializers.GenericErrorResponse.parseOrThrow(_response.error.body, {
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

        switch (_response.error.reason) {
            case "non-json":
                throw new errors.PartiteAiError({
                    statusCode: _response.error.statusCode,
                    body: _response.error.rawBody,
                    rawResponse: _response.rawResponse,
                });
            case "timeout":
                throw new errors.PartiteAiTimeoutError(
                    "Timeout exceeded when calling GET /conversations/{conversation_id}/requests.",
                );
            case "unknown":
                throw new errors.PartiteAiError({
                    message: _response.error.errorMessage,
                    rawResponse: _response.rawResponse,
                });
        }
    }

    /**
     * Cancels execution of a previously submitted request. Processing will be stopped at the next checkpoint, and the request will have a cancellation event added to its output.
     *
     * @param {PartiteAi.CancelRequestRequest} request
     * @param {Conversations.RequestOptions} requestOptions - Request-specific configuration.
     *
     * @throws {@link PartiteAi.BadRequestError}
     * @throws {@link PartiteAi.NotFoundError}
     * @throws {@link PartiteAi.InternalServerError}
     *
     * @example
     *     await client.conversations.cancelRequest({
     *         conversationId: "conversation_id",
     *         requestId: "request_id"
     *     })
     */
    public cancelRequest(
        request: PartiteAi.CancelRequestRequest,
        requestOptions?: Conversations.RequestOptions,
    ): core.HttpResponsePromise<void> {
        return core.HttpResponsePromise.fromPromise(this.__cancelRequest(request, requestOptions));
    }

    private async __cancelRequest(
        request: PartiteAi.CancelRequestRequest,
        requestOptions?: Conversations.RequestOptions,
    ): Promise<core.WithRawResponse<void>> {
        const { conversationId, requestId } = request;
        const _headers: core.Fetcher.Args["headers"] = mergeHeaders(
            this._options?.headers,
            mergeOnlyDefinedHeaders({ Authorization: await this._getAuthorizationHeader() }),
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
            queryParameters: requestOptions?.queryParams,
            timeoutMs: (requestOptions?.timeoutInSeconds ?? this._options?.timeoutInSeconds ?? 60) * 1000,
            maxRetries: requestOptions?.maxRetries ?? this._options?.maxRetries,
            abortSignal: requestOptions?.abortSignal,
        });
        if (_response.ok) {
            return { data: undefined, rawResponse: _response.rawResponse };
        }

        if (_response.error.reason === "status-code") {
            switch (_response.error.statusCode) {
                case 400:
                    throw new PartiteAi.BadRequestError(
                        serializers.BadRequestErrorResponse.parseOrThrow(_response.error.body, {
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
                        serializers.GenericErrorResponse.parseOrThrow(_response.error.body, {
                            unrecognizedObjectKeys: "passthrough",
                            allowUnrecognizedUnionMembers: true,
                            allowUnrecognizedEnumValues: true,
                            skipValidation: true,
                            breadcrumbsPrefix: ["response"],
                        }),
                        _response.rawResponse,
                    );
                case 500:
                    throw new PartiteAi.InternalServerError(
                        serializers.GenericErrorResponse.parseOrThrow(_response.error.body, {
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

        switch (_response.error.reason) {
            case "non-json":
                throw new errors.PartiteAiError({
                    statusCode: _response.error.statusCode,
                    body: _response.error.rawBody,
                    rawResponse: _response.rawResponse,
                });
            case "timeout":
                throw new errors.PartiteAiTimeoutError(
                    "Timeout exceeded when calling POST /conversations/{conversation_id}/requests/{request_id}/cancel.",
                );
            case "unknown":
                throw new errors.PartiteAiError({
                    message: _response.error.errorMessage,
                    rawResponse: _response.rawResponse,
                });
        }
    }

    /**
     * Used to submit the results of a task event that previously appeared as an output on the request.
     *
     * @param {PartiteAi.CompleteTaskRequest} request
     * @param {Conversations.RequestOptions} requestOptions - Request-specific configuration.
     *
     * @throws {@link PartiteAi.BadRequestError}
     * @throws {@link PartiteAi.NotFoundError}
     * @throws {@link PartiteAi.InternalServerError}
     *
     * @example
     *     await client.conversations.completeTask({
     *         conversationId: "conversation_id",
     *         requestId: "request_id",
     *         taskId: "task_id",
     *         body: {
     *             "key": "value"
     *         }
     *     })
     */
    public completeTask(
        request: PartiteAi.CompleteTaskRequest,
        requestOptions?: Conversations.RequestOptions,
    ): core.HttpResponsePromise<void> {
        return core.HttpResponsePromise.fromPromise(this.__completeTask(request, requestOptions));
    }

    private async __completeTask(
        request: PartiteAi.CompleteTaskRequest,
        requestOptions?: Conversations.RequestOptions,
    ): Promise<core.WithRawResponse<void>> {
        const { conversationId, requestId, taskId, body: _body } = request;
        const _headers: core.Fetcher.Args["headers"] = mergeHeaders(
            this._options?.headers,
            mergeOnlyDefinedHeaders({ Authorization: await this._getAuthorizationHeader() }),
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
            queryParameters: requestOptions?.queryParams,
            requestType: "json",
            body: _body,
            timeoutMs: (requestOptions?.timeoutInSeconds ?? this._options?.timeoutInSeconds ?? 60) * 1000,
            maxRetries: requestOptions?.maxRetries ?? this._options?.maxRetries,
            abortSignal: requestOptions?.abortSignal,
        });
        if (_response.ok) {
            return { data: undefined, rawResponse: _response.rawResponse };
        }

        if (_response.error.reason === "status-code") {
            switch (_response.error.statusCode) {
                case 400:
                    throw new PartiteAi.BadRequestError(
                        serializers.BadRequestErrorResponse.parseOrThrow(_response.error.body, {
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
                        serializers.GenericErrorResponse.parseOrThrow(_response.error.body, {
                            unrecognizedObjectKeys: "passthrough",
                            allowUnrecognizedUnionMembers: true,
                            allowUnrecognizedEnumValues: true,
                            skipValidation: true,
                            breadcrumbsPrefix: ["response"],
                        }),
                        _response.rawResponse,
                    );
                case 500:
                    throw new PartiteAi.InternalServerError(
                        serializers.GenericErrorResponse.parseOrThrow(_response.error.body, {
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

        switch (_response.error.reason) {
            case "non-json":
                throw new errors.PartiteAiError({
                    statusCode: _response.error.statusCode,
                    body: _response.error.rawBody,
                    rawResponse: _response.rawResponse,
                });
            case "timeout":
                throw new errors.PartiteAiTimeoutError(
                    "Timeout exceeded when calling POST /conversations/{conversation_id}/requests/{request_id}/tasks/{task_id}/complete.",
                );
            case "unknown":
                throw new errors.PartiteAiError({
                    message: _response.error.errorMessage,
                    rawResponse: _response.rawResponse,
                });
        }
    }

    /**
     * Gets the results of a request, as a stream of events. This allows for real-time updates and progress tracking.
     */
    public getRequestEvents(
        request: PartiteAi.GetRequestEventsRequest,
        requestOptions?: Conversations.RequestOptions,
    ): core.HttpResponsePromise<core.Stream<PartiteAi.ResponseEventData>> {
        return core.HttpResponsePromise.fromPromise(this.__getRequestEvents(request, requestOptions));
    }

    private async __getRequestEvents(
        request: PartiteAi.GetRequestEventsRequest,
        requestOptions?: Conversations.RequestOptions,
    ): Promise<core.WithRawResponse<core.Stream<PartiteAi.ResponseEventData>>> {
        const { conversationId, requestId, lastEventId } = request;
        const _headers: core.Fetcher.Args["headers"] = mergeHeaders(
            this._options?.headers,
            mergeOnlyDefinedHeaders({
                Authorization: await this._getAuthorizationHeader(),
                "Last-Event-ID": lastEventId != null ? lastEventId : undefined,
            }),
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
            queryParameters: requestOptions?.queryParams,
            responseType: "sse",
            timeoutMs: (requestOptions?.timeoutInSeconds ?? this._options?.timeoutInSeconds ?? 60) * 1000,
            maxRetries: requestOptions?.maxRetries ?? this._options?.maxRetries,
            abortSignal: requestOptions?.abortSignal,
        });
        if (_response.ok) {
            return {
                data: new core.Stream({
                    stream: _response.body,
                    parse: async (data) => {
                        return serializers.ResponseEventData.parseOrThrow(data, {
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
                        streamTerminator: "[DONE]",
                    },
                }),
                rawResponse: _response.rawResponse,
            };
        }

        if (_response.error.reason === "status-code") {
            switch (_response.error.statusCode) {
                case 400:
                    throw new PartiteAi.BadRequestError(
                        serializers.BadRequestErrorResponse.parseOrThrow(_response.error.body, {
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
                        serializers.GenericErrorResponse.parseOrThrow(_response.error.body, {
                            unrecognizedObjectKeys: "passthrough",
                            allowUnrecognizedUnionMembers: true,
                            allowUnrecognizedEnumValues: true,
                            skipValidation: true,
                            breadcrumbsPrefix: ["response"],
                        }),
                        _response.rawResponse,
                    );
                case 500:
                    throw new PartiteAi.InternalServerError(
                        serializers.GenericErrorResponse.parseOrThrow(_response.error.body, {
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

        switch (_response.error.reason) {
            case "non-json":
                throw new errors.PartiteAiError({
                    statusCode: _response.error.statusCode,
                    body: _response.error.rawBody,
                    rawResponse: _response.rawResponse,
                });
            case "timeout":
                throw new errors.PartiteAiTimeoutError(
                    "Timeout exceeded when calling GET /conversations/{conversation_id}/requests/{request_id}/events.",
                );
            case "unknown":
                throw new errors.PartiteAiError({
                    message: _response.error.errorMessage,
                    rawResponse: _response.rawResponse,
                });
        }
    }

    /**
     * Gets the final response of a request. This will block until the request is complete.
     *
     * @param {PartiteAi.GetRequestResponseRequest} request
     * @param {Conversations.RequestOptions} requestOptions - Request-specific configuration.
     *
     * @throws {@link PartiteAi.BadRequestError}
     * @throws {@link PartiteAi.NotFoundError}
     * @throws {@link PartiteAi.ConflictError}
     * @throws {@link PartiteAi.InternalServerError}
     *
     * @example
     *     await client.conversations.getRequestResponse({
     *         conversationId: "conversation_id",
     *         requestId: "request_id"
     *     })
     */
    public getRequestResponse(
        request: PartiteAi.GetRequestResponseRequest,
        requestOptions?: Conversations.RequestOptions,
    ): core.HttpResponsePromise<Record<string, unknown>> {
        return core.HttpResponsePromise.fromPromise(this.__getRequestResponse(request, requestOptions));
    }

    private async __getRequestResponse(
        request: PartiteAi.GetRequestResponseRequest,
        requestOptions?: Conversations.RequestOptions,
    ): Promise<core.WithRawResponse<Record<string, unknown>>> {
        const { conversationId, requestId } = request;
        const _headers: core.Fetcher.Args["headers"] = mergeHeaders(
            this._options?.headers,
            mergeOnlyDefinedHeaders({ Authorization: await this._getAuthorizationHeader() }),
            requestOptions?.headers,
        );
        const _response = await core.fetcher({
            url: core.url.join(
                (await core.Supplier.get(this._options.baseUrl)) ??
                    (await core.Supplier.get(this._options.environment)) ??
                    environments.PartiteAiEnvironment.Default,
                `conversations/${core.url.encodePathParam(conversationId)}/requests/${core.url.encodePathParam(requestId)}/response`,
            ),
            method: "GET",
            headers: _headers,
            queryParameters: requestOptions?.queryParams,
            timeoutMs: (requestOptions?.timeoutInSeconds ?? this._options?.timeoutInSeconds ?? 60) * 1000,
            maxRetries: requestOptions?.maxRetries ?? this._options?.maxRetries,
            abortSignal: requestOptions?.abortSignal,
        });
        if (_response.ok) {
            return {
                data: serializers.conversations.getRequestResponse.Response.parseOrThrow(_response.body, {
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
                        serializers.BadRequestErrorResponse.parseOrThrow(_response.error.body, {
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
                        serializers.GenericErrorResponse.parseOrThrow(_response.error.body, {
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
                        serializers.GenericErrorResponse.parseOrThrow(_response.error.body, {
                            unrecognizedObjectKeys: "passthrough",
                            allowUnrecognizedUnionMembers: true,
                            allowUnrecognizedEnumValues: true,
                            skipValidation: true,
                            breadcrumbsPrefix: ["response"],
                        }),
                        _response.rawResponse,
                    );
                case 500:
                    throw new PartiteAi.InternalServerError(
                        serializers.GenericErrorResponse.parseOrThrow(_response.error.body, {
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

        switch (_response.error.reason) {
            case "non-json":
                throw new errors.PartiteAiError({
                    statusCode: _response.error.statusCode,
                    body: _response.error.rawBody,
                    rawResponse: _response.rawResponse,
                });
            case "timeout":
                throw new errors.PartiteAiTimeoutError(
                    "Timeout exceeded when calling GET /conversations/{conversation_id}/requests/{request_id}/response.",
                );
            case "unknown":
                throw new errors.PartiteAiError({
                    message: _response.error.errorMessage,
                    rawResponse: _response.rawResponse,
                });
        }
    }

    /**
     * If the request is currently waiting for a task to be completed, this endpoint will return the details of the task. It will block until a task is available or the request completes.
     *
     * @param {PartiteAi.GetRequestTaskRequest} request
     * @param {Conversations.RequestOptions} requestOptions - Request-specific configuration.
     *
     * @throws {@link PartiteAi.BadRequestError}
     * @throws {@link PartiteAi.NotFoundError}
     * @throws {@link PartiteAi.ConflictError}
     * @throws {@link PartiteAi.InternalServerError}
     *
     * @example
     *     await client.conversations.getRequestTask({
     *         conversationId: "conversation_id",
     *         requestId: "request_id"
     *     })
     */
    public getRequestTask(
        request: PartiteAi.GetRequestTaskRequest,
        requestOptions?: Conversations.RequestOptions,
    ): core.HttpResponsePromise<PartiteAi.GetTaskResponse> {
        return core.HttpResponsePromise.fromPromise(this.__getRequestTask(request, requestOptions));
    }

    private async __getRequestTask(
        request: PartiteAi.GetRequestTaskRequest,
        requestOptions?: Conversations.RequestOptions,
    ): Promise<core.WithRawResponse<PartiteAi.GetTaskResponse>> {
        const { conversationId, requestId } = request;
        const _headers: core.Fetcher.Args["headers"] = mergeHeaders(
            this._options?.headers,
            mergeOnlyDefinedHeaders({ Authorization: await this._getAuthorizationHeader() }),
            requestOptions?.headers,
        );
        const _response = await core.fetcher({
            url: core.url.join(
                (await core.Supplier.get(this._options.baseUrl)) ??
                    (await core.Supplier.get(this._options.environment)) ??
                    environments.PartiteAiEnvironment.Default,
                `conversations/${core.url.encodePathParam(conversationId)}/requests/${core.url.encodePathParam(requestId)}/task`,
            ),
            method: "GET",
            headers: _headers,
            queryParameters: requestOptions?.queryParams,
            timeoutMs: (requestOptions?.timeoutInSeconds ?? this._options?.timeoutInSeconds ?? 60) * 1000,
            maxRetries: requestOptions?.maxRetries ?? this._options?.maxRetries,
            abortSignal: requestOptions?.abortSignal,
        });
        if (_response.ok) {
            return {
                data: serializers.GetTaskResponse.parseOrThrow(_response.body, {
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
                        serializers.BadRequestErrorResponse.parseOrThrow(_response.error.body, {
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
                        serializers.GenericErrorResponse.parseOrThrow(_response.error.body, {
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
                        serializers.GenericErrorResponse.parseOrThrow(_response.error.body, {
                            unrecognizedObjectKeys: "passthrough",
                            allowUnrecognizedUnionMembers: true,
                            allowUnrecognizedEnumValues: true,
                            skipValidation: true,
                            breadcrumbsPrefix: ["response"],
                        }),
                        _response.rawResponse,
                    );
                case 500:
                    throw new PartiteAi.InternalServerError(
                        serializers.GenericErrorResponse.parseOrThrow(_response.error.body, {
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

        switch (_response.error.reason) {
            case "non-json":
                throw new errors.PartiteAiError({
                    statusCode: _response.error.statusCode,
                    body: _response.error.rawBody,
                    rawResponse: _response.rawResponse,
                });
            case "timeout":
                throw new errors.PartiteAiTimeoutError(
                    "Timeout exceeded when calling GET /conversations/{conversation_id}/requests/{request_id}/task.",
                );
            case "unknown":
                throw new errors.PartiteAiError({
                    message: _response.error.errorMessage,
                    rawResponse: _response.rawResponse,
                });
        }
    }

    /**
     * Adds assets to an existing conversation.
     *
     * @param {PartiteAi.AttachAssetsToConversationRequest} request
     * @param {Conversations.RequestOptions} requestOptions - Request-specific configuration.
     *
     * @throws {@link PartiteAi.BadRequestError}
     * @throws {@link PartiteAi.NotFoundError}
     * @throws {@link PartiteAi.InternalServerError}
     *
     * @example
     *     import { createReadStream } from "fs";
     *     await client.conversations.attachAssetsToConversation({
     *         attachments: [fs.createReadStream("/path/to/your/file")],
     *         conversationId: "conversation_id"
     *     })
     */
    public attachAssetsToConversation(
        request: PartiteAi.AttachAssetsToConversationRequest,
        requestOptions?: Conversations.RequestOptions,
    ): core.HttpResponsePromise<PartiteAi.AttachAssetsToConversationResponse> {
        return core.HttpResponsePromise.fromPromise(this.__attachAssetsToConversation(request, requestOptions));
    }

    private async __attachAssetsToConversation(
        request: PartiteAi.AttachAssetsToConversationRequest,
        requestOptions?: Conversations.RequestOptions,
    ): Promise<core.WithRawResponse<PartiteAi.AttachAssetsToConversationResponse>> {
        const _request = await core.newFormData();
        for (const _file of request.attachments) {
            await _request.appendFile("attachments", _file);
        }

        const _maybeEncodedRequest = await _request.getRequest();
        const _headers: core.Fetcher.Args["headers"] = mergeHeaders(
            this._options?.headers,
            mergeOnlyDefinedHeaders({
                Authorization: await this._getAuthorizationHeader(),
                ..._maybeEncodedRequest.headers,
            }),
            requestOptions?.headers,
        );
        const _response = await core.fetcher({
            url: core.url.join(
                (await core.Supplier.get(this._options.baseUrl)) ??
                    (await core.Supplier.get(this._options.environment)) ??
                    environments.PartiteAiEnvironment.Default,
                `conversations/${core.url.encodePathParam(request.conversationId)}/assets`,
            ),
            method: "POST",
            headers: _headers,
            queryParameters: requestOptions?.queryParams,
            requestType: "file",
            duplex: _maybeEncodedRequest.duplex,
            body: _maybeEncodedRequest.body,
            timeoutMs: (requestOptions?.timeoutInSeconds ?? this._options?.timeoutInSeconds ?? 60) * 1000,
            maxRetries: requestOptions?.maxRetries ?? this._options?.maxRetries,
            abortSignal: requestOptions?.abortSignal,
        });
        if (_response.ok) {
            return {
                data: serializers.AttachAssetsToConversationResponse.parseOrThrow(_response.body, {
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
                        serializers.BadRequestErrorResponse.parseOrThrow(_response.error.body, {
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
                        serializers.GenericErrorResponse.parseOrThrow(_response.error.body, {
                            unrecognizedObjectKeys: "passthrough",
                            allowUnrecognizedUnionMembers: true,
                            allowUnrecognizedEnumValues: true,
                            skipValidation: true,
                            breadcrumbsPrefix: ["response"],
                        }),
                        _response.rawResponse,
                    );
                case 500:
                    throw new PartiteAi.InternalServerError(
                        serializers.GenericErrorResponse.parseOrThrow(_response.error.body, {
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

        switch (_response.error.reason) {
            case "non-json":
                throw new errors.PartiteAiError({
                    statusCode: _response.error.statusCode,
                    body: _response.error.rawBody,
                    rawResponse: _response.rawResponse,
                });
            case "timeout":
                throw new errors.PartiteAiTimeoutError(
                    "Timeout exceeded when calling POST /conversations/{conversation_id}/assets.",
                );
            case "unknown":
                throw new errors.PartiteAiError({
                    message: _response.error.errorMessage,
                    rawResponse: _response.rawResponse,
                });
        }
    }

    protected async _getAuthorizationHeader(): Promise<string | undefined> {
        const keyId = (await core.Supplier.get(this._options.keyId)) ?? process?.env.PARTITE_API_KEY_ID;
        const keySecret = (await core.Supplier.get(this._options.keySecret)) ?? process?.env.PARTITE_API_KEY_SECRET;
        if (keyId != null && keySecret != null) {
            return core.BasicAuth.toAuthorizationHeader({
                username: keyId,
                password: keySecret,
            });
        }

        return undefined;
    }
}
