# Handbook and teaching-material audit

Reviewed December 22, 2026. The bank contains **276 questions**: 66 additions, 70 existing questions with corrected wording, choices, or explanations, and 36 existing handbook maps corrected. The latter groups overlap: 96 existing questions changed in content or reference. These counts do not mean 96 previously keyed answers were wrong.

## Sources and method

- **Answer authority:** the [current DMV handbook PDF](https://www.dmv.ca.gov/portal/file/california-driver-handbook-pdf/), DL 600 revision 6/2025. A fresh download was byte-identical to [our bundled PDF](../assets/california-driver-handbook.pdf). SHA-256: `b29cbf3566b0886e208cdea6aa8eb82af96db61ed72a8b965d7ff4843016fefd`.
- **Coverage checklist:** DMV's [Driver Education Lesson Plan, OL 236](https://www.dmv.ca.gov/portal/file/driver-education-lesson-plan-pdf/), revision 1/2020, including all fifteen topic areas and their subtopics.
- **Additional coverage checklist:** the [DMV instructional-video catalog](https://www.dmv.ca.gov/portal/driver-education-and-safety/educational-materials/videos-2/): vehicle safety, scanning, signs, lanes, speed, intersections, signaling, merging, turns, right-of-way, parking, following distance, headlights, emergency signals, vulnerable road users, trucks, and traffic stops. This was a topic-catalog review, not a transcript review of every video.
- **Public examples:** the [DMV sample-test hub](https://www.dmv.ca.gov/portal/driver-education-and-safety/educational-materials/sample-driver-license-dl-knowledge-tests/). The bank retains 37 adaptations, labeled separately from original questions.

Three review workers divided the original 210 questions and independently checked the 66 additions. Review covered each prompt, all three alternatives, the keyed answer, the explanation, and the cited handbook context. Integration resolved ambiguous alternatives, unsupported clauses, and omitted conditions. Exact-text matching supports the review; it does not establish that an answer is semantically correct by itself. Sign and hand-signal questions also received visual review.

Every question has a handbook section URL and an in-app PDF reference. The ledgers record the final answer, supporting handbook excerpts, review findings, and whether content or its reference changed. Each ledger includes the bank-file hash so later edits can be distinguished from this reviewed version.

| Question IDs | Evidence ledger |
| --- | --- |
| ca-001–ca-100 | [001-100.json](001-100.json) |
| ca-101–ca-200 | [101-200.json](101-200.json) |
| ca-201–ca-276 | [201-276.json](201-276.json) |

## Teaching-topic crosswalk

Pages below are the handbook's printed page numbers. IDs are examples of coverage, not exhaustive lists. Course topics extend beyond the Class C handbook; only their handbook-supported portions became questions.

| OL 236 area | Handbook overlap and example questions |
| --- | --- |
| I. Driving responsibility | Stops, yielding, parking, securing cargo: pp. 27, 33–40, 52; ca-011, ca-093, ca-211–216. |
| II. The driver | Fatigue, medication, night vision, distraction: pp. 9, 59, 71–72; ca-221, ca-222, ca-247, ca-134. |
| III. Natural forces | Hills, traction, hydroplaning, stopping distance: pp. 27, 59–62; ca-087, ca-112, ca-248–250. |
| IV. Signs, signals, markings | Signal meanings, signs, lane lines, hand signals: pp. 10, 13–17, 33–38; ca-070, ca-148, ca-238, ca-265–267. |
| V. Vehicle Code and road rules | Teen licensing, turns, parking, ownership, liability: pp. 3–5, 18–31, 76–79; ca-233–235, ca-256–257, ca-260–264. |
| VI. Collision causes and prevention | Blind spots, space, paired hazards, collision reports: pp. 57–59, 68, 76–78; ca-217, ca-245–246, ca-271, ca-198. |
| VII. Urban and rural driving | Passing, merging, exits, roundabouts, weather: pp. 23–25, 40, 60–64; ca-226–231, ca-236–237, ca-249–252, ca-272. |
| VIII. Vehicle systems | Brakes, tires, seat belts, air bags, emergency signals: pp. 12, 61, 65–69; ca-121, ca-154–155, ca-218–220, ca-253. |
| IX. Pedestrians | Crosswalks, blind pedestrians, animals: pp. 35, 39–42, 46, 77; ca-169–172, ca-179–180, ca-238. |
| X. Alcohol and drugs | Impairment, BAC, medicines, testing and refusal: pp. 72–75; ca-135–138, ca-205–209, ca-222. |
| XI. Motorcycle safety | Sharing lanes and following space: pp. 44, 57; ca-033, ca-176. |
| XII. Teen risk perception | Phone use, supervised practice, provisional restrictions: pp. 3–4, 55, 71; ca-130–134, ca-141, ca-202, ca-261–264. |
| XIII. Substance abuse | Under-21 rules, drug impairment and consequences: pp. 72–75; ca-135, ca-138, ca-205–209. |
| XIV. Driving inexperience | Permit validation, supervision, training and licensing limits: pp. 3–5; ca-130–133, ca-260–263. |
| XV. Road rage | Handbook-supported conduct: horn restraint, tailgating response and avoiding weaving; pp. 11, 15, 57; ca-031, ca-038, ca-275. |

## Corrections and limits

- Restored qualifications for railroad speed, turning lanes, towing lanes, disabled parking, permit supervision, and alcohol-related scenarios.
- Replaced a less-than-three-foot bicycle-passing exception with the handbook's instruction to wait until three feet is available. Replaced unsupported motorcycle stopping and sign-identification claims.
- Narrowed questions that depended on legal details outside this handbook. The move-over question tests the emergency-vehicle rule the handbook actually states. The HOV question tests markings and posted occupancy requirements. The under-21 transport question tests the handbook's explicit employment exception.
- Extended references to include governing rules and exceptions. All 276 questions have maps: 257 text references and 19 diagram references.
- Did not turn curriculum-only automobile history, eye anatomy, detailed mechanics, physics formulas, substance physiology, old statistics, or motorcycle-riding instruction into Class C questions without handbook support. No paid A–Z wording was imported.
- This is a coverage audit, not access to DMV's live question bank or an official exam blueprint. Existing practice lengths and editorial topic weights remain unchanged.
- Layout, CSS, images, and page structure remain unchanged. Count labels, content cache URLs, and the saved-session content revision were updated; completed history and missed-question IDs remain usable.

## Validation

Validation results are recorded in [CONTENT_REVIEW.md](../CONTENT_REVIEW.md). No unit tests were added.
