//  This file was auto-generated from our API Definition.

/**
 * The response that completes a `tool_call_approval`.
 */
export interface ToolCallApprovalResponse {
    /** Whether the tool call may be made. */
    approved: boolean;
    /** Why, for the agent to read when the call is declined. */
    comment?: string;
}
