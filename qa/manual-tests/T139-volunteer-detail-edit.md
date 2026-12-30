# T139 — Volunteer detail edit and hard-delete safety

| Field      | Value                                                   |
| ---------- | ------------------------------------------------------- |
| Test ID    | T139                                                    |
| Feature ID | F13                                                     |
| Name       | Edit fictional volunteer details and verify persistence |

## Preconditions

- Stage is deployed; signed-in ADMIN or SUPER_ADMIN.
- Required role: `ADMIN` or `SUPER_ADMIN`.
- Use a dedicated disposable fictional volunteer, never a shared QA login/account or client record. A controlled inbox is needed only if provisioning through Luis/T8/T15.
- Execution of hard-delete is blocked until approved cleanup and dependency handling are available.

## Test data

- Identity: first `QA T139`, middle `Q`, last `Volunteer <RUN_ID>`, email `qa-t139-<RUN_ID>@example.invalid`, phone `5550100139`, address `139 QA Test Way`, city `Test City`, state `TX`, ZIP `75039`.
- Work/education: business/school `QA T139 Original School`, reference `QA T139 Original Reference`.
- Preferences/skills: preference `No preference`, roles `Mentoring, Data Entry`, availability `Weekday, Weekend`, locations `Test City, Remote`, preferred events `QA T139 Event`, US citizen `false`, driver's license `true`, reliable transport `true`, Spanish `false`.
- Compliance: application completed `false`, application status `PENDING`, registered `false`, background check `false`, code of ethics `false`, abuse/neglect `false`, personnel policy `false`, orientation `false`, training `false`.
- Updated identity: first `QA T139 Updated`, middle `U`, last `Volunteer <RUN_ID>`, email `qa-t139-updated-<RUN_ID>@example.invalid`, phone `5550101400`, address `140 QA Updated Way`, city `Updated City`, state `OK`, ZIP `73001`.
- Updated work/education: `QA T139 Updated School`, `QA T139 Updated Reference`.
- Updated preferences/skills: preference `Tutoring`, roles `Tutoring, Check-In`, availability `Evening, Weekend`, locations `Updated City, Remote`, preferred events `QA T139 Updated Event`, US citizen `true`, driver's license `false`, reliable transport `true`, Spanish `true`.
- Updated compliance: application completed `true`, application status `APPROVED`, registered `true`, background check `true`, code of ethics `true`, abuse/neglect `true`, personnel policy `true`, orientation `true`, training `true`.

## Steps

| Step | Action                                                                                                                                     | Expected result                                                                                                                                              |
| ---- | ------------------------------------------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| 1    | Open **Volunteers** → **Volunteers List**, open the dedicated volunteer detail, and record all baseline values.                            | Detail loads `/admin/volunteer/[id]` with Personal, Work/Education, Preferences & Skills, and Compliance sections.                                           |
| 2    | Independently clear First Name and Last Name, leave Email blank or use invalid email text, and clear Phone; submit each negative scenario. | UI required/email validation prevents Save and no update request changes persisted values. Restore the baseline between scenarios.                           |
| 3    | Apply all updated personal/contact, work/education, preference/skill, and compliance values above. Save and reload.                        | Updated values persist and unrelated fields/dateSubmitted remain unchanged unless explicitly changed; array fields persist as comma-separated source values. |
| 4    | Change one updated field unsaved and select **Cancel**. Reopen detail.                                                                     | Unsaved change is discarded and the last saved values remain.                                                                                                |
| 5    | Verify application status, registered, compliance checkboxes, and representative array fields after reload.                                | Values match the updated fixture and API PATCH booleans/arrays are persisted; no unrelated field is changed.                                                 |

## Destructive hard-delete scenario: separate and blocked

| Step | Action                                                                                                           | Expected result                                                                                                                                                                                                                           |
| ---- | ---------------------------------------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| D1   | After approved dependency analysis, open the disposable volunteer detail and select Delete. Cancel confirmation. | Volunteer remains and no related record changes.                                                                                                                                                                                          |
| D2   | If approved cleanup exists, confirm Delete.                                                                      | `DELETE /api/admin/volunteer/[id]` hard-deletes the volunteer row and redirects to `/admin/volunteer`; related Prisma records without cascade may block deletion or require dependency cleanup. Record exact 404/500/constraint behavior. |
| D3   | Verify approved cleanup removed or isolated only disposable related records.                                     | No shared account, Person, login User, application, registration, attendance, emergency contact, or client dependency is lost.                                                                                                            |

## Cleanup

- For normal edit testing, restore all original values, verify after reload, and log out.
- Do not run hard-delete unless approved cleanup and dependency handling are available. If delete succeeds, use approved cleanup rather than guessing at User/Person/Application relations.
- Remove only the dedicated fixture; preserve shared QA accounts.

## Known limitations

- T024 owns read-only list/detail smoke. Luis owns broader volunteer workflows; T139 is reconciliation of volunteer-detail editing and destructive behavior.
- Source PATCH supports first/last/middle/email/phone/address/city/state/ZIP/work/preferences/skills/compliance; UI required fields and HTML email validation are the primary blank/format checks. Server route catches some constraints but does not enforce all UI validation consistently.
