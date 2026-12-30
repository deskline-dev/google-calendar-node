# Google Calendar API reference

All Google Calendar calls go through Deskline unified dispatch:

```
POST /v1/platform/dispatch
{ "serviceId": "google-calendar", "category": "scheduling",
  "resource": "<resource>", "operation": "<operation>",
  "consumerId": "<end user id>", "record": { }, "id": "<record id>",
  "limit": 25, "cursor": "<cursor>", "scopes": ["<resource>:read"] }
```

List responses carry `data` plus a `pagination` block with
`nextCursor` and `hasMore`. Errors use the shared Deskline
envelope: `code`, `message`, `fix`, `guideUrl`, and `details`
with a `requestId`.

## Resources

### calendars

Operations: list, get, create, update, void, delete and batch.
Custom fields: lossless.

| Operation | Client method |
| --- | --- |
| list | `calendars.list(params) and .listAll(params)` |
| get | `calendars.retrieve(id)` |
| create | `calendars.create(record)` |
| update | `calendars.update(id, record)` |
| void | `calendars.void(id)` |
| delete | `calendars.delete(id)` |
| batch | `calendars.batch(records, itemOperation)` |

### calendar-list

Operations: list, get, create, update, void, delete and batch.
Custom fields: lossless.

| Operation | Client method |
| --- | --- |
| list | `calendarList.list(params) and .listAll(params)` |
| get | `calendarList.retrieve(id)` |
| create | `calendarList.create(record)` |
| update | `calendarList.update(id, record)` |
| void | `calendarList.void(id)` |
| delete | `calendarList.delete(id)` |
| batch | `calendarList.batch(records, itemOperation)` |

### events

Operations: list, get, create, update, void, delete and batch.
Custom fields: lossless.

| Operation | Client method |
| --- | --- |
| list | `events.list(params) and .listAll(params)` |
| get | `events.retrieve(id)` |
| create | `events.create(record)` |
| update | `events.update(id, record)` |
| void | `events.void(id)` |
| delete | `events.delete(id)` |
| batch | `events.batch(records, itemOperation)` |

### free-busy

Operations: list, get, create, update, void, delete and batch.
Custom fields: lossless.

| Operation | Client method |
| --- | --- |
| list | `freeBusy.list(params) and .listAll(params)` |
| get | `freeBusy.retrieve(id)` |
| create | `freeBusy.create(record)` |
| update | `freeBusy.update(id, record)` |
| void | `freeBusy.void(id)` |
| delete | `freeBusy.delete(id)` |
| batch | `freeBusy.batch(records, itemOperation)` |

## Platform endpoints this client also uses

| Endpoint | Purpose |
| --- | --- |
| POST /v1/platform/dispatch | Every resource operation above |
| GET /v1/platform/coverage | Live coverage list for all connectors |
| GET /v1/end-users, POST /v1/end-users | End users for hosted connect |
| POST /v1/auth-sessions | Hosted connect sessions |
| GET /v1/webhook-endpoints, POST /v1/webhook-endpoints | Webhook endpoints |
| GET /health | Service health |
