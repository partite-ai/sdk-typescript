/**
 * This file was auto-generated from our API Definition.
 */

/**
 * Details about a bad request error
 */
export interface BadRequestErrorResponse {
    /** A description of why the request was invalid. */
    error: string;
    /** The name of the parameter that caused the error, if applicable. */
    parameter?: string;
}
