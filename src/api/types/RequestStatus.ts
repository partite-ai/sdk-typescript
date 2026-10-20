//  This file was auto-generated from our API Definition.

export const RequestStatus = {
    Running: "running",
    Waiting: "waiting",
    Completed: "completed",
    Failed: "failed",
    Cancelled: "cancelled",
} as const;
export type RequestStatus = (typeof RequestStatus)[keyof typeof RequestStatus];
