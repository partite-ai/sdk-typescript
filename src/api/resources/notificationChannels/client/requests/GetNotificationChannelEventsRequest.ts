//  This file was auto-generated from our API Definition.

/**
 * @example
 *     {
 *         notificationChannelId: "notification_channel_id"
 *     }
 */
export interface GetNotificationChannelEventsRequest {
    /** The notification channel id supplied at conversation creation. */
    notificationChannelId: string;
    /** Maximum number of events to return. `application/json` mode only; default 100, maximum 1000. */
    limit?: number;
    /** An event id (`rnco_…`) from a previous event on this channel. If provided, reading starts after that event. Event ids are ordered and unique per channel, not globally; an id is only meaningful for the channel it came from. */
    lastEventId?: string;
}
