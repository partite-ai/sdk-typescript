//  This file was auto-generated from our API Definition.

/**
 * An RFC 9457 problem document.
 */
export interface Problem {
    type: string;
    title: string;
    status: number;
    detail: string;
    /** The input the problem is with, when it is one. */
    param?: string;
}
