/**
 * Google Calendar through Deskline. One property per resource the Deskline
 * coverage data lists for this connector, each speaking unified
 * dispatch. Bind to an end user with the client's `forConsumer`.
 */
import type { DispatchTransport } from "./dispatch";
import { CalendarsResource } from "./calendars";
import { CalendarListResource } from "./calendar-list";
import { EventsResource } from "./events";
import { FreeBusyResource } from "./free-busy";

export class GoogleCalendarConnector {
  readonly calendars: CalendarsResource;
  readonly calendarList: CalendarListResource;
  readonly events: EventsResource;
  readonly freeBusy: FreeBusyResource;

  constructor(transport: DispatchTransport, consumerId?: string) {
    this.calendars = new CalendarsResource(transport, consumerId);
    this.calendarList = new CalendarListResource(transport, consumerId);
    this.events = new EventsResource(transport, consumerId);
    this.freeBusy = new FreeBusyResource(transport, consumerId);
  }
}

/** Resources and operations for Google Calendar, from Deskline coverage. */
export const RESOURCES = [
  {
    "resource": "calendars",
    "operations": [
      "list",
      "get",
      "create",
      "update",
      "void",
      "delete",
      "batch"
    ]
  },
  {
    "resource": "calendar-list",
    "operations": [
      "list",
      "get",
      "create",
      "update",
      "void",
      "delete",
      "batch"
    ]
  },
  {
    "resource": "events",
    "operations": [
      "list",
      "get",
      "create",
      "update",
      "void",
      "delete",
      "batch"
    ]
  },
  {
    "resource": "free-busy",
    "operations": [
      "list",
      "get",
      "create",
      "update",
      "void",
      "delete",
      "batch"
    ]
  }
] as const;
