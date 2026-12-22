# Minor practice coverage and rotation

Updated December 22, 2026. Every full minor practice test contains 46 unique questions from the 281-question bank. Single-section drills retain their selected-section scope.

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
- An early failure can stop before all subjects are presented; the generated 46-question plan still covers them, and the remaining questions stay due. With progress retained, every bank question is presented within at most 281 new kiosk starts, even if each start shows only its first question. Normal completed attempts advance substantially faster.
- Rotation is saved in the existing browser-local progress record. Reload and resume preserve the queue; resuming does not draw a new test or consume another set of subject allocations. History and missed-answer records are preserved. Resetting saved history also resets rotation. If storage is unavailable, rotation works in memory until the page closes.
- Retired IDs map to retained equivalents and newly added bank IDs join the due queue. A new cycle starts only when a new test is generated after the queue is empty; rerendering a completed cycle does not reset it.

## Code and validation

[minor-selection.js](../js/minor-selection.js) contains the coverage pools, slot matching and due queue. [app.js](../js/app.js) persists selection state and records kiosk/paper presentation. The pools match [subject-coverage.json](subject-coverage.json).

## Checks with the 281-question bank

- Generated all 6,182 combinations of first question and allocation offset. Each had 46 different IDs and all 29 subject and supplemental assignments in the first 29 positions, including both BAC and sale topics across the full test.
- Generated 1,000 minor and 1,000 adult exams through the application’s selection and answer-shuffling functions. All 281 questions appeared. Checked the 25-question signs drill, 32 sample adaptations and full-bank practice as well.
- Completed rotations presenting only the first 1, 9, 38 or 46 questions per attempt. The saved queue excluded only presented IDs. Showing only the first question took exactly 281 starts.
