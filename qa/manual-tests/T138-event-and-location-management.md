# T138 — Event and location management

| Field      | Value                                              |
| ---------- | -------------------------------------------------- |
| Test ID    | T138                                               |
| Feature ID | F14                                                |
| Name       | Create, edit, cancel, and delete disposable events |

## Preconditions

- Stage is deployed; signed-in ADMIN or SUPER_ADMIN.
- Required role: `ADMIN` or `SUPER_ADMIN`.
- Execution is allowed only with approved isolated cleanup for events, locations, registrations, attendance, and event hours.
- Use no shared locations, events, or users.

## Test data

- Execution date: 2026-12-30 or actual run date; event date must be at least 30 days after execution, for example `2027-06-15`.
- New location: `QA T138 Location <RUN_ID>`; address `138 QA Test Way`; city `Test City`; state `TX`; ZIP `75038`; phone `5550100138`; email `qa-t138-location-<RUN_ID>@example.invalid`; hours `Mon-Fri 9 AM-5 PM`.
- New event: `QA T138 Event <RUN_ID>`; description `Fictional QA event <RUN_ID>`; date `2027-06-15`; time `10:30`; location new location; background-check requirement `false`, then edit to `true`.
- Existing-location event: `QA T138 Existing Location Event <RUN_ID>` using an approved disposable existing location with no real address.
- Registration fixture: two disposable fictional registered volunteers only for the separate destructive deletion scenario.

## Required-field and rejection checklist

| Create field                         | UI/API expectation                                                                                                                              |
| ------------------------------------ | ----------------------------------------------------------------------------------------------------------------------------------------------- |
| Event name                           | Required in `/admin/events` and legacy route; blank submit is blocked and creates no event.                                                     |
| Event date                           | Required; blank date is blocked and creates no event.                                                                                           |
| Event time                           | Required; blank time is blocked and creates no event.                                                                                           |
| Event description                    | Required; blank description is blocked and creates no event.                                                                                    |
| Location                             | Optional on `/admin/events` main route; no location may persist as `null`. Legacy `/admin/events/add-event` marks location as required.         |
| Location name/address/city/state/ZIP | Location modal/API should validate/persist fixture values; test each blank required field independently and confirm no location row is created. |

The event API only enforces values as received; UI HTML required fields are the primary source for blank-name/date/time/description rejection. Restore baseline values after each rejected case.

## Steps

| Step | Action                                                                                                                                                                                                              | Expected result                                                                                                                                                                                                                                                                                                                          |
| ---- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| 1    | Open `/admin/events`, select **Create Event**, and independently leave name, date, time, or description blank.                                                                                                      | Browser required-field validation blocks submission and no event row is created. Restore each baseline before the next case.                                                                                                                                                                                                             |
| 2    | Open **+ New** beside Location, submit blank location fields independently, then fill all location fixture values and add.                                                                                          | Blank submissions do not create locations. Valid submission closes, persists the location, reloads it in location choices, and selects it in the event form.                                                                                                                                                                             |
| 3    | Create `QA T138 Event <RUN_ID>` with the new location and baseline false background-check value. Reload `/admin/events`.                                                                                            | HTTP 201 event creation persists name, description, schedule, new location, and background-check false with exactly one run-specific event.                                                                                                                                                                                              |
| 4    | Create `QA T138 Existing Location Event <RUN_ID>` using an approved existing disposable location. Reload `/admin/events`.                                                                                           | Event persists with the selected existing location and exactly one run-specific event.                                                                                                                                                                                                                                                   |
| 5    | Open the first event's edit control; change name to `QA T138 Event Edited <RUN_ID>`, description, date/time to future values, location to an existing disposable location, and background-check true; save. Reload. | Changed fields persist, the original location relation is replaced, background-check true appears, and no duplicate event is created.                                                                                                                                                                                                    |
| 6    | Begin another edit, change name/description/date/time/location/check, then close/cancel without saving. Reload.                                                                                                     | Unsaved values do not persist and the event remains at the last saved values.                                                                                                                                                                                                                                                            |
| 7    | Select Delete and cancel browser confirmation. Reload.                                                                                                                                                              | Event and any registrations remain unchanged.                                                                                                                                                                                                                                                                                            |
| 8    | Create or select an isolated disposable event with exactly two fictional registrations. Delete it and confirm.                                                                                                      | Event DELETE removes event registrations, attendance, event hours, and the event in the expected dependency order; exactly the disposable event and its related records are removed. The UI warning that registrations are removed is accurate.                                                                                          |
| 9    | Inspect `/admin/events/add-event` directly as the signed-in role.                                                                                                                                                   | Route loads and has name/date/time/description/location-required controls and optional background-check checkbox; it posts to the same event API and routes to `/volunteers/registration?success=true` after success. Location creation remains supported in-place. Document actual access, not invented edit/list/delete functionality. |

## Cleanup

- Use approved cleanup reset only. Remove attendance/event-hour/registration rows before the event, then remove only disposable locations not shared/referenced.
- Restore request state and browser dialogs. Block execution if location cleanup or the registration/attendance fixture cannot be guaranteed.

## Known limitations

- Location edit/delete controls are unavailable in both event UI paths; retention or deletion behavior requires product clarification and an approved cleanup procedure.
- Event POST/PATCH source is thin and UI required fields are the primary validation evidence. API only offers 201/500-style outcomes in source, not a detailed validation contract.
