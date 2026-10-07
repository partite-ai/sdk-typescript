//  This file was auto-generated from our API Definition.

import * as core from "../core/index.js";

const USERNAME_PARAM = "keyId" as const;
const PASSWORD_PARAM = "keySecret" as const;
const ENV_USERNAME = "PARTITE_API_KEY_ID" as const;
const ENV_PASSWORD = "PARTITE_API_KEY_SECRET" as const;

export class BasicAuthProvider implements core.AuthProvider {
    private readonly options: BasicAuthProvider.Options;

    constructor(options: BasicAuthProvider.Options) {
        this.options = options;
    }

    public static canCreate(options: Partial<BasicAuthProvider.Options>): boolean {
        return (
            (options?.[USERNAME_PARAM] != null ||
                (typeof process !== "undefined" && process.env?.[ENV_USERNAME] != null)) &&
            (options?.[PASSWORD_PARAM] != null ||
                (typeof process !== "undefined" && process.env?.[ENV_PASSWORD] != null))
        );
    }

    public async getAuthRequest({
        endpointMetadata,
    }: {
        endpointMetadata?: core.EndpointMetadata;
    } = {}): Promise<core.AuthRequest> {
        const keyId =
            (await core.Supplier.get(this.options[USERNAME_PARAM])) ??
            (typeof process !== "undefined" ? process.env?.[ENV_USERNAME] : undefined);
        if (keyId == null) {
            return { headers: {} };
        }
        const keySecret =
            (await core.Supplier.get(this.options[PASSWORD_PARAM])) ??
            (typeof process !== "undefined" ? process.env?.[ENV_PASSWORD] : undefined);
        if (keySecret == null) {
            return { headers: {} };
        }

        const authHeader = core.BasicAuth.toAuthorizationHeader({
            username: keyId,
            password: keySecret,
        });

        return {
            headers: authHeader != null ? { Authorization: authHeader } : {},
        };
    }
}

export namespace BasicAuthProvider {
    export const AUTH_SCHEME = "apikey" as const;
    export const AUTH_CONFIG_ERROR_MESSAGE: string =
        "Please provide username and password when initializing the client" as const;
    export const AUTH_CONFIG_ERROR_MESSAGE_USERNAME: string =
        `Please provide '${USERNAME_PARAM}' when initializing the client, or set the '${ENV_USERNAME}' environment variable` as const;
    export const AUTH_CONFIG_ERROR_MESSAGE_PASSWORD: string =
        `Please provide '${PASSWORD_PARAM}' when initializing the client, or set the '${ENV_PASSWORD}' environment variable` as const;
    export type Options = AuthOptions;
    export type AuthOptions = {
        [USERNAME_PARAM]?: core.Supplier<string> | undefined;
        [PASSWORD_PARAM]?: core.Supplier<string> | undefined;
    };

    export function createInstance(options: Options): core.AuthProvider {
        return new BasicAuthProvider(options);
    }
}
