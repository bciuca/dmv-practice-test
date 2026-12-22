# Minor practice coverage and rotation

Updated December 22, 2026. Every full minor practice test contains 46 unique questions from the existing 240-question, handbook-verified bank. Single-section drills retain their selected-section scope. No layout, styling, questions, answers or handbook maps changed.

## Per-test allocation

| Coverage | Questions |
| --- | ---: |
| One distinct question for each historical subject | 23 |
| Second question for the historical BAC / vehicle-sale category | 1 |
| Second questions for 16 of the other 22 historical subjects | 16 |
| Minor phone rules | 1 |
| Permit practice requirements | 1 |
| Provisional limits and documented exceptions | 1 |
| Teen responsibilities | 1 |
| Address, registration and ownership duties | 1 |
| Enforcement, traffic-stop rights and reexamination | 1 |
| **Total** | **46** |

Each historical subject gets one or two distinct assigned questions. The second-question slots rotate evenly: over 22 newly generated tests, each of the 22 rotating subjects receives 38 slots (22 first questions and 16 second questions). The BAC / vehicle-sale category always gets both components. These are editorial study choices using the [23-area crosswalk](SUBJECT_COVERAGE.md), not a claimed current DMV exam blueprint.

Question pools overlap, but a matching step assigns each question to only one slot. A question about a truck cannot count as several distinct assigned questions. Four minor-specific strands plus the two administrative pools supplement the old categories without omitting current handbook requirements.

## Randomness and eventual presentation

- At the beginning of a rotation cycle, shuffle the full bank into a saved due queue. Prefer questions still due when filling subject slots.
- Force the oldest due question into the next test and place it first. The first question therefore varies across the shuffled cycle and guarantees progress even if the student ends every attempt immediately after its first question appears.
- The first 29 positions include one question from every historical subject and all six current-rule slots. Their order shuffles after the first due item. The other 17 positions shuffle too. Every subject is presented before the earliest passing cutoff of 38 correct answers.
- Answer choices continue using balanced, randomized A/B/C positions. There are no repeated question IDs within a test. Small required pools can repeat across tests while other areas finish their rotation.
- In kiosk mode, remove an ID from the due queue only when its question is rendered. Merely selecting it for a test does not retire it. Unreached questions after early pass/fail or exit remain due; revisiting the same question is idempotent.
- In paper mode, the rendered sheet presents all 46 questions, so all 46 are removed from the due queue. Presentation does not imply that a student answered or mastered the question.
- An early failure can stop before all subjects are presented; the generated 46-question plan still covers them, and the remaining questions stay due. With progress retained, every bank question is presented within at most 240 new kiosk starts, even if each start shows only its first question. Normal completed attempts advance substantially faster.
- Rotation is saved in the existing browser-local progress record. Reload and resume preserve the queue; resuming does not draw a new test or consume another set of subject allocations. History and missed-answer records are preserved. Resetting saved history also resets rotation. If storage is unavailable, rotation works in memory until the page closes.
- Retired IDs map to retained equivalents and newly added bank IDs join the due queue. A new cycle starts only when a new test is generated after the queue is empty; rerendering a completed cycle does not reset it.

## Code and validation

[minor-selection.js](../js/minor-selection.js) contains the coverage pools, slot matching and due queue. [app.js](../js/app.js) persists selection state and records kiosk/paper presentation. The pools were checked against [subject-coverage.json](subject-coverage.json); the question-bank hash remains unchanged.

Direct behavior checks, without adding unit-test files:

- Checked all 240 possible next-due questions at all 22 allocation offsets: **5,280 feasible complete exams**, each with 46 unique IDs, all 23 historical subjects, all six current-rule slots, both BAC/sale components, and complete first-29 coverage.
- Ran 40 full rotation cycles; all 240 questions appeared in 12–13 completed tests per simulated cycle. This is an observed result, not a fixed promised cycle length.
- Completed full-bank rotation when only the first 1, 9 or 38 questions were presented per attempt. One-question attempts required exactly 240 starts. Fixed random sources of 0 and almost 1 also completed coverage.
- Verified equal subject allocations over 22 generations, malformed/stale/new-ID state handling, repeated presentation, JSON persistence/reload, history preservation, and no mutation of question content.
- Generated 1,000 minor and 1,000 adult exams through the app's actual selection functions. Checked answer shuffling and unchanged adult/drill behavior.
- Browser verification is recorded after checking the live local preview. HTML changes are limited to loading the selector script and refreshing the app-script cache URL; CSS and page structure remain unchanged.
