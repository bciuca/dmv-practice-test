/* ==========================================================================
   California DMV Class C Knowledge Test — Question Bank
   Copyright (c) 2026 bciuca
   SPDX-License-Identifier: CC-BY-NC-SA-4.0 OR LicenseRef-Commercial
   Dual-licensed: Non-commercial use under CC BY-NC-SA 4.0 (see LICENSE).
   Commercial/business use (including driving schools) requires a separate paid license.
   Grounded in:
   - Current California DMV public sample Class C tests (Tests 1-4, adapted)
   - California Driver's Handbook, DL 600 (rev 6.2025)
   Note: Non-commercial educational study use; see NOTICE and THIRD_PARTY_LICENSES.md.
   Reviewed 2026-12-22. New scenarios use the handbook and DMV public sample style.
   Format: 3 choices (A, B, C). Curriculum quotas are editorial study targets.
   ========================================================================== */

window.DMV_QUESTIONS = [
  {
    id: "ca-001",
    officialSample: true,
    category: "Rules of the Road",
    prompt: "A car ahead is turning left. When may you pass it on the right?",
    choices: [
      "When you can pass safely without leaving the roadway.",
      "When the unpaved shoulder is wide enough.",
      "When you can leave the road without slowing."
    ],
    correctIndex: 0,
    explanation: "You may pass a left-turning vehicle on the right if it is safe. Stay on the paved or main-traveled part of the road, even if the shoulder is wide.",
    source: "DMV public sample 1 (adapted) · Handbook p. 25",
    curriculumArea: "lanes-passing",
    studyTopic: "ca-001",
    sourceUrl: "https://www.dmv.ca.gov/portal/driver-education-and-safety/educational-materials/sample-driver-license-dl-knowledge-tests/sample-class-c-drivers-written-test-1/",
    reviewedOn: "2026-12-22",
    handbookSourceUrl: "https://www.dmv.ca.gov/portal/handbook/california-driver-handbook/navigating-the-roads/"
  },
  {
    id: "ca-002",
    officialSample: true,
    category: "Parking & Speed Limits",
    prompt: "You are within 100 feet of a railroad crossing with no gates, signals or flagger. You cannot see 400 feet down the tracks in both directions. What is the speed limit?",
    choices: [
      "15 mph.",
      "20 mph.",
      "25 mph."
    ],
    correctIndex: 0,
    explanation: "The limit is 15 mph within 100 feet of an uncontrolled crossing if you cannot see the tracks for 400 feet in both directions.",
    source: "DMV public sample 1 (adapted) · Handbook p. 51",
    curriculumArea: "speed-parking",
    studyTopic: "ca-002",
    sourceUrl: "https://www.dmv.ca.gov/portal/driver-education-and-safety/educational-materials/sample-driver-license-dl-knowledge-tests/sample-class-c-drivers-written-test-1/",
    reviewedOn: "2026-12-22",
    handbookSourceUrl: "https://www.dmv.ca.gov/portal/handbook/california-driver-handbook/laws-and-rules-of-the-road-cont1/"
  },
  {
    id: "ca-003",
    officialSample: false,
    category: "Parking & Speed Limits",
    prompt: "You parallel park on a level street. What is the farthest your tires may be from the curb?",
    choices: [
      "12 inches.",
      "18 inches.",
      "24 inches."
    ],
    correctIndex: 1,
    explanation: "Pull alongside the vehicle ahead of the space and back in. Finish parallel to the curb with your tires no more than 18 inches away.",
    source: "CA Driver’s Handbook (rev. 6/2025) · p. 26",
    curriculumArea: "speed-parking",
    studyTopic: "ca-003",
    sourceUrl: "https://www.dmv.ca.gov/portal/handbook/california-driver-handbook/navigating-the-roads-cont1/",
    reviewedOn: "2026-12-22",
    handbookSourceUrl: "https://www.dmv.ca.gov/portal/handbook/california-driver-handbook/navigating-the-roads-cont1/"
  },
  {
    id: "ca-004",
    officialSample: true,
    category: "Safe Driving & Sharing the Road",
    prompt: "Traffic on the freeway is moving steadily below the speed limit. How fast should you be going as you merge?",
    choices: [
      "At or near the speed of traffic.",
      "About 10 mph slower than traffic.",
      "At the posted freeway speed limit."
    ],
    correctIndex: 0,
    explanation: "Use the acceleration lane to get close to the speed of freeway traffic. Stay within the posted limit and slow down if conditions require it.",
    source: "DMV public sample 1 (adapted) · Handbook p. 23",
    curriculumArea: "lanes-passing",
    studyTopic: "ca-004",
    sourceUrl: "https://www.dmv.ca.gov/portal/driver-education-and-safety/educational-materials/sample-driver-license-dl-knowledge-tests/sample-class-c-drivers-written-test-1/",
    reviewedOn: "2026-12-22",
    handbookSourceUrl: "https://www.dmv.ca.gov/portal/handbook/california-driver-handbook/navigating-the-roads/"
  },
  {
    id: "ca-005",
    officialSample: false,
    category: "Safe Driving & Sharing the Road",
    prompt: "To spot hazards in time to react, how far ahead should you scan the road at a minimum?",
    choices: [
      "2 seconds.",
      "5 seconds.",
      "10 seconds."
    ],
    correctIndex: 2,
    explanation: "Keep your eyes moving and look at least 10 seconds ahead. This gives you time to respond without making a last-minute move.",
    source: "CA Driver’s Handbook (rev. 6/2025) · p. 57",
    curriculumArea: "safe-driving",
    studyTopic: "ca-005",
    sourceUrl: "https://www.dmv.ca.gov/portal/handbook/california-driver-handbook/safe-driving/",
    reviewedOn: "2026-12-22",
    handbookSourceUrl: "https://www.dmv.ca.gov/portal/handbook/california-driver-handbook/safe-driving/"
  },
  {
    id: "ca-006",
    officialSample: false,
    category: "Right-of-Way & Turns",
    prompt: "How far before a turn should you start signaling at a minimum?",
    choices: [
      "50 feet.",
      "75 feet.",
      "100 feet."
    ],
    correctIndex: 2,
    explanation: "Signal at least 100 feet before a turn. Check for pedestrians, bicycles and motorcycles before turning. Cancel your signal afterward.",
    source: "CA Driver’s Handbook (rev. 6/2025) · p. 11",
    curriculumArea: "right-of-way",
    studyTopic: "ca-006",
    sourceUrl: "https://www.dmv.ca.gov/portal/handbook/california-driver-handbook/introduction-to-driving/",
    reviewedOn: "2026-12-22",
    handbookSourceUrl: "https://www.dmv.ca.gov/portal/handbook/california-driver-handbook/introduction-to-driving/"
  },
  {
    id: "ca-007",
    officialSample: true,
    category: "Safe Driving & Sharing the Road",
    prompt: "You are following a large truck and cannot see its side mirrors. What should you do?",
    choices: [
      "Drop back until you can see its mirrors.",
      "Move closer so the driver can see you.",
      "Stay close to the right rear of the truck."
    ],
    correctIndex: 0,
    explanation: "Trucks have large blind spots. If you cannot see the truck’s side mirrors, the driver cannot see you. Leave enough space to see the road ahead.",
    source: "DMV public sample 2 (adapted) · Handbook p. 42",
    curriculumArea: "sharing-road",
    studyTopic: "ca-007",
    sourceUrl: "https://www.dmv.ca.gov/portal/driver-education-and-safety/educational-materials/sample-driver-license-dl-knowledge-tests/sample-class-c-written-test-2/",
    reviewedOn: "2026-12-22",
    handbookSourceUrl: "https://www.dmv.ca.gov/portal/handbook/california-driver-handbook/laws-and-rules-of-the-road-cont1/"
  },
  {
    id: "ca-008",
    officialSample: false,
    category: "Rules of the Road",
    prompt: "You hit a parked car and cannot find its owner. After attaching a note with your name, address and phone number, what else must you do?",
    choices: [
      "Wait for the owner to contact you.",
      "Report it only for damage over $1,000.",
      "Report it to law enforcement."
    ],
    correctIndex: 2,
    explanation: "If you hit a parked vehicle or other property, try to find the owner. If you cannot, securely attach a note with your name, phone number and address. Report the collision to law enforcement even if the damage is minor.",
    source: "CA Driver’s Handbook (rev. 6/2025) · p. 77",
    curriculumArea: "insurance-collisions",
    studyTopic: "ca-008",
    sourceUrl: "https://www.dmv.ca.gov/portal/handbook/california-driver-handbook/financial-responsibility-insurance-requirements-and-collisions/",
    reviewedOn: "2026-12-22",
    handbookSourceUrl: "https://www.dmv.ca.gov/portal/handbook/california-driver-handbook/financial-responsibility-insurance-requirements-and-collisions/"
  },
  {
    id: "ca-009",
    officialSample: false,
    category: "Rules of the Road",
    prompt: "Unless otherwise posted, what is the speed limit in a business or residential district?",
    choices: [
      "20 mph.",
      "25 mph.",
      "30 mph."
    ],
    correctIndex: 1,
    explanation: "The usual limit in a residential or business district is 25 mph. Follow posted speed limits.",
    source: "CA Driver’s Handbook (rev. 6/2025) · p. 52",
    curriculumArea: "speed-parking",
    studyTopic: "ca-009",
    sourceUrl: "https://www.dmv.ca.gov/portal/handbook/california-driver-handbook/laws-and-rules-of-the-road-cont1/",
    reviewedOn: "2026-12-22",
    handbookSourceUrl: "https://www.dmv.ca.gov/portal/handbook/california-driver-handbook/laws-and-rules-of-the-road-cont1/"
  },
  {
    id: "ca-011",
    officialSample: false,
    category: "Parking & Speed Limits",
    prompt: "You park facing uphill on the right side of a two-way street with no curb. Which way should you point your front wheels?",
    choices: [
      "Toward the center of the street.",
      "Toward the right edge of the road.",
      "Straight ahead along the shoulder."
    ],
    correctIndex: 1,
    explanation: "Without a curb, turn the front wheels to the right whether you face uphill or downhill. If the brakes fail, the vehicle will roll away from traffic.",
    source: "CA Driver’s Handbook (rev. 6/2025) · p. 27",
    curriculumArea: "speed-parking",
    studyTopic: "ca-011",
    sourceUrl: "https://www.dmv.ca.gov/portal/handbook/california-driver-handbook/navigating-the-roads-cont1/",
    reviewedOn: "2026-12-22",
    handbookSourceUrl: "https://www.dmv.ca.gov/portal/handbook/california-driver-handbook/navigating-the-roads-cont1/"
  },
  {
    id: "ca-013",
    officialSample: true,
    category: "Right-of-Way & Turns",
    prompt: "You turn left from a three-lane one-way street onto another one-way street. With no special signs or arrows, where should you start?",
    choices: [
      "In the middle lane.",
      "In the far-left lane.",
      "In any of the three lanes."
    ],
    correctIndex: 1,
    explanation: "Begin in the far-left lane. If the new street has three or more lanes in your direction, you may finish in any open lane when safe.",
    source: "DMV public sample 2 (adapted) · Handbook p. 22",
    curriculumArea: "lanes-passing",
    studyTopic: "ca-013",
    sourceUrl: "https://www.dmv.ca.gov/portal/driver-education-and-safety/educational-materials/sample-driver-license-dl-knowledge-tests/sample-class-c-written-test-2/",
    reviewedOn: "2026-12-22",
    handbookSourceUrl: "https://www.dmv.ca.gov/portal/handbook/california-driver-handbook/navigating-the-roads/"
  },
  {
    id: "ca-014",
    officialSample: true,
    category: "Safe Driving & Sharing the Road",
    prompt: "Which collision must you report to DMV on an SR 1 form?",
    choices: [
      "A collision with $900 in damage and no injuries.",
      "A collision with $500 in damage and a minor injury.",
      "A collision with $750 in damage and no injuries."
    ],
    correctIndex: 1,
    explanation: "Each driver or their representative must file an SR 1 within 10 days if property damage exceeds $1,000 or anyone is injured or killed. Even a slight injury counts, regardless of who caused the collision.",
    source: "DMV public sample 2 (adapted) · Handbook p. 78",
    curriculumArea: "insurance-collisions",
    studyTopic: "ca-014",
    sourceUrl: "https://www.dmv.ca.gov/portal/driver-education-and-safety/educational-materials/sample-driver-license-dl-knowledge-tests/sample-class-c-written-test-2/",
    reviewedOn: "2026-12-22",
    handbookSourceUrl: "https://www.dmv.ca.gov/portal/handbook/california-driver-handbook/financial-responsibility-insurance-requirements-and-collisions/"
  },
  {
    id: "ca-015",
    officialSample: true,
    category: "Safe Driving & Sharing the Road",
    prompt: "After a long spell of hot, dry weather, when is pavement especially slippery during a rainstorm?",
    choices: [
      "When the rain first starts.",
      "After several hours of rain.",
      "Just as the rain starts to let up."
    ],
    correctIndex: 0,
    explanation: "Slow down at the first sign of rain. Oil and dust that collected on the road during dry weather have yet to wash away.",
    source: "DMV public sample 2 (adapted) · Handbook p. 61",
    curriculumArea: "safe-driving",
    studyTopic: "ca-015",
    sourceUrl: "https://www.dmv.ca.gov/portal/driver-education-and-safety/educational-materials/sample-driver-license-dl-knowledge-tests/sample-class-c-written-test-2/",
    reviewedOn: "2026-12-22",
    handbookSourceUrl: "https://www.dmv.ca.gov/portal/handbook/california-driver-handbook/safe-driving/"
  },
  {
    id: "ca-016",
    officialSample: true,
    category: "Rules of the Road",
    prompt: "What does a red curb mean for someone driving a passenger car?",
    choices: [
      "No stopping, standing or parking.",
      "Stop only to pick up a passenger.",
      "Stop only to load or unload goods."
    ],
    correctIndex: 0,
    explanation: "At a red curb, you may not stop, stand or park. A bus may stop in a red zone marked for buses only.",
    source: "DMV public sample 3 (adapted) · Handbook p. 28",
    curriculumArea: "speed-parking",
    studyTopic: "ca-016",
    sourceUrl: "https://www.dmv.ca.gov/portal/driver-education-and-safety/educational-materials/sample-driver-license-dl-knowledge-tests/sample-class-c-drivers-written-test-3/",
    reviewedOn: "2026-12-22",
    handbookSourceUrl: "https://www.dmv.ca.gov/portal/handbook/california-driver-handbook/navigating-the-roads-cont1/"
  },
  {
    id: "ca-017",
    officialSample: true,
    bankRef: "CV-26-017",
    category: "Rules of the Road",
    prompt: "Which action requires you to notify DMV within five days?",
    choices: [
      "Selling your vehicle.",
      "Buying a used car.",
      "Changing your address."
    ],
    correctIndex: 0,
    explanation: "When you sell your vehicle, submit a Notice of Transfer and Release of Liability to DMV within five days.",
    source: "DMV public sample 1 (adapted) · Handbook p. 79",
    curriculumArea: "safe-driving",
    studyTopic: "ca-017",
    sourceUrl: "https://www.dmv.ca.gov/portal/driver-education-and-safety/educational-materials/sample-driver-license-dl-knowledge-tests/sample-class-c-drivers-written-test-1/",
    reviewedOn: "2026-12-22",
    handbookSourceUrl: "https://www.dmv.ca.gov/portal/handbook/california-driver-handbook/vehicle-registration-requirements/"
  },
  {
    id: "ca-018",
    officialSample: true,
    category: "Signs & Signals",
    prompt: "Two sets of solid double yellow lines are at least two feet apart. What do they mark?",
    choices: [
      "A center lane for left turns.",
      "A barrier between lanes.",
      "A lane for passing slow traffic."
    ],
    correctIndex: 1,
    explanation: "Treat the two sets of lines as a barrier. Do not drive on or across it, even for a left turn or U-turn. Cross only at a designated opening.",
    source: "DMV public sample 3 (adapted) · Handbook p. 13",
    curriculumArea: "signs-signals",
    studyTopic: "ca-018",
    sourceUrl: "https://www.dmv.ca.gov/portal/driver-education-and-safety/educational-materials/sample-driver-license-dl-knowledge-tests/sample-class-c-drivers-written-test-3/",
    reviewedOn: "2026-12-22",
    handbookSourceUrl: "https://www.dmv.ca.gov/portal/handbook/california-driver-handbook/navigating-the-roads/"
  },
  {
    id: "ca-020",
    officialSample: true,
    category: "Parking & Speed Limits",
    prompt: "The freeway speed limit is 65 mph. Other drivers are going 70 mph. Under ideal conditions, what is the fastest you may legally drive?",
    choices: [
      "70 mph.",
      "75 mph.",
      "65 mph."
    ],
    correctIndex: 2,
    explanation: "Under ideal conditions, the posted speed limit is the legal maximum. You may not exceed it even if other drivers are speeding.",
    source: "DMV public sample 3 (adapted) · Handbook p. 67",
    curriculumArea: "speed-parking",
    studyTopic: "ca-020",
    sourceUrl: "https://www.dmv.ca.gov/portal/driver-education-and-safety/educational-materials/sample-driver-license-dl-knowledge-tests/sample-class-c-drivers-written-test-3/",
    reviewedOn: "2026-12-22",
    handbookSourceUrl: "https://www.dmv.ca.gov/portal/handbook/california-driver-handbook/safe-driving-cont2/"
  },
  {
    id: "ca-021",
    officialSample: false,
    category: "Parking & Speed Limits",
    prompt: "Where is parking prohibited even if there is no posted sign?",
    choices: [
      "On an unmarked crosswalk.",
      "At a green curb within its time limit.",
      "In a marked space at a paid meter."
    ],
    correctIndex: 0,
    explanation: "Keep marked and unmarked crosswalks clear. On the approach to a crosswalk, leave at least 20 feet, or 15 feet where there is a curb extension.",
    source: "CA Driver’s Handbook (rev. 6/2025) · p. 28",
    curriculumArea: "speed-parking",
    studyTopic: "ca-021",
    sourceUrl: "https://www.dmv.ca.gov/portal/handbook/california-driver-handbook/navigating-the-roads-cont1/",
    reviewedOn: "2026-12-22",
    handbookSourceUrl: "https://www.dmv.ca.gov/portal/handbook/california-driver-handbook/navigating-the-roads-cont1/"
  },
  {
    id: "ca-022",
    officialSample: true,
    category: "Safe Driving & Sharing the Road",
    prompt: "An adult driver gets a nonemergency call and has no hands-free device. What should the driver do?",
    choices: [
      "Let the call go to voicemail.",
      "Answer at a red light.",
      "Pick up the phone for a brief call."
    ],
    correctIndex: 0,
    explanation: "Let the call go to voicemail and pull safely off the road before calling back. Drivers under 18 may not answer calls or send or reply to texts while driving. They may call for emergency assistance.",
    source: "DMV public sample 3 (adapted) · Handbook p. 70",
    curriculumArea: "safe-driving",
    studyTopic: "ca-022",
    sourceUrl: "https://www.dmv.ca.gov/portal/driver-education-and-safety/educational-materials/sample-driver-license-dl-knowledge-tests/sample-class-c-drivers-written-test-3/",
    reviewedOn: "2026-12-22",
    handbookSourceUrl: "https://www.dmv.ca.gov/portal/handbook/california-driver-handbook/safe-driving-cont2/"
  },
  {
    id: "ca-023",
    officialSample: true,
    category: "Safe Driving & Sharing the Road",
    prompt: "Your light turns green, but there is no room for your car beyond the intersection. What should you do?",
    choices: [
      "Wait until there is room to cross completely.",
      "Enter the intersection and wait for a gap.",
      "Follow the car ahead as soon as it moves."
    ],
    correctIndex: 0,
    explanation: "Wait behind the limit line until there is room on the far side for your entire vehicle. A green light does not allow you to block the intersection.",
    source: "DMV public sample 3 (adapted) · Handbook p. 39",
    curriculumArea: "right-of-way",
    studyTopic: "ca-023",
    sourceUrl: "https://www.dmv.ca.gov/portal/driver-education-and-safety/educational-materials/sample-driver-license-dl-knowledge-tests/sample-class-c-drivers-written-test-3/",
    reviewedOn: "2026-12-22",
    handbookSourceUrl: "https://www.dmv.ca.gov/portal/handbook/california-driver-handbook/laws-and-rules-of-the-road/"
  },
  {
    id: "ca-024",
    officialSample: true,
    category: "Right-of-Way & Turns",
    prompt: "You turn right from one two-way street onto another. Unless signs or markings direct you otherwise, where should you finish your turn?",
    choices: [
      "In the far-right lane.",
      "In any available lane.",
      "In the lane nearest the center line."
    ],
    correctIndex: 0,
    explanation: "Finish in the lane closest to the right edge of the road. Avoid swinging wide into another lane.",
    source: "DMV public sample 3 (adapted) · Handbook p. 18",
    curriculumArea: "right-of-way",
    studyTopic: "ca-024",
    sourceUrl: "https://www.dmv.ca.gov/portal/driver-education-and-safety/educational-materials/sample-driver-license-dl-knowledge-tests/sample-class-c-drivers-written-test-3/",
    reviewedOn: "2026-12-22",
    handbookSourceUrl: "https://www.dmv.ca.gov/portal/handbook/california-driver-handbook/navigating-the-roads/"
  },
  {
    id: "ca-025",
    officialSample: true,
    category: "Rules of the Road",
    prompt: "When must you follow a school crossing guard’s directions?",
    choices: [
      "At all times.",
      "Only during school hours.",
      "Only when children are crossing."
    ],
    correctIndex: 0,
    explanation: "Follow the guard’s traffic directions at all times, even if you cannot see any children.",
    source: "DMV public sample 3 (adapted) · Handbook p. 50",
    curriculumArea: "sharing-road",
    studyTopic: "ca-025",
    sourceUrl: "https://www.dmv.ca.gov/portal/driver-education-and-safety/educational-materials/sample-driver-license-dl-knowledge-tests/sample-class-c-drivers-written-test-3/",
    reviewedOn: "2026-12-22",
    handbookSourceUrl: "https://www.dmv.ca.gov/portal/handbook/california-driver-handbook/laws-and-rules-of-the-road-cont1/"
  },
  {
    id: "ca-027",
    officialSample: false,
    category: "Safe Driving & Sharing the Road",
    prompt: "Before you pass another vehicle, what must you be sure of?",
    choices: [
      "You have room to return to your lane.",
      "The other driver can slow down to let you in.",
      "The other driver can move onto the shoulder."
    ],
    correctIndex: 0,
    explanation: "Pass only if you have a clear view and enough space to return safely. Never count on another driver to slow down or make room.",
    source: "CA Driver’s Handbook (rev. 6/2025) · p. 24",
    curriculumArea: "lanes-passing",
    studyTopic: "ca-027",
    sourceUrl: "https://www.dmv.ca.gov/portal/handbook/california-driver-handbook/navigating-the-roads/",
    reviewedOn: "2026-12-22",
    handbookSourceUrl: "https://www.dmv.ca.gov/portal/handbook/california-driver-handbook/navigating-the-roads/"
  },
  {
    id: "ca-028",
    officialSample: false,
    category: "Safe Driving & Sharing the Road",
    prompt: "A large truck ahead signals a right turn but moves to the left. What should you expect?",
    choices: [
      "The driver is making room for you to pass on the right.",
      "The driver may need to swing wide to turn right.",
      "The driver has decided to turn left instead."
    ],
    correctIndex: 1,
    explanation: "A truck’s rear wheels follow a shorter path than its front wheels. Watch the turn signals and give the truck room to swing wide.",
    source: "CA Driver’s Handbook (rev. 6/2025) · p. 43",
    curriculumArea: "lanes-passing",
    studyTopic: "ca-028",
    sourceUrl: "https://www.dmv.ca.gov/portal/handbook/california-driver-handbook/laws-and-rules-of-the-road-cont1/",
    reviewedOn: "2026-12-22",
    handbookSourceUrl: "https://www.dmv.ca.gov/portal/handbook/california-driver-handbook/laws-and-rules-of-the-road-cont1/"
  },
  {
    id: "ca-030",
    officialSample: true,
    category: "Safe Driving & Sharing the Road",
    prompt: "Traffic is backed up just beyond a railroad crossing. When should you start across?",
    choices: [
      "When your entire vehicle can clear the tracks.",
      "When the car ahead starts moving across the tracks.",
      "When the light beyond the tracks turns green."
    ],
    correctIndex: 0,
    explanation: "Wait until there is enough room on the far side for your whole vehicle. Never stop on the tracks.",
    source: "DMV public sample 4 (adapted) · Handbook p. 52",
    curriculumArea: "sharing-road",
    studyTopic: "ca-030",
    sourceUrl: "https://www.dmv.ca.gov/portal/driver-education-and-safety/educational-materials/sample-driver-license-dl-knowledge-tests/sample-class-c-written-test-4/",
    reviewedOn: "2026-12-22",
    handbookSourceUrl: "https://www.dmv.ca.gov/portal/handbook/california-driver-handbook/laws-and-rules-of-the-road-cont1/"
  },
  {
    id: "ca-031",
    officialSample: false,
    category: "Safe Driving & Sharing the Road",
    prompt: "When should you use your horn?",
    choices: [
      "To hurry a driver at a green light.",
      "To help prevent a collision.",
      "To tell a driver they made a mistake."
    ],
    correctIndex: 1,
    explanation: "Sound your horn to warn someone who may not see you or to avoid a collision. Do not use it to express anger or hurry another driver.",
    source: "CA Driver’s Handbook (rev. 6/2025) · p. 11",
    curriculumArea: "safe-driving",
    studyTopic: "ca-031",
    sourceUrl: "https://www.dmv.ca.gov/portal/handbook/california-driver-handbook/introduction-to-driving/",
    reviewedOn: "2026-12-22",
    handbookSourceUrl: "https://www.dmv.ca.gov/portal/handbook/california-driver-handbook/introduction-to-driving/"
  },
  {
    id: "ca-032",
    officialSample: false,
    category: "Safe Driving & Sharing the Road",
    prompt: "On a clear, dry road, you drive so slowly that you block normal traffic for no safety reason. Can you get a ticket?",
    choices: [
      "Yes, for interfering with normal traffic.",
      "No, if you stay below the speed limit.",
      "Only if a minimum speed sign is posted."
    ],
    correctIndex: 0,
    explanation: "You can be cited for driving too slowly and holding up normal traffic. Slow down when conditions require it, and never exceed a safe or legal speed to keep up.",
    source: "CA Driver’s Handbook (rev. 6/2025) · p. 50",
    curriculumArea: "lanes-passing",
    studyTopic: "ca-032",
    sourceUrl: "https://www.dmv.ca.gov/portal/handbook/california-driver-handbook/laws-and-rules-of-the-road-cont1/",
    reviewedOn: "2026-12-22",
    handbookSourceUrl: "https://www.dmv.ca.gov/portal/handbook/california-driver-handbook/laws-and-rules-of-the-road-cont1/"
  },
  {
    id: "ca-033",
    officialSample: false,
    category: "Rules of the Road",
    prompt: "You are following a motorcycle onto a metal bridge grating. How should you adjust your following distance?",
    choices: [
      "Increase the space between you and the motorcycle.",
      "Keep your normal following distance.",
      "Move closer until you are off the bridge."
    ],
    correctIndex: 0,
    explanation: "Leave extra space behind a motorcycle on gravel or metal surfaces such as bridge gratings and railroad tracks.",
    source: "CA Driver’s Handbook (rev. 6/2025) · p. 57",
    curriculumArea: "sharing-road",
    studyTopic: "ca-033",
    sourceUrl: "https://www.dmv.ca.gov/portal/handbook/california-driver-handbook/safe-driving/",
    reviewedOn: "2026-12-22",
    handbookSourceUrl: "https://www.dmv.ca.gov/portal/handbook/california-driver-handbook/safe-driving/"
  },
  {
    id: "ca-034",
    officialSample: true,
    category: "Safe Driving & Sharing the Road",
    prompt: "You are waiting to turn left. An oncoming car would have to brake if you turned now. What should you do?",
    choices: [
      "Turn if the crosswalk is clear.",
      "Turn if you got there first.",
      "Wait for the oncoming car to pass."
    ],
    correctIndex: 2,
    explanation: "Before turning left, yield to approaching vehicles close enough to pose a danger. Also yield to pedestrians and bicyclists crossing your path.",
    source: "DMV public sample 2 (adapted) · Handbook p. 39",
    curriculumArea: "right-of-way",
    studyTopic: "ca-034",
    sourceUrl: "https://www.dmv.ca.gov/portal/driver-education-and-safety/educational-materials/sample-driver-license-dl-knowledge-tests/sample-class-c-written-test-2/",
    reviewedOn: "2026-12-22",
    handbookSourceUrl: "https://www.dmv.ca.gov/portal/handbook/california-driver-handbook/laws-and-rules-of-the-road/"
  },
  {
    id: "ca-036",
    officialSample: false,
    category: "Safe Driving & Sharing the Road",
    prompt: "A broken yellow line runs beside a solid yellow line. Who may pass when it is safe?",
    choices: [
      "Drivers on either side of the lines.",
      "Drivers next to the broken line.",
      "Drivers next to the solid line."
    ],
    correctIndex: 1,
    explanation: "You may cross to pass when the broken yellow line is on your side and you can complete the pass safely.",
    source: "CA Driver’s Handbook (rev. 6/2025) · p. 13",
    curriculumArea: "signs-signals",
    studyTopic: "ca-036",
    sourceUrl: "https://www.dmv.ca.gov/portal/handbook/california-driver-handbook/navigating-the-roads/",
    reviewedOn: "2026-12-22",
    handbookSourceUrl: "https://www.dmv.ca.gov/portal/handbook/california-driver-handbook/navigating-the-roads/"
  },
  {
    id: "ca-037",
    officialSample: true,
    category: "Safe Driving & Sharing the Road",
    prompt: "Which of these is illegal for a driver listening to music?",
    choices: [
      "Wearing headphones over both ears.",
      "Wearing a headset over one ear.",
      "Playing music through the car speakers."
    ],
    correctIndex: 0,
    explanation: "You may not drive with a headset or earplugs covering both ears.",
    source: "DMV public sample 4 (adapted) · Handbook p. 9",
    curriculumArea: "safe-driving",
    studyTopic: "ca-037",
    sourceUrl: "https://www.dmv.ca.gov/portal/driver-education-and-safety/educational-materials/sample-driver-license-dl-knowledge-tests/sample-class-c-written-test-4/",
    reviewedOn: "2026-12-22",
    handbookSourceUrl: "https://www.dmv.ca.gov/portal/handbook/california-driver-handbook/introduction-to-driving/"
  },
  {
    id: "ca-038",
    officialSample: true,
    category: "Safe Driving & Sharing the Road",
    prompt: "A driver is following you too closely on a multilane highway. The lane to your right is clear. What should you do?",
    choices: [
      "Move right when safe and let the driver pass.",
      "Tap your brakes to signal the driver to back off.",
      "Speed up to increase the gap behind your car."
    ],
    correctIndex: 0,
    explanation: "Hold your course and speed until you can safely move into the lane on your right. Let the tailgater pass.",
    source: "DMV public sample 4 (adapted) · Handbook p. 57",
    curriculumArea: "sharing-road",
    studyTopic: "ca-038",
    sourceUrl: "https://www.dmv.ca.gov/portal/driver-education-and-safety/educational-materials/sample-driver-license-dl-knowledge-tests/sample-class-c-written-test-4/",
    reviewedOn: "2026-12-22",
    handbookSourceUrl: "https://www.dmv.ca.gov/portal/handbook/california-driver-handbook/safe-driving/"
  },
  {
    id: "ca-039",
    officialSample: true,
    category: "Rules of the Road",
    prompt: "What does California’s Basic Speed Law require?",
    choices: [
      "Drive at the posted speed whenever traffic is light.",
      "Match the speed of the vehicles around you.",
      "Drive no faster than is safe for conditions."
    ],
    correctIndex: 2,
    explanation: "Never drive faster than conditions allow. You can get a speeding ticket even at the posted limit if weather or traffic makes that speed unsafe.",
    source: "DMV public sample 1 (adapted) · Handbook p. 67",
    curriculumArea: "speed-parking",
    studyTopic: "ca-039",
    sourceUrl: "https://www.dmv.ca.gov/portal/driver-education-and-safety/educational-materials/sample-driver-license-dl-knowledge-tests/sample-class-c-drivers-written-test-1/",
    reviewedOn: "2026-12-22",
    handbookSourceUrl: "https://www.dmv.ca.gov/portal/handbook/california-driver-handbook/safe-driving-cont2/"
  },
  {
    id: "ca-040",
    officialSample: true,
    category: "Safe Driving & Sharing the Road",
    prompt: "Which of these is a common cause of traffic collisions?",
    choices: [
      "Checking your blind spots.",
      "Scanning the road ahead.",
      "Getting distracted while driving."
    ],
    correctIndex: 2,
    explanation: "Texting, adjusting controls or taking your eyes off the road can distract you from driving and lead to a collision.",
    source: "DMV public sample 2 (adapted) · Handbook p. 77",
    curriculumArea: "safe-driving",
    studyTopic: "ca-040",
    sourceUrl: "https://www.dmv.ca.gov/portal/driver-education-and-safety/educational-materials/sample-driver-license-dl-knowledge-tests/sample-class-c-written-test-2/",
    reviewedOn: "2026-12-22",
    handbookSourceUrl: "https://www.dmv.ca.gov/portal/handbook/california-driver-handbook/financial-responsibility-insurance-requirements-and-collisions/"
  },
  {
    id: "ca-041",
    officialSample: true,
    category: "Rules of the Road",
    prompt: "A school bus ahead starts flashing its yellow lights. What should you do?",
    choices: [
      "Slow down and prepare to stop.",
      "Stop and wait for the bus to move.",
      "Pass the bus before it stops."
    ],
    correctIndex: 0,
    explanation: "Flashing yellow lights warn that the bus is preparing to stop for children. Slow down and be ready to stop.",
    source: "DMV public sample 1 (adapted) · Handbook p. 50",
    curriculumArea: "sharing-road",
    studyTopic: "ca-041",
    sourceUrl: "https://www.dmv.ca.gov/portal/driver-education-and-safety/educational-materials/sample-driver-license-dl-knowledge-tests/sample-class-c-drivers-written-test-1/",
    reviewedOn: "2026-12-22",
    handbookSourceUrl: "https://www.dmv.ca.gov/portal/handbook/california-driver-handbook/laws-and-rules-of-the-road-cont1/"
  },
  {
    id: "ca-042",
    officialSample: true,
    category: "Safe Driving & Sharing the Road",
    prompt: "When must you switch from high beams to low beams at night?",
    choices: [
      "Within 500 feet of an oncoming car or 300 feet of a car you follow.",
      "Within 300 feet of an oncoming car or 500 feet of a car you follow.",
      "Within 200 feet of an oncoming car or 100 feet of a car you follow."
    ],
    correctIndex: 0,
    explanation: "Dim your headlights when an approaching vehicle is within 500 feet. When following another vehicle, dim them within 300 feet.",
    source: "DMV public sample 1 (adapted) · Handbook p. 11",
    curriculumArea: "safe-driving",
    studyTopic: "ca-042",
    sourceUrl: "https://www.dmv.ca.gov/portal/driver-education-and-safety/educational-materials/sample-driver-license-dl-knowledge-tests/sample-class-c-drivers-written-test-1/",
    reviewedOn: "2026-12-22",
    handbookSourceUrl: "https://www.dmv.ca.gov/portal/handbook/california-driver-handbook/introduction-to-driving/"
  },
  {
    id: "ca-043",
    officialSample: true,
    category: "Parking & Speed Limits",
    signId: "disabled_parking",
    prompt: "You are driving a passenger with a disability. What do you need to park at a blue curb?",
    choices: [
      "A doctor’s note describing the passenger’s disability.",
      "A valid disabled parking placard or license plate.",
      "A signed request from the passenger for accessible parking."
    ],
    correctIndex: 1,
    explanation: "Blue curbs are reserved for people with disabilities and drivers transporting them. The proper placard or special license plate is required. You cannot use someone else’s placard when you are driving alone.",
    source: "DMV public sample 1 (adapted) · Handbook p. 28",
    curriculumArea: "speed-parking",
    studyTopic: "ca-043",
    sourceUrl: "https://www.dmv.ca.gov/portal/driver-education-and-safety/educational-materials/sample-driver-license-dl-knowledge-tests/sample-class-c-drivers-written-test-1/",
    reviewedOn: "2026-12-22",
    handbookSourceUrl: "https://www.dmv.ca.gov/portal/handbook/california-driver-handbook/navigating-the-roads-cont1/"
  },
  {
    id: "ca-044",
    officialSample: true,
    category: "Parking & Speed Limits",
    signId: "crosshatched_parking",
    prompt: "You have a valid disabled parking placard. When may you park in the striped area next to an accessible parking space?",
    choices: [
      "Never, even with a valid placard.",
      "When all nearby spaces are full.",
      "When you leave room for a wheelchair."
    ],
    correctIndex: 0,
    explanation: "The diagonal stripes mark an area that must stay clear. A disabled parking placard does not allow you to park there.",
    source: "DMV public sample 3 (adapted) · Handbook p. 28",
    curriculumArea: "speed-parking",
    studyTopic: "ca-044",
    sourceUrl: "https://www.dmv.ca.gov/portal/driver-education-and-safety/educational-materials/sample-driver-license-dl-knowledge-tests/sample-class-c-drivers-written-test-3/",
    reviewedOn: "2026-12-22",
    handbookSourceUrl: "https://www.dmv.ca.gov/portal/handbook/california-driver-handbook/navigating-the-roads-cont1/"
  },
  {
    id: "ca-045",
    officialSample: true,
    category: "Teen Permit & Alcohol/Drugs",
    prompt: "You are 17 and have had your license for eight months. Unless an exception applies, when may you not drive alone?",
    choices: [
      "9 p.m. to 6 a.m.",
      "11 p.m. to 5 a.m.",
      "10 p.m. to 4 a.m."
    ],
    correctIndex: 1,
    explanation: "The restriction runs from 11 p.m. to 5 a.m. during the first 12 months of licensure while you are under 18. Qualifying medical, school, work and immediate family exceptions require the appropriate signed note.",
    source: "DMV public sample 2 (adapted) · Handbook p. 4",
    curriculumArea: "teen-rules",
    studyTopic: "ca-045",
    sourceUrl: "https://www.dmv.ca.gov/portal/driver-education-and-safety/educational-materials/sample-driver-license-dl-knowledge-tests/sample-class-c-written-test-2/",
    reviewedOn: "2026-12-22",
    studyStrand: "provisional-limits",
    handbookSourceUrl: "https://www.dmv.ca.gov/portal/handbook/california-driver-handbook/getting-an-instruction-permit-and-drivers-license/"
  },
  {
    id: "ca-046",
    officialSample: true,
    category: "Rules of the Road",
    prompt: "A driver is convicted of causing serious bodily injury while fleeing police. What is the maximum state prison term for this offense?",
    choices: [
      "Seven years.",
      "Three years.",
      "One year."
    ],
    correctIndex: 0,
    explanation: "A conviction for causing serious bodily injury during a police pursuit can result in up to seven years in state prison or up to one year in county jail.",
    source: "DMV public sample 2 (adapted) · Handbook p. 53",
    curriculumArea: "safe-driving",
    studyTopic: "ca-046",
    sourceUrl: "https://www.dmv.ca.gov/portal/driver-education-and-safety/educational-materials/sample-driver-license-dl-knowledge-tests/sample-class-c-written-test-2/",
    reviewedOn: "2026-12-22",
    handbookSourceUrl: "https://www.dmv.ca.gov/portal/handbook/california-driver-handbook/laws-and-rules-of-the-road-cont2/"
  },
  {
    id: "ca-047",
    officialSample: false,
    category: "Signs & Signals",
    signId: "stop",
    prompt: "You see this sign at an intersection with a limit line. What must you do?",
    choices: [
      "Slow down and proceed if the intersection is clear.",
      "Stop at the line and go only when safe.",
      "Stop only if someone is waiting to cross."
    ],
    correctIndex: 1,
    explanation: "This red, eight-sided STOP sign requires a full stop at the limit line. If there is no line, stop before the crosswalk or, if there is no crosswalk, before entering the intersection.",
    source: "CA Driver’s Handbook (rev. 6/2025) · p. 35",
    curriculumArea: "signs-signals",
    studyTopic: "ca-047",
    sourceUrl: "https://www.dmv.ca.gov/portal/handbook/california-driver-handbook/laws-and-rules-of-the-road/",
    reviewedOn: "2026-12-22",
    handbookSourceUrl: "https://www.dmv.ca.gov/portal/handbook/california-driver-handbook/laws-and-rules-of-the-road/"
  },
  {
    id: "ca-048",
    officialSample: false,
    category: "Signs & Signals",
    signId: "yield",
    prompt: "What should you do when you see this sign?",
    choices: [
      "Slow down and stop if needed to yield.",
      "Stop even when the road is clear.",
      "Keep going because other drivers must yield."
    ],
    correctIndex: 0,
    explanation: "The upside-down red and white triangle means yield. Slow down and be ready to stop for vehicles, bicyclists and pedestrians before proceeding.",
    source: "CA Driver’s Handbook (rev. 6/2025) · p. 35",
    curriculumArea: "signs-signals",
    studyTopic: "ca-048",
    sourceUrl: "https://www.dmv.ca.gov/portal/handbook/california-driver-handbook/laws-and-rules-of-the-road/",
    reviewedOn: "2026-12-22",
    handbookSourceUrl: "https://www.dmv.ca.gov/portal/handbook/california-driver-handbook/laws-and-rules-of-the-road/"
  },
  {
    id: "ca-049",
    officialSample: false,
    category: "Signs & Signals",
    signId: "do_not_enter",
    prompt: "What does this sign at the entrance to a ramp mean?",
    choices: [
      "Enter only when the ramp is clear.",
      "Do not enter from this direction.",
      "Do not stop or park on the ramp."
    ],
    correctIndex: 1,
    explanation: "The DO NOT ENTER sign tells you that you may not enter the road or ramp from this direction.",
    source: "CA Driver’s Handbook (rev. 6/2025) · p. 38",
    curriculumArea: "signs-signals",
    studyTopic: "ca-049",
    sourceUrl: "https://www.dmv.ca.gov/portal/handbook/california-driver-handbook/laws-and-rules-of-the-road/",
    reviewedOn: "2026-12-22",
    handbookSourceUrl: "https://www.dmv.ca.gov/portal/handbook/california-driver-handbook/laws-and-rules-of-the-road/"
  },
  {
    id: "ca-050",
    officialSample: false,
    category: "Signs & Signals",
    signId: "wrong_way",
    prompt: "You see this sign just after entering a ramp. What should you do?",
    choices: [
      "Drive on the shoulder to the next exit.",
      "When safe, back out or turn around.",
      "Go slowly with your flashers on."
    ],
    correctIndex: 1,
    explanation: "The WRONG WAY sign warns that you are driving against traffic. Back out or turn around as soon as you can do so safely.",
    source: "CA Driver’s Handbook (rev. 6/2025) · p. 38",
    curriculumArea: "signs-signals",
    studyTopic: "ca-050",
    sourceUrl: "https://www.dmv.ca.gov/portal/handbook/california-driver-handbook/laws-and-rules-of-the-road/",
    reviewedOn: "2026-12-22",
    handbookSourceUrl: "https://www.dmv.ca.gov/portal/handbook/california-driver-handbook/laws-and-rules-of-the-road/"
  },
  {
    id: "ca-051",
    officialSample: false,
    category: "Signs & Signals",
    signId: "no_u_turn",
    prompt: "What does this sign mean?",
    choices: [
      "No left turns.",
      "No U-turns.",
      "No passing."
    ],
    correctIndex: 1,
    explanation: "The red circle and slash over the U-shaped arrow mean you may not make a U-turn here.",
    source: "CA Driver’s Handbook (rev. 6/2025) · p. 36",
    curriculumArea: "signs-signals",
    studyTopic: "ca-051",
    sourceUrl: "https://www.dmv.ca.gov/portal/handbook/california-driver-handbook/laws-and-rules-of-the-road/",
    reviewedOn: "2026-12-22",
    handbookSourceUrl: "https://www.dmv.ca.gov/portal/handbook/california-driver-handbook/laws-and-rules-of-the-road/"
  },
  {
    id: "ca-052",
    officialSample: false,
    category: "Signs & Signals",
    signId: "no_left_turn",
    prompt: "What does this sign mean?",
    choices: [
      "Left turns are prohibited.",
      "Left turns are required.",
      "Traffic moves to the left."
    ],
    correctIndex: 0,
    explanation: "The red circle and slash over the left arrow prohibit a left turn at this intersection.",
    source: "CA Driver’s Handbook (rev. 6/2025) · p. 36",
    curriculumArea: "signs-signals",
    studyTopic: "ca-052",
    sourceUrl: "https://www.dmv.ca.gov/portal/handbook/california-driver-handbook/laws-and-rules-of-the-road/",
    reviewedOn: "2026-12-22",
    handbookSourceUrl: "https://www.dmv.ca.gov/portal/handbook/california-driver-handbook/laws-and-rules-of-the-road/"
  },
  {
    id: "ca-053",
    officialSample: false,
    category: "Signs & Signals",
    signId: "no_right_turn",
    prompt: "What does this sign mean?",
    choices: [
      "Right turns only.",
      "No right turns.",
      "Right lane closed."
    ],
    correctIndex: 1,
    explanation: "The red circle and slash over the right arrow prohibit a right turn.",
    source: "CA Driver’s Handbook (rev. 6/2025) · p. 36",
    curriculumArea: "signs-signals",
    studyTopic: "ca-053",
    sourceUrl: "https://www.dmv.ca.gov/portal/handbook/california-driver-handbook/laws-and-rules-of-the-road/",
    reviewedOn: "2026-12-22",
    handbookSourceUrl: "https://www.dmv.ca.gov/portal/handbook/california-driver-handbook/laws-and-rules-of-the-road/"
  },
  {
    id: "ca-054",
    officialSample: false,
    category: "Signs & Signals",
    signId: "one_way",
    prompt: "What does the arrow on this sign tell you?",
    choices: [
      "Traffic moves only in that direction.",
      "You must turn at the next intersection.",
      "A freeway entrance is in that direction."
    ],
    correctIndex: 0,
    explanation: "A ONE WAY sign shows the direction of traffic. Never turn against the arrow.",
    source: "CA Driver’s Handbook (rev. 6/2025) · p. 36",
    curriculumArea: "signs-signals",
    studyTopic: "ca-054",
    sourceUrl: "https://www.dmv.ca.gov/portal/handbook/california-driver-handbook/laws-and-rules-of-the-road/",
    reviewedOn: "2026-12-22",
    handbookSourceUrl: "https://www.dmv.ca.gov/portal/handbook/california-driver-handbook/laws-and-rules-of-the-road/"
  },
  {
    id: "ca-055",
    officialSample: false,
    category: "Signs & Signals",
    signId: "railroad_ahead",
    prompt: "What are you approaching when you see this round yellow sign?",
    choices: [
      "A traffic circle.",
      "A railroad crossing.",
      "A four-way intersection."
    ],
    correctIndex: 1,
    explanation: "A round yellow sign with a black X and two R’s warns of railroad tracks ahead. Look, listen and be ready to stop.",
    source: "CA Driver’s Handbook (rev. 6/2025) · p. 38",
    curriculumArea: "signs-signals",
    studyTopic: "ca-055",
    sourceUrl: "https://www.dmv.ca.gov/portal/handbook/california-driver-handbook/laws-and-rules-of-the-road/",
    reviewedOn: "2026-12-22",
    handbookSourceUrl: "https://www.dmv.ca.gov/portal/handbook/california-driver-handbook/laws-and-rules-of-the-road/"
  },
  {
    id: "ca-056",
    officialSample: false,
    category: "Signs & Signals",
    signId: "school_zone",
    prompt: "What does this five-sided sign tell you?",
    choices: [
      "You are near a park.",
      "You are near a school.",
      "You are near a shopping center."
    ],
    correctIndex: 1,
    explanation: "The five-sided sign warns of a school zone or school crossing. Slow down, watch for children and stop for children in the crosswalk.",
    source: "CA Driver’s Handbook (rev. 6/2025) · p. 38",
    curriculumArea: "signs-signals",
    studyTopic: "ca-056",
    sourceUrl: "https://www.dmv.ca.gov/portal/handbook/california-driver-handbook/laws-and-rules-of-the-road/",
    reviewedOn: "2026-12-22",
    handbookSourceUrl: "https://www.dmv.ca.gov/portal/handbook/california-driver-handbook/laws-and-rules-of-the-road/"
  },
  {
    id: "ca-057",
    officialSample: false,
    category: "Signs & Signals",
    signId: "pedestrian_crossing",
    prompt: "What does this sign warn you about?",
    choices: [
      "A school speed zone.",
      "A pedestrian crossing.",
      "A path closed to vehicles."
    ],
    correctIndex: 1,
    explanation: "Watch for people crossing the street and be ready to yield to them.",
    source: "CA Driver’s Handbook (rev. 6/2025) · p. 37",
    curriculumArea: "signs-signals",
    studyTopic: "ca-057",
    sourceUrl: "https://www.dmv.ca.gov/portal/handbook/california-driver-handbook/laws-and-rules-of-the-road/",
    reviewedOn: "2026-12-22",
    handbookSourceUrl: "https://www.dmv.ca.gov/portal/handbook/california-driver-handbook/laws-and-rules-of-the-road/"
  },
  {
    id: "ca-058",
    officialSample: false,
    category: "Signs & Signals",
    signId: "merge",
    prompt: "What should you expect when you see this sign?",
    choices: [
      "Traffic merging from the right.",
      "A highway splitting into two roads.",
      "A required exit to the right."
    ],
    correctIndex: 0,
    explanation: "Watch for vehicles joining your lane from the right and allow room for them to merge.",
    source: "CA Driver’s Handbook (rev. 6/2025) · p. 37",
    curriculumArea: "signs-signals",
    studyTopic: "ca-058",
    sourceUrl: "https://www.dmv.ca.gov/portal/handbook/california-driver-handbook/laws-and-rules-of-the-road/",
    reviewedOn: "2026-12-22",
    handbookSourceUrl: "https://www.dmv.ca.gov/portal/handbook/california-driver-handbook/laws-and-rules-of-the-road/"
  },
  {
    id: "ca-059",
    officialSample: false,
    category: "Signs & Signals",
    signId: "divided_highway_begins",
    prompt: "What does this sign mean?",
    choices: [
      "A divided highway ends ahead.",
      "A divided highway begins ahead.",
      "Two lanes merge into one ahead."
    ],
    correctIndex: 1,
    explanation: "The divider at the top of the sign shows where a median begins. Keep to the right of it.",
    source: "CA Driver’s Handbook (rev. 6/2025) · p. 37",
    curriculumArea: "signs-signals",
    studyTopic: "ca-059",
    sourceUrl: "https://www.dmv.ca.gov/portal/handbook/california-driver-handbook/laws-and-rules-of-the-road/",
    reviewedOn: "2026-12-22",
    handbookSourceUrl: "https://www.dmv.ca.gov/portal/handbook/california-driver-handbook/laws-and-rules-of-the-road/"
  },
  {
    id: "ca-060",
    officialSample: false,
    category: "Signs & Signals",
    signId: "divided_highway_ends",
    prompt: "What does this sign mean?",
    choices: [
      "A divided highway ends ahead.",
      "A divided highway begins ahead.",
      "A narrow bridge is ahead."
    ],
    correctIndex: 0,
    explanation: "The divider at the bottom of the sign shows where the median ends. Be ready for two-way traffic without a barrier between you and oncoming vehicles.",
    source: "CA Driver’s Handbook (rev. 6/2025) · p. 37",
    curriculumArea: "signs-signals",
    studyTopic: "ca-060",
    sourceUrl: "https://www.dmv.ca.gov/portal/handbook/california-driver-handbook/laws-and-rules-of-the-road/",
    reviewedOn: "2026-12-22",
    handbookSourceUrl: "https://www.dmv.ca.gov/portal/handbook/california-driver-handbook/laws-and-rules-of-the-road/"
  },
  {
    id: "ca-061",
    officialSample: false,
    category: "Signs & Signals",
    signId: "slippery_when_wet",
    prompt: "What does this sign warn you about?",
    choices: [
      "Several sharp curves ahead.",
      "Slippery pavement when wet.",
      "Loose gravel on the road ahead."
    ],
    correctIndex: 1,
    explanation: "Slow down on wet pavement and leave extra room ahead. Avoid sudden turns and hard braking.",
    source: "CA Driver’s Handbook (rev. 6/2025) · p. 37",
    curriculumArea: "signs-signals",
    studyTopic: "ca-061",
    sourceUrl: "https://www.dmv.ca.gov/portal/handbook/california-driver-handbook/laws-and-rules-of-the-road/",
    reviewedOn: "2026-12-22",
    handbookSourceUrl: "https://www.dmv.ca.gov/portal/handbook/california-driver-handbook/laws-and-rules-of-the-road/"
  },
  {
    id: "ca-062",
    officialSample: false,
    category: "Signs & Signals",
    signId: "winding_road",
    prompt: "What should you expect beyond this sign?",
    choices: [
      "A slippery road when wet.",
      "A series of curves ahead.",
      "A detour to the left."
    ],
    correctIndex: 1,
    explanation: "The winding arrow warns of several curves ahead. Adjust your speed for the road conditions.",
    source: "CA Driver’s Handbook (rev. 6/2025) · p. 37",
    curriculumArea: "signs-signals",
    studyTopic: "ca-062",
    sourceUrl: "https://www.dmv.ca.gov/portal/handbook/california-driver-handbook/laws-and-rules-of-the-road/",
    reviewedOn: "2026-12-22",
    handbookSourceUrl: "https://www.dmv.ca.gov/portal/handbook/california-driver-handbook/laws-and-rules-of-the-road/"
  },
  {
    id: "ca-063",
    officialSample: false,
    category: "Signs & Signals",
    signId: "signal_ahead",
    prompt: "What does this sign warn you about?",
    choices: [
      "A traffic signal ahead.",
      "A railroad crossing ahead.",
      "A four-way stop ahead."
    ],
    correctIndex: 0,
    explanation: "Watch for the traffic signal and be ready to slow down or stop.",
    source: "CA Driver’s Handbook (rev. 6/2025) · p. 37",
    curriculumArea: "signs-signals",
    studyTopic: "ca-063",
    sourceUrl: "https://www.dmv.ca.gov/portal/handbook/california-driver-handbook/laws-and-rules-of-the-road/",
    reviewedOn: "2026-12-22",
    handbookSourceUrl: "https://www.dmv.ca.gov/portal/handbook/california-driver-handbook/laws-and-rules-of-the-road/"
  },
  {
    id: "ca-064",
    officialSample: false,
    category: "Signs & Signals",
    signId: "two_way_traffic",
    prompt: "What does this sign mean?",
    choices: [
      "Passing is allowed ahead.",
      "Two-way traffic begins ahead.",
      "A divided highway begins ahead."
    ],
    correctIndex: 1,
    explanation: "Watch for vehicles traveling toward you in the adjoining lane.",
    source: "CA Driver’s Handbook (rev. 6/2025) · p. 37",
    curriculumArea: "signs-signals",
    studyTopic: "ca-064",
    sourceUrl: "https://www.dmv.ca.gov/portal/handbook/california-driver-handbook/laws-and-rules-of-the-road/",
    reviewedOn: "2026-12-22",
    handbookSourceUrl: "https://www.dmv.ca.gov/portal/handbook/california-driver-handbook/laws-and-rules-of-the-road/"
  },
  {
    id: "ca-065",
    officialSample: false,
    category: "Signs & Signals",
    signId: "right_lane_ends",
    prompt: "You are driving in the right lane when you see this sign. What should you expect?",
    choices: [
      "The right lane ends ahead.",
      "Your lane becomes an exit.",
      "A lane joins from the right."
    ],
    correctIndex: 0,
    explanation: "The line that narrows on the right shows that the right lane ends. Yield to traffic on your left and merge smoothly when safe.",
    source: "CA Driver’s Handbook (rev. 6/2025) · p. 37",
    curriculumArea: "signs-signals",
    studyTopic: "ca-065",
    sourceUrl: "https://www.dmv.ca.gov/portal/handbook/california-driver-handbook/laws-and-rules-of-the-road/",
    reviewedOn: "2026-12-22",
    handbookSourceUrl: "https://www.dmv.ca.gov/portal/handbook/california-driver-handbook/laws-and-rules-of-the-road/"
  },
  {
    id: "ca-066",
    officialSample: true,
    category: "Parking & Speed Limits",
    prompt: "You want to parallel park between two cars. Where should you position your car before backing into the space?",
    choices: [
      "Alongside the car in front of the space.",
      "Alongside the car behind the space.",
      "At an angle with the front wheels in the space."
    ],
    correctIndex: 0,
    explanation: "Signal, check traffic and stop alongside the car ahead of the space. Check for hazards as you back in. Finish parallel to the curb and within 18 inches of it.",
    source: "DMV public sample 1 (adapted) · Handbook p. 26",
    curriculumArea: "speed-parking",
    studyTopic: "ca-066",
    sourceUrl: "https://www.dmv.ca.gov/portal/driver-education-and-safety/educational-materials/sample-driver-license-dl-knowledge-tests/sample-class-c-drivers-written-test-1/",
    reviewedOn: "2026-12-22",
    handbookSourceUrl: "https://www.dmv.ca.gov/portal/handbook/california-driver-handbook/navigating-the-roads-cont1/"
  },
  {
    id: "ca-067",
    officialSample: false,
    category: "Signs & Signals",
    signId: "road_work_ahead",
    prompt: "What should you do when you see this orange sign?",
    choices: [
      "Keep your speed until you see workers.",
      "Slow down and watch for road workers.",
      "Move onto the shoulder to pass."
    ],
    correctIndex: 1,
    explanation: "This sign warns of construction or maintenance ahead. Reduce your speed and be alert for workers.",
    source: "CA Driver’s Handbook (rev. 6/2025) · p. 36",
    curriculumArea: "signs-signals",
    studyTopic: "ca-067",
    sourceUrl: "https://www.dmv.ca.gov/portal/handbook/california-driver-handbook/laws-and-rules-of-the-road/",
    reviewedOn: "2026-12-22",
    handbookSourceUrl: "https://www.dmv.ca.gov/portal/handbook/california-driver-handbook/laws-and-rules-of-the-road/"
  },
  {
    id: "ca-068",
    officialSample: false,
    category: "Signs & Signals",
    signId: "keep_right",
    prompt: "What does this sign direct you to do?",
    choices: [
      "Keep to the right of the traffic island.",
      "Turn right at the next intersection.",
      "Use the shoulder to let traffic pass."
    ],
    correctIndex: 0,
    explanation: "Keep to the right of the traffic island, median or divider ahead.",
    source: "CA Driver’s Handbook (rev. 6/2025) · p. 36",
    curriculumArea: "signs-signals",
    studyTopic: "ca-068",
    sourceUrl: "https://www.dmv.ca.gov/portal/handbook/california-driver-handbook/laws-and-rules-of-the-road/",
    reviewedOn: "2026-12-22",
    handbookSourceUrl: "https://www.dmv.ca.gov/portal/handbook/california-driver-handbook/laws-and-rules-of-the-road/"
  },
  {
    id: "ca-069",
    officialSample: false,
    category: "Signs & Signals",
    signId: "crossroad",
    prompt: "What does this yellow sign warn you about?",
    choices: [
      "A railroad crossing.",
      "A crossroad ahead.",
      "A T intersection ahead."
    ],
    correctIndex: 1,
    explanation: "The black cross on a yellow diamond warns of a crossroad. Slow down and check for traffic entering from either side.",
    source: "CA Driver’s Handbook (rev. 6/2025) · p. 37",
    curriculumArea: "signs-signals",
    studyTopic: "ca-069",
    sourceUrl: "https://www.dmv.ca.gov/portal/handbook/california-driver-handbook/laws-and-rules-of-the-road/",
    reviewedOn: "2026-12-22",
    handbookSourceUrl: "https://www.dmv.ca.gov/portal/handbook/california-driver-handbook/laws-and-rules-of-the-road/"
  },
  {
    id: "ca-070",
    officialSample: false,
    category: "Signs & Signals",
    signId: "t_intersection",
    prompt: "What does the diamond shape of this sign tell you?",
    choices: [
      "It warns of road conditions or dangers ahead.",
      "It requires a stop at the next corner.",
      "It gives directions to a nearby service."
    ],
    correctIndex: 0,
    explanation: "A diamond warns of a hazard ahead. The T symbol means your road ends at a junction with another road. Other warning signs alert you to pedestrians, bicycles, schools, playgrounds or school bus loading zones.",
    source: "CA Driver’s Handbook (rev. 6/2025) · p. 38",
    curriculumArea: "signs-signals",
    studyTopic: "ca-070",
    sourceUrl: "https://www.dmv.ca.gov/portal/handbook/california-driver-handbook/laws-and-rules-of-the-road/",
    reviewedOn: "2026-12-22",
    handbookSourceUrl: "https://www.dmv.ca.gov/portal/handbook/california-driver-handbook/laws-and-rules-of-the-road/"
  },
  {
    id: "ca-072",
    officialSample: false,
    category: "Signs & Signals",
    signId: "center_left_turn_lane",
    prompt: "When may you use a two-way center left-turn lane?",
    choices: [
      "To prepare for a left turn or a legal U-turn.",
      "To pass a slower vehicle within 200 feet.",
      "To drive straight past a line of stopped traffic."
    ],
    correctIndex: 0,
    explanation: "Signal, check your blind spots and move fully into the lane before turning. You may drive in it for up to 200 feet to make a left turn or legal U-turn. Do not use it for passing or through traffic.",
    source: "CA Driver’s Handbook (rev. 6/2025) · p. 16",
    curriculumArea: "lanes-passing",
    studyTopic: "ca-072",
    sourceUrl: "https://www.dmv.ca.gov/portal/handbook/california-driver-handbook/navigating-the-roads/",
    reviewedOn: "2026-12-22",
    handbookSourceUrl: "https://www.dmv.ca.gov/portal/handbook/california-driver-handbook/navigating-the-roads/"
  },
  {
    id: "ca-073",
    officialSample: false,
    category: "Signs & Signals",
    signId: "hand_signal_right",
    prompt: "A driver holds their left arm out the window with the elbow bent and the hand pointing up. What does this mean?",
    choices: [
      "A left turn.",
      "A right turn.",
      "A stop or slowdown."
    ],
    correctIndex: 1,
    explanation: "A left arm bent upward signals a right turn. A straight left arm signals a left turn, and a left arm bent downward signals slowing or stopping.",
    source: "CA Driver’s Handbook (rev. 6/2025) · p. 10",
    curriculumArea: "signs-signals",
    studyTopic: "ca-073",
    sourceUrl: "https://www.dmv.ca.gov/portal/handbook/california-driver-handbook/introduction-to-driving/",
    reviewedOn: "2026-12-22",
    handbookSourceUrl: "https://www.dmv.ca.gov/portal/handbook/california-driver-handbook/introduction-to-driving/"
  },
  {
    id: "ca-074",
    officialSample: false,
    category: "Signs & Signals",
    signId: "hand_signal_stop",
    prompt: "A driver extends their left arm out the window and bends it downward. What are they signaling?",
    choices: [
      "They are slowing or stopping.",
      "They are about to turn right.",
      "They are asking you to pass."
    ],
    correctIndex: 0,
    explanation: "Drivers and bicyclists point the left forearm down to signal that they are slowing down or stopping.",
    source: "CA Driver’s Handbook (rev. 6/2025) · p. 10",
    curriculumArea: "signs-signals",
    studyTopic: "ca-074",
    sourceUrl: "https://www.dmv.ca.gov/portal/handbook/california-driver-handbook/introduction-to-driving/",
    reviewedOn: "2026-12-22",
    handbookSourceUrl: "https://www.dmv.ca.gov/portal/handbook/california-driver-handbook/introduction-to-driving/"
  },
  {
    id: "ca-075",
    officialSample: false,
    category: "Signs & Signals",
    prompt: "How should you respond to a flashing red traffic light?",
    choices: [
      "Slow down and go if the road is clear.",
      "Stop, then go when safe.",
      "Wait for the light to turn green."
    ],
    correctIndex: 1,
    explanation: "Treat a flashing red light like a stop sign. Stop completely, yield to traffic and pedestrians, and go when safe.",
    source: "CA Driver’s Handbook (rev. 6/2025) · p. 33",
    curriculumArea: "signs-signals",
    studyTopic: "ca-075",
    sourceUrl: "https://www.dmv.ca.gov/portal/handbook/california-driver-handbook/laws-and-rules-of-the-road/",
    reviewedOn: "2026-12-22",
    handbookSourceUrl: "https://www.dmv.ca.gov/portal/handbook/california-driver-handbook/laws-and-rules-of-the-road/"
  },
  {
    id: "ca-076",
    officialSample: true,
    category: "Signs & Signals",
    prompt: "What should you do at a flashing yellow traffic light?",
    choices: [
      "Stop and wait for a green light.",
      "Treat it as a four-way stop.",
      "Slow down and proceed carefully."
    ],
    correctIndex: 2,
    explanation: "Watch for cross traffic and other hazards. A flashing yellow light alone does not require a stop.",
    source: "DMV public sample 4 (adapted) · Handbook p. 34",
    curriculumArea: "signs-signals",
    studyTopic: "ca-076",
    sourceUrl: "https://www.dmv.ca.gov/portal/driver-education-and-safety/educational-materials/sample-driver-license-dl-knowledge-tests/sample-class-c-written-test-4/",
    reviewedOn: "2026-12-22",
    handbookSourceUrl: "https://www.dmv.ca.gov/portal/handbook/california-driver-handbook/laws-and-rules-of-the-road/"
  },
  {
    id: "ca-077",
    officialSample: false,
    bankRef: "CV-26-077",
    category: "Signs & Signals",
    prompt: "You want to turn left at a flashing yellow arrow. What should you do?",
    choices: [
      "Wait for a green arrow to turn.",
      "Yield to oncoming traffic and pedestrians first.",
      "Turn first because oncoming cars must stop."
    ],
    correctIndex: 1,
    explanation: "A flashing yellow arrow allows an unprotected left turn. Yield to oncoming traffic and pedestrians before turning.",
    source: "CA Driver’s Handbook (rev. 6/2025) · p. 34",
    curriculumArea: "signs-signals",
    studyTopic: "ca-077",
    sourceUrl: "https://www.dmv.ca.gov/portal/handbook/california-driver-handbook/laws-and-rules-of-the-road/",
    reviewedOn: "2026-12-22",
    handbookSourceUrl: "https://www.dmv.ca.gov/portal/handbook/california-driver-handbook/laws-and-rules-of-the-road/"
  },
  {
    id: "ca-078",
    officialSample: false,
    category: "Signs & Signals",
    prompt: "You want to turn right and face a steady red arrow pointing right. What should you do?",
    choices: [
      "Stop and wait for a green light or green arrow.",
      "Stop, then turn if there is a gap in traffic.",
      "Slow down and turn after yielding to pedestrians."
    ],
    correctIndex: 0,
    explanation: "You may not turn in the direction of a red arrow. At a circular red light, a right turn is generally allowed after a full stop and yielding unless a sign prohibits it.",
    source: "CA Driver’s Handbook (rev. 6/2025) · p. 33",
    curriculumArea: "signs-signals",
    studyTopic: "ca-078",
    sourceUrl: "https://www.dmv.ca.gov/portal/handbook/california-driver-handbook/laws-and-rules-of-the-road/",
    reviewedOn: "2026-12-22",
    handbookSourceUrl: "https://www.dmv.ca.gov/portal/handbook/california-driver-handbook/laws-and-rules-of-the-road/"
  },
  {
    id: "ca-079",
    officialSample: false,
    category: "Signs & Signals",
    prompt: "The traffic lights at an intersection are out. How should you proceed?",
    choices: [
      "Stop as if all directions had stop signs.",
      "Yield only to drivers on the wider road.",
      "Slow down and go if the way is clear."
    ],
    correctIndex: 0,
    explanation: "Stop completely as if every approach had a stop sign. Proceed cautiously when it is your turn and it is safe.",
    source: "CA Driver’s Handbook (rev. 6/2025) · p. 34",
    curriculumArea: "signs-signals",
    studyTopic: "ca-079",
    sourceUrl: "https://www.dmv.ca.gov/portal/handbook/california-driver-handbook/laws-and-rules-of-the-road/",
    reviewedOn: "2026-12-22",
    handbookSourceUrl: "https://www.dmv.ca.gov/portal/handbook/california-driver-handbook/laws-and-rules-of-the-road/"
  },
  {
    id: "ca-080",
    officialSample: false,
    category: "Parking & Speed Limits",
    signId: "colored_curbs",
    prompt: "What may you do at a white curb?",
    choices: [
      "Park for up to 15 minutes.",
      "Pick up or drop off passengers.",
      "Stop to load or unload freight."
    ],
    correctIndex: 1,
    explanation: "Stop only as long as it takes for passengers to get in or out.",
    source: "CA Driver’s Handbook (rev. 6/2025) · p. 28",
    curriculumArea: "speed-parking",
    studyTopic: "ca-080",
    sourceUrl: "https://www.dmv.ca.gov/portal/handbook/california-driver-handbook/navigating-the-roads-cont1/",
    reviewedOn: "2026-12-22",
    handbookSourceUrl: "https://www.dmv.ca.gov/portal/handbook/california-driver-handbook/navigating-the-roads-cont1/"
  },
  {
    id: "ca-081",
    officialSample: false,
    category: "Parking & Speed Limits",
    signId: "colored_curbs",
    prompt: "What does a green curb mean?",
    choices: [
      "Parking for a limited time.",
      "Parking for residents only.",
      "Parking for electric vehicles only."
    ],
    correctIndex: 0,
    explanation: "Check the curb or a nearby sign to find out how long you may park.",
    source: "CA Driver’s Handbook (rev. 6/2025) · p. 28",
    curriculumArea: "speed-parking",
    studyTopic: "ca-081",
    sourceUrl: "https://www.dmv.ca.gov/portal/handbook/california-driver-handbook/navigating-the-roads-cont1/",
    reviewedOn: "2026-12-22",
    handbookSourceUrl: "https://www.dmv.ca.gov/portal/handbook/california-driver-handbook/navigating-the-roads-cont1/"
  },
  {
    id: "ca-082",
    officialSample: false,
    category: "Parking & Speed Limits",
    signId: "colored_curbs",
    prompt: "What is a yellow curb used for?",
    choices: [
      "Picking up schoolchildren only.",
      "Loading or unloading passengers or freight.",
      "Parking for a quick shopping trip."
    ],
    correctIndex: 1,
    explanation: "Stay within the posted time limit when loading or unloading passengers or goods. If you drive a noncommercial vehicle, you usually must stay with it.",
    source: "CA Driver’s Handbook (rev. 6/2025) · p. 28",
    curriculumArea: "speed-parking",
    studyTopic: "ca-082",
    sourceUrl: "https://www.dmv.ca.gov/portal/handbook/california-driver-handbook/navigating-the-roads-cont1/",
    reviewedOn: "2026-12-22",
    handbookSourceUrl: "https://www.dmv.ca.gov/portal/handbook/california-driver-handbook/navigating-the-roads-cont1/"
  },
  {
    id: "ca-084",
    officialSample: false,
    category: "Parking & Speed Limits",
    prompt: "You are parking on the approach to a crosswalk with no curb extension or posted exception. What is the minimum clearance?",
    choices: [
      "15 feet.",
      "20 feet.",
      "25 feet."
    ],
    correctIndex: 1,
    explanation: "Leave at least 20 feet on the approach to a marked or unmarked crosswalk. With a curb extension, the minimum is 15 feet.",
    source: "CA Driver’s Handbook (rev. 6/2025) · p. 28",
    curriculumArea: "speed-parking",
    studyTopic: "ca-084",
    sourceUrl: "https://www.dmv.ca.gov/portal/handbook/california-driver-handbook/navigating-the-roads-cont1/",
    reviewedOn: "2026-12-22",
    handbookSourceUrl: "https://www.dmv.ca.gov/portal/handbook/california-driver-handbook/navigating-the-roads-cont1/"
  },
  {
    id: "ca-085",
    officialSample: false,
    category: "Parking & Speed Limits",
    prompt: "What is the minimum parking distance from a fire hydrant or fire station driveway?",
    choices: [
      "10 feet.",
      "15 feet.",
      "25 feet."
    ],
    correctIndex: 1,
    explanation: "Do not park within 15 feet of a fire hydrant or a fire station driveway.",
    source: "CA Driver’s Handbook (rev. 6/2025) · p. 28",
    curriculumArea: "speed-parking",
    studyTopic: "ca-085",
    sourceUrl: "https://www.dmv.ca.gov/portal/handbook/california-driver-handbook/navigating-the-roads-cont1/",
    reviewedOn: "2026-12-22",
    handbookSourceUrl: "https://www.dmv.ca.gov/portal/handbook/california-driver-handbook/navigating-the-roads-cont1/"
  },
  {
    id: "ca-086",
    officialSample: false,
    category: "Parking & Speed Limits",
    prompt: "You park uphill beside a curb on your right. Which way should you turn the front wheels?",
    choices: [
      "Away from the curb.",
      "Toward the curb.",
      "Straight ahead."
    ],
    correctIndex: 0,
    explanation: "Turn left, away from the curb. Let the vehicle roll back a few inches until a tire gently touches the curb. Set the parking brake and leave an automatic in Park or a manual in gear.",
    source: "CA Driver’s Handbook (rev. 6/2025) · p. 27",
    curriculumArea: "speed-parking",
    studyTopic: "ca-086",
    sourceUrl: "https://www.dmv.ca.gov/portal/handbook/california-driver-handbook/navigating-the-roads-cont1/",
    reviewedOn: "2026-12-22",
    handbookSourceUrl: "https://www.dmv.ca.gov/portal/handbook/california-driver-handbook/navigating-the-roads-cont1/"
  },
  {
    id: "ca-087",
    officialSample: false,
    category: "Parking & Speed Limits",
    prompt: "You park facing downhill at the right curb of a two-way street. Which way should you point your front wheels?",
    choices: [
      "Toward the center of the street.",
      "Toward the curb.",
      "Parallel to the curb."
    ],
    correctIndex: 1,
    explanation: "Turn the wheels toward the curb. If there is no curb, turn them toward the right edge of the road. Set the parking brake and leave an automatic in Park or a manual in gear.",
    source: "CA Driver’s Handbook (rev. 6/2025) · p. 27",
    curriculumArea: "speed-parking",
    studyTopic: "ca-087",
    sourceUrl: "https://www.dmv.ca.gov/portal/handbook/california-driver-handbook/navigating-the-roads-cont1/",
    reviewedOn: "2026-12-22",
    handbookSourceUrl: "https://www.dmv.ca.gov/portal/handbook/california-driver-handbook/navigating-the-roads-cont1/"
  },
  {
    id: "ca-088",
    officialSample: false,
    category: "Parking & Speed Limits",
    prompt: "What is the speed limit in an alley unless otherwise posted?",
    choices: [
      "10 mph.",
      "15 mph.",
      "25 mph."
    ],
    correctIndex: 1,
    explanation: "The speed limit in an alley is 15 mph. Drive more slowly if conditions require it.",
    source: "CA Driver’s Handbook (rev. 6/2025) · p. 51",
    curriculumArea: "speed-parking",
    studyTopic: "ca-088",
    sourceUrl: "https://www.dmv.ca.gov/portal/handbook/california-driver-handbook/laws-and-rules-of-the-road-cont1/",
    reviewedOn: "2026-12-22",
    handbookSourceUrl: "https://www.dmv.ca.gov/portal/handbook/california-driver-handbook/laws-and-rules-of-the-road-cont1/"
  },
  {
    id: "ca-089",
    officialSample: false,
    category: "Parking & Speed Limits",
    prompt: "You approach a blind intersection with no stop signs at any corner. What is the speed limit?",
    choices: [
      "15 mph.",
      "20 mph.",
      "25 mph."
    ],
    correctIndex: 0,
    explanation: "The speed limit at a blind intersection is 15 mph. If your view is blocked, move forward slowly until you can see.",
    source: "CA Driver’s Handbook (rev. 6/2025) · p. 51",
    curriculumArea: "speed-parking",
    studyTopic: "ca-089",
    sourceUrl: "https://www.dmv.ca.gov/portal/handbook/california-driver-handbook/laws-and-rules-of-the-road-cont1/",
    reviewedOn: "2026-12-22",
    handbookSourceUrl: "https://www.dmv.ca.gov/portal/handbook/california-driver-handbook/laws-and-rules-of-the-road-cont1/"
  },
  {
    id: "ca-090",
    officialSample: false,
    category: "Parking & Speed Limits",
    prompt: "Unless otherwise posted, what is the maximum speed on a two-lane undivided highway?",
    choices: [
      "50 mph.",
      "55 mph.",
      "65 mph."
    ],
    correctIndex: 1,
    explanation: "The usual maximum is 55 mph on a two-lane undivided highway. The Basic Speed Law may require a lower speed.",
    source: "CA Driver’s Handbook (rev. 6/2025) · p. 67",
    curriculumArea: "speed-parking",
    studyTopic: "ca-090",
    sourceUrl: "https://www.dmv.ca.gov/portal/handbook/california-driver-handbook/safe-driving-cont2/",
    reviewedOn: "2026-12-22",
    handbookSourceUrl: "https://www.dmv.ca.gov/portal/handbook/california-driver-handbook/safe-driving-cont2/"
  },
  {
    id: "ca-091",
    officialSample: false,
    category: "Parking & Speed Limits",
    prompt: "You are within 500 feet of a school and children are outside or crossing the street. What is the speed limit unless a lower limit is posted?",
    choices: [
      "15 mph.",
      "25 mph.",
      "35 mph."
    ],
    correctIndex: 1,
    explanation: "The limit is 25 mph under these conditions. Some school zones have limits as low as 15 mph. Slow down further when necessary for safety.",
    source: "CA Driver’s Handbook (rev. 6/2025) · p. 50",
    curriculumArea: "speed-parking",
    studyTopic: "ca-091",
    sourceUrl: "https://www.dmv.ca.gov/portal/handbook/california-driver-handbook/laws-and-rules-of-the-road-cont1/",
    reviewedOn: "2026-12-22",
    handbookSourceUrl: "https://www.dmv.ca.gov/portal/handbook/california-driver-handbook/laws-and-rules-of-the-road-cont1/"
  },
  {
    id: "ca-093",
    officialSample: false,
    category: "Right-of-Way & Turns",
    prompt: "Two cars going straight reach an uncontrolled intersection at the same time on crossing streets. Which driver must yield?",
    choices: [
      "The driver on the left.",
      "The driver on the right.",
      "The driver of the smaller car."
    ],
    correctIndex: 0,
    explanation: "When you arrive at the same time, yield to the vehicle on your right. At an all-way stop, stop first and use the same rule if you arrived together.",
    source: "CA Driver’s Handbook (rev. 6/2025) · p. 39",
    curriculumArea: "right-of-way",
    studyTopic: "ca-093",
    sourceUrl: "https://www.dmv.ca.gov/portal/handbook/california-driver-handbook/laws-and-rules-of-the-road/",
    reviewedOn: "2026-12-22",
    handbookSourceUrl: "https://www.dmv.ca.gov/portal/handbook/california-driver-handbook/laws-and-rules-of-the-road/"
  },
  {
    id: "ca-094",
    officialSample: false,
    category: "Right-of-Way & Turns",
    prompt: "You are on the road that ends at a T intersection with no stop or yield signs. Who has the right-of-way?",
    choices: [
      "Vehicles and pedestrians on the through street.",
      "Drivers turning right from your street.",
      "Drivers turning left from your street."
    ],
    correctIndex: 0,
    explanation: "Drivers on the road that ends must yield to vehicles, bicyclists and pedestrians on the through road.",
    source: "CA Driver’s Handbook (rev. 6/2025) · p. 39",
    curriculumArea: "right-of-way",
    studyTopic: "ca-094",
    sourceUrl: "https://www.dmv.ca.gov/portal/handbook/california-driver-handbook/laws-and-rules-of-the-road/",
    reviewedOn: "2026-12-22",
    handbookSourceUrl: "https://www.dmv.ca.gov/portal/handbook/california-driver-handbook/laws-and-rules-of-the-road/"
  },
  {
    id: "ca-095",
    officialSample: false,
    category: "Right-of-Way & Turns",
    prompt: "What should you do as you enter a roundabout?",
    choices: [
      "Stop before entering even if the circle is empty.",
      "Yield to all traffic already in the roundabout.",
      "Enter ahead of cars circulating on your left."
    ],
    correctIndex: 1,
    explanation: "Slow down and yield to pedestrians and vehicles already in the roundabout. Travel counterclockwise and signal as you exit.",
    source: "CA Driver’s Handbook (rev. 6/2025) · p. 40",
    curriculumArea: "right-of-way",
    studyTopic: "ca-095",
    sourceUrl: "https://www.dmv.ca.gov/portal/handbook/california-driver-handbook/laws-and-rules-of-the-road/",
    reviewedOn: "2026-12-22",
    handbookSourceUrl: "https://www.dmv.ca.gov/portal/handbook/california-driver-handbook/laws-and-rules-of-the-road/"
  },
  {
    id: "ca-097",
    officialSample: false,
    category: "Right-of-Way & Turns",
    prompt: "You have stopped at a circular red light and yielded to traffic and pedestrians. If no sign prohibits it, when may you turn left on red?",
    choices: [
      "From a two-way street onto a one-way street.",
      "From a one-way street onto another one-way street.",
      "From a one-way street onto a two-way street."
    ],
    correctIndex: 1,
    explanation: "Both streets must be one-way. Stop completely, yield to vehicles, bicyclists and pedestrians, and turn only when safe. Never turn against a red arrow.",
    source: "CA Driver’s Handbook (rev. 6/2025) · p. 20",
    curriculumArea: "right-of-way",
    studyTopic: "ca-097",
    sourceUrl: "https://www.dmv.ca.gov/portal/handbook/california-driver-handbook/navigating-the-roads/",
    reviewedOn: "2026-12-22",
    handbookSourceUrl: "https://www.dmv.ca.gov/portal/handbook/california-driver-handbook/navigating-the-roads/"
  },
  {
    id: "ca-098",
    officialSample: false,
    category: "Right-of-Way & Turns",
    prompt: "When may you cross a single set of solid double yellow lines if it is safe and no signs prohibit the maneuver?",
    choices: [
      "To turn left into a driveway.",
      "To pass a slow-moving vehicle.",
      "To get around a line of stopped cars."
    ],
    correctIndex: 0,
    explanation: "You may cross a single set for a left turn into or out of a driveway or private road, or for a legal U-turn. Two sets at least two feet apart form a barrier. Cross that barrier only at designated openings.",
    source: "CA Driver’s Handbook (rev. 6/2025) · p. 13",
    curriculumArea: "lanes-passing",
    studyTopic: "ca-098",
    sourceUrl: "https://www.dmv.ca.gov/portal/handbook/california-driver-handbook/navigating-the-roads/",
    reviewedOn: "2026-12-22",
    handbookSourceUrl: "https://www.dmv.ca.gov/portal/handbook/california-driver-handbook/navigating-the-roads/"
  },
  {
    id: "ca-099",
    officialSample: false,
    category: "Right-of-Way & Turns",
    prompt: "Even with a clear view and no approaching traffic, where is a U-turn prohibited?",
    choices: [
      "At a green light where U-turns are allowed.",
      "In front of a fire station.",
      "At a designated U-turn opening in a median."
    ],
    correctIndex: 1,
    explanation: "Never turn around in front of a fire station or use its driveway to do so. U-turns are also prohibited on one-way streets, across barriers and where you cannot see 200 feet in both directions. In business districts, use an intersection or designated opening where the turn is allowed.",
    source: "CA Driver’s Handbook (rev. 6/2025) · p. 20",
    curriculumArea: "lanes-passing",
    studyTopic: "ca-099",
    sourceUrl: "https://www.dmv.ca.gov/portal/handbook/california-driver-handbook/navigating-the-roads/",
    reviewedOn: "2026-12-22",
    handbookSourceUrl: "https://www.dmv.ca.gov/portal/handbook/california-driver-handbook/navigating-the-roads/"
  },
  {
    id: "ca-100",
    officialSample: false,
    category: "Right-of-Way & Turns",
    prompt: "Two vehicles meet on a steep, narrow road with no room to pass. Which vehicle should back up?",
    choices: [
      "The vehicle facing downhill.",
      "The vehicle facing uphill.",
      "The vehicle with fewer passengers."
    ],
    correctIndex: 0,
    explanation: "The downhill driver has more control when backing up the hill and should back up far enough for the uphill vehicle to pass.",
    source: "CA Driver’s Handbook (rev. 6/2025) · p. 42",
    curriculumArea: "right-of-way",
    studyTopic: "ca-100",
    sourceUrl: "https://www.dmv.ca.gov/portal/handbook/california-driver-handbook/laws-and-rules-of-the-road/",
    reviewedOn: "2026-12-22",
    handbookSourceUrl: "https://www.dmv.ca.gov/portal/handbook/california-driver-handbook/laws-and-rules-of-the-road/"
  },
  {
    id: "ca-101",
    officialSample: false,
    category: "Right-of-Way & Turns",
    prompt: "You are driving slowly on a two-lane road where passing is unsafe. What is the fewest number of vehicles behind you that requires using a turnout?",
    choices: [
      "Three.",
      "Five.",
      "Seven."
    ],
    correctIndex: 1,
    explanation: "Use a turnout area or lane when driving slowly on a two-lane road where passing is unsafe and five or more vehicles are following you.",
    source: "CA Driver’s Handbook (rev. 6/2025) · p. 16",
    curriculumArea: "lanes-passing",
    studyTopic: "ca-101",
    sourceUrl: "https://www.dmv.ca.gov/portal/handbook/california-driver-handbook/navigating-the-roads/",
    reviewedOn: "2026-12-22",
    handbookSourceUrl: "https://www.dmv.ca.gov/portal/handbook/california-driver-handbook/navigating-the-roads/"
  },
  {
    id: "ca-102",
    officialSample: false,
    category: "Right-of-Way & Turns",
    prompt: "A pedestrian with a white cane is waiting to cross at the corner. What should you do?",
    choices: [
      "Tap your horn to let the pedestrian know you have stopped.",
      "Yield without honking and keep the crosswalk clear.",
      "Pull partway into the crosswalk so other drivers stop."
    ],
    correctIndex: 1,
    explanation: "Pedestrians using guide dogs or white canes have the right-of-way. Keep the crosswalk clear and do not honk. Watch for the pedestrian pulling in their cane and stepping away, which usually means you may go.",
    source: "CA Driver’s Handbook (rev. 6/2025) · p. 42",
    curriculumArea: "right-of-way",
    studyTopic: "ca-102",
    sourceUrl: "https://www.dmv.ca.gov/portal/handbook/california-driver-handbook/laws-and-rules-of-the-road/",
    reviewedOn: "2026-12-22",
    handbookSourceUrl: "https://www.dmv.ca.gov/portal/handbook/california-driver-handbook/laws-and-rules-of-the-road/"
  },
  {
    id: "ca-103",
    officialSample: true,
    category: "Right-of-Way & Turns",
    prompt: "Your light turns green while a person in a wheelchair is crossing in front of you. The DON’T WALK sign is flashing. What should you do?",
    choices: [
      "Wait behind the crosswalk until the person finishes crossing.",
      "Drive around the person once the pedestrian signal stops flashing.",
      "Move into the crosswalk as soon as your lane starts moving."
    ],
    correctIndex: 0,
    explanation: "A person using a wheelchair is a pedestrian. You must yield even when your light is green and DON’T WALK is flashing. Older pedestrians and people with disabilities may need extra time to cross.",
    source: "DMV public sample 2 (adapted) · Handbook pp. 35, 41",
    curriculumArea: "right-of-way",
    studyTopic: "ca-103",
    sourceUrl: "https://www.dmv.ca.gov/portal/driver-education-and-safety/educational-materials/sample-driver-license-dl-knowledge-tests/sample-class-c-written-test-2/",
    reviewedOn: "2026-12-22",
    handbookSourceUrl: "https://www.dmv.ca.gov/portal/handbook/california-driver-handbook/laws-and-rules-of-the-road/"
  },
  {
    id: "ca-104",
    officialSample: false,
    category: "Right-of-Way & Turns",
    prompt: "How long should you signal before changing lanes on a freeway?",
    choices: [
      "At least five seconds.",
      "At least three seconds.",
      "At least two seconds."
    ],
    correctIndex: 0,
    explanation: "Signal at least five seconds before changing lanes on a freeway. When already in the proper exit lane, signal five seconds—approximately 400 feet—before the highway exit. Continue checking traffic and blind spots.",
    source: "CA Driver’s Handbook (rev. 6/2025) · pp. 11, 23",
    curriculumArea: "lanes-passing",
    studyTopic: "ca-104",
    sourceUrl: "https://www.dmv.ca.gov/portal/handbook/california-driver-handbook/introduction-to-driving/",
    reviewedOn: "2026-12-22",
    handbookSourceUrl: "https://www.dmv.ca.gov/portal/handbook/california-driver-handbook/introduction-to-driving/"
  },
  {
    id: "ca-105",
    officialSample: false,
    category: "Right-of-Way & Turns",
    prompt: "What does a white diamond painted in a freeway lane mean?",
    choices: [
      "It is a carpool lane.",
      "It is a passing lane.",
      "It is an exit lane."
    ],
    correctIndex: 0,
    explanation: "The handbook identifies an HOV lane by a diamond symbol and the words Carpool Lane. Check posted signs for the required number of occupants and operating hours. Use designated entrances and exits.",
    source: "CA Driver’s Handbook (rev. 6/2025) · p. 16",
    curriculumArea: "lanes-passing",
    studyTopic: "ca-105",
    sourceUrl: "https://www.dmv.ca.gov/portal/handbook/california-driver-handbook/navigating-the-roads/",
    reviewedOn: "2026-12-22",
    handbookSourceUrl: "https://www.dmv.ca.gov/portal/handbook/california-driver-handbook/navigating-the-roads/"
  },
  {
    id: "ca-106",
    officialSample: true,
    category: "Right-of-Way & Turns",
    prompt: "You are preparing to turn right. How far before the turn may you enter a bicycle lane if it is safe?",
    choices: [
      "200 feet.",
      "300 feet.",
      "500 feet."
    ],
    correctIndex: 0,
    explanation: "Check mirrors and your right blind spot, yield to bicyclists, and enter the bicycle lane no more than 200 feet before the right turn when safe. Do not cut across a bicyclist’s path.",
    source: "DMV public sample 3 (adapted) · Handbook p. 18",
    curriculumArea: "lanes-passing",
    studyTopic: "ca-106",
    sourceUrl: "https://www.dmv.ca.gov/portal/driver-education-and-safety/educational-materials/sample-driver-license-dl-knowledge-tests/sample-class-c-drivers-written-test-3/",
    reviewedOn: "2026-12-22",
    handbookSourceUrl: "https://www.dmv.ca.gov/portal/handbook/california-driver-handbook/navigating-the-roads/"
  },
  {
    id: "ca-107",
    officialSample: false,
    category: "Safe Driving & Sharing the Road",
    prompt: "An emergency vehicle is stopped on the shoulder with its lights flashing. The next lane is clear. What should you do?",
    choices: [
      "Stay in your lane and reduce your speed.",
      "Slow down and move over one lane.",
      "Move over and keep your current speed."
    ],
    correctIndex: 1,
    explanation: "The handbook directs drivers approaching a stationary emergency vehicle with flashing emergency signal lights to move over and slow down. Make any lane change safely.",
    source: "CA Driver’s Handbook (rev. 6/2025) · p. 45",
    curriculumArea: "sharing-road",
    studyTopic: "ca-107",
    sourceUrl: "https://www.dmv.ca.gov/portal/handbook/california-driver-handbook/laws-and-rules-of-the-road-cont1/",
    reviewedOn: "2026-12-22",
    handbookSourceUrl: "https://www.dmv.ca.gov/portal/handbook/california-driver-handbook/laws-and-rules-of-the-road-cont1/"
  },
  {
    id: "ca-108",
    officialSample: false,
    category: "Safe Driving & Sharing the Road",
    prompt: "You cannot change lanes to pass a bicyclist. What is the minimum space you must leave between your vehicle and the bicycle?",
    choices: [
      "Two feet.",
      "Three feet.",
      "Five feet."
    ],
    correctIndex: 1,
    explanation: "When you cannot change lanes, allow at least three feet between the vehicle and bicyclist. If three feet cannot be provided, do not pass until it can be given.",
    source: "CA Driver’s Handbook (rev. 6/2025) · p. 48",
    curriculumArea: "lanes-passing",
    studyTopic: "ca-108",
    sourceUrl: "https://www.dmv.ca.gov/portal/handbook/california-driver-handbook/laws-and-rules-of-the-road-cont1/",
    reviewedOn: "2026-12-22",
    handbookSourceUrl: "https://www.dmv.ca.gov/portal/handbook/california-driver-handbook/laws-and-rules-of-the-road-cont1/"
  },
  {
    id: "ca-109",
    officialSample: false,
    category: "Safe Driving & Sharing the Road",
    prompt: "You are in an intersection when an ambulance approaches with its siren and red lights on. What should you do?",
    choices: [
      "Clear the intersection, pull to the right and stop.",
      "Stop in the intersection and let the ambulance pass.",
      "Clear the intersection and slow down in your lane."
    ],
    correctIndex: 0,
    explanation: "Drive to the right edge and stop until the emergency vehicle passes. If you are already in an intersection, continue through it first, then move right as soon as safe and stop.",
    source: "CA Driver’s Handbook (rev. 6/2025) · p. 45",
    curriculumArea: "sharing-road",
    studyTopic: "ca-109",
    sourceUrl: "https://www.dmv.ca.gov/portal/handbook/california-driver-handbook/laws-and-rules-of-the-road-cont1/",
    reviewedOn: "2026-12-22",
    handbookSourceUrl: "https://www.dmv.ca.gov/portal/handbook/california-driver-handbook/laws-and-rules-of-the-road-cont1/"
  },
  {
    id: "ca-110",
    officialSample: false,
    category: "Safe Driving & Sharing the Road",
    prompt: "A stopped school bus has its red lights flashing. When may you continue without stopping?",
    choices: [
      "You are on the opposite side of a divided highway.",
      "You are in the lane beside the bus on a divided highway.",
      "You are facing the bus on an undivided two-lane road."
    ],
    correctIndex: 0,
    explanation: "You must stop from both directions for a school bus flashing red lights, EXCEPT when you are on the opposite side of a divided highway or a highway with two or more lanes in each direction.",
    source: "CA Driver’s Handbook (rev. 6/2025) · p. 51",
    curriculumArea: "sharing-road",
    studyTopic: "ca-110",
    sourceUrl: "https://www.dmv.ca.gov/portal/handbook/california-driver-handbook/laws-and-rules-of-the-road-cont1/",
    reviewedOn: "2026-12-22",
    handbookSourceUrl: "https://www.dmv.ca.gov/portal/handbook/california-driver-handbook/laws-and-rules-of-the-road-cont1/"
  },
  {
    id: "ca-111",
    officialSample: false,
    category: "Safe Driving & Sharing the Road",
    prompt: "On a dry road in normal traffic, what minimum following distance should you allow?",
    choices: [
      "Two seconds.",
      "Three seconds.",
      "Five seconds."
    ],
    correctIndex: 1,
    explanation: "Use the three-second rule in normal conditions. Increase space when conditions require it, such as poor weather, a tailgater behind you, or following a motorcyclist on metal surfaces or gravel. For a tailgater, maintain course and speed, then merge right when safe.",
    source: "CA Driver’s Handbook (rev. 6/2025) · p. 57",
    curriculumArea: "safe-driving",
    studyTopic: "ca-111",
    sourceUrl: "https://www.dmv.ca.gov/portal/handbook/california-driver-handbook/safe-driving/",
    reviewedOn: "2026-12-22",
    handbookSourceUrl: "https://www.dmv.ca.gov/portal/handbook/california-driver-handbook/safe-driving/"
  },
  {
    id: "ca-112",
    officialSample: false,
    category: "Safe Driving & Sharing the Road",
    prompt: "Your car starts to hydroplane. What should you do?",
    choices: [
      "Brake lightly while steering toward the shoulder.",
      "Ease off the gas and steer straight without braking.",
      "Hold your speed and steer toward the tire tracks ahead."
    ],
    correctIndex: 1,
    explanation: "Hydroplaning happens when tires ride on a layer of water. Ease off the gas, do not brake or turn sharply, and let the car slow gradually until your tires regain grip.",
    source: "CA Driver’s Handbook (rev. 6/2025) · p. 62",
    curriculumArea: "emergencies",
    studyTopic: "ca-112",
    sourceUrl: "https://www.dmv.ca.gov/portal/handbook/california-driver-handbook/safe-driving/",
    reviewedOn: "2026-12-22",
    handbookSourceUrl: "https://www.dmv.ca.gov/portal/handbook/california-driver-handbook/safe-driving/"
  },
  {
    id: "ca-113",
    officialSample: false,
    category: "Safe Driving & Sharing the Road",
    prompt: "Which lights should you use if you must drive in dense fog?",
    choices: [
      "High-beam headlights.",
      "Low-beam headlights.",
      "Parking lights alone."
    ],
    correctIndex: 1,
    explanation: "Always use low-beam headlights in fog, rain, or snow. High beams reflect off moisture droplets back into your eyes and reduce visibility.",
    source: "CA Driver’s Handbook (rev. 6/2025) · p. 64",
    curriculumArea: "safe-driving",
    studyTopic: "ca-113",
    sourceUrl: "https://www.dmv.ca.gov/portal/handbook/california-driver-handbook/safe-driving/",
    reviewedOn: "2026-12-22",
    handbookSourceUrl: "https://www.dmv.ca.gov/portal/handbook/california-driver-handbook/safe-driving/"
  },
  {
    id: "ca-115",
    officialSample: false,
    category: "Safe Driving & Sharing the Road",
    prompt: "Blowing dust makes it hard to see other vehicles. Besides slowing down, which lights should you use?",
    choices: [
      "Headlights.",
      "Parking lights.",
      "Emergency flashers."
    ],
    correctIndex: 0,
    explanation: "Use headlights when dust, smoke, clouds or fog obscure other vehicles, or when it is too dark to see 1,000 feet ahead. Parking lights alone are insufficient. Use low beams when bad weather requires your wipers.",
    source: "CA Driver’s Handbook (rev. 6/2025) · p. 11",
    curriculumArea: "safe-driving",
    studyTopic: "ca-115",
    sourceUrl: "https://www.dmv.ca.gov/portal/handbook/california-driver-handbook/introduction-to-driving/",
    reviewedOn: "2026-12-22",
    handbookSourceUrl: "https://www.dmv.ca.gov/portal/handbook/california-driver-handbook/introduction-to-driving/"
  },
  {
    id: "ca-117",
    officialSample: false,
    category: "Safe Driving & Sharing the Road",
    prompt: "Where should you look if an oncoming driver’s high beams make it hard to see?",
    choices: [
      "At the centerline between the vehicles.",
      "At the left edge of the oncoming car.",
      "At the right edge of your lane."
    ],
    correctIndex: 2,
    explanation: "Do not look directly into oncoming headlights. Look toward the right edge of your lane, watch the other vehicle out of the corner of your eye, and do not retaliate with high beams.",
    source: "CA Driver’s Handbook (rev. 6/2025) · p. 59",
    curriculumArea: "safe-driving",
    studyTopic: "ca-117",
    sourceUrl: "https://www.dmv.ca.gov/portal/handbook/california-driver-handbook/safe-driving/",
    reviewedOn: "2026-12-22",
    handbookSourceUrl: "https://www.dmv.ca.gov/portal/handbook/california-driver-handbook/safe-driving/"
  },
  {
    id: "ca-119",
    officialSample: false,
    category: "Safe Driving & Sharing the Road",
    prompt: "Why should you leave extra space when passing a bicyclist riding next to parked cars?",
    choices: [
      "The rider may move left to avoid an opening door.",
      "The rider must move left at every driveway.",
      "The rider must stop beside each occupied car."
    ],
    correctIndex: 0,
    explanation: "Give bicyclists space so they are not forced into parked vehicles or opening doors. Anticipate that they may move away from this hazard.",
    source: "CA Driver’s Handbook (rev. 6/2025) · p. 48",
    curriculumArea: "sharing-road",
    studyTopic: "ca-119",
    sourceUrl: "https://www.dmv.ca.gov/portal/handbook/california-driver-handbook/laws-and-rules-of-the-road-cont1/",
    reviewedOn: "2026-12-22",
    handbookSourceUrl: "https://www.dmv.ca.gov/portal/handbook/california-driver-handbook/laws-and-rules-of-the-road-cont1/"
  },
  {
    id: "ca-120",
    officialSample: false,
    category: "Safe Driving & Sharing the Road",
    prompt: "Your rear wheels skid to the right on a slippery road. What should you do?",
    choices: [
      "Ease off the gas and steer right without braking.",
      "Ease off the gas and steer left without braking.",
      "Apply the brakes lightly and hold the wheel straight."
    ],
    correctIndex: 0,
    explanation: "For a slippery-surface skid, slowly remove your foot from the accelerator, do not use the brakes, turn the steering wheel in the direction of the skid, and try to get a wheel on dry pavement.",
    source: "CA Driver’s Handbook (rev. 6/2025) · p. 60",
    curriculumArea: "emergencies",
    studyTopic: "ca-120",
    sourceUrl: "https://www.dmv.ca.gov/portal/handbook/california-driver-handbook/safe-driving/",
    reviewedOn: "2026-12-22",
    handbookSourceUrl: "https://www.dmv.ca.gov/portal/handbook/california-driver-handbook/safe-driving/"
  },
  {
    id: "ca-121",
    officialSample: false,
    category: "Safe Driving & Sharing the Road",
    prompt: "A tire blows out while you are driving. What should you do first?",
    choices: [
      "Take your foot off the gas at once and steer toward the shoulder.",
      "Grip the wheel with both hands and hold your speed if safe.",
      "Apply steady brake pressure and move toward the shoulder."
    ],
    correctIndex: 1,
    explanation: "Do not brake suddenly or abruptly lift off the accelerator. Hold the wheel with both hands, maintain speed if possible and safe, gradually release the accelerator, and correct steering to stabilize. Once stable, continue slowing and pull off where safe.",
    source: "CA Driver’s Handbook (rev. 6/2025) · p. 68",
    curriculumArea: "emergencies",
    studyTopic: "ca-121",
    sourceUrl: "https://www.dmv.ca.gov/portal/handbook/california-driver-handbook/safe-driving-cont2/",
    reviewedOn: "2026-12-22",
    handbookSourceUrl: "https://www.dmv.ca.gov/portal/handbook/california-driver-handbook/safe-driving-cont2/"
  },
  {
    id: "ca-122",
    officialSample: false,
    category: "Safe Driving & Sharing the Road",
    prompt: "On a narrow mountain road, you cannot see 200 feet ahead around a bend. How should you warn oncoming drivers?",
    choices: [
      "Sound your horn.",
      "Flash your headlights.",
      "Use your hazard lights."
    ],
    correctIndex: 0,
    explanation: "Use the horn to alert oncoming traffic on a narrow mountain road when you cannot see at least 200 feet ahead.",
    source: "CA Driver’s Handbook (rev. 6/2025) · p. 11",
    curriculumArea: "sharing-road",
    studyTopic: "ca-122",
    sourceUrl: "https://www.dmv.ca.gov/portal/handbook/california-driver-handbook/introduction-to-driving/",
    reviewedOn: "2026-12-22",
    handbookSourceUrl: "https://www.dmv.ca.gov/portal/handbook/california-driver-handbook/introduction-to-driving/"
  },
  {
    id: "ca-123",
    officialSample: false,
    category: "Rules of the Road",
    prompt: "When is a child under two exempt from the rear-facing car seat requirement?",
    choices: [
      "The child weighs at least 40 pounds or is at least 40 inches tall.",
      "The child weighs at least 30 pounds or is at least 36 inches tall.",
      "The child weighs at least 35 pounds or is at least 38 inches tall."
    ],
    correctIndex: 0,
    explanation: "Children under two must ride rear-facing unless they weigh at least 40 pounds or are at least 40 inches tall (3 feet 4 inches). Keep rear-facing restraints out of the front seat of a vehicle equipped with an airbag.",
    source: "CA Driver’s Handbook (rev. 6/2025) · p. 66",
    curriculumArea: "safe-driving",
    studyTopic: "ca-123",
    sourceUrl: "https://www.dmv.ca.gov/portal/handbook/california-driver-handbook/safe-driving-cont1/",
    reviewedOn: "2026-12-22",
    handbookSourceUrl: "https://www.dmv.ca.gov/portal/handbook/california-driver-handbook/safe-driving-cont1/"
  },
  {
    id: "ca-124",
    officialSample: false,
    category: "Safe Driving & Sharing the Road",
    prompt: "A six-year-old is 4 feet 2 inches tall. Your car has a usable rear seat and no exception applies. How must the child ride?",
    choices: [
      "In a suitable child restraint in the back seat.",
      "In a suitable child restraint in the front seat.",
      "With just a lap and shoulder belt in the back seat."
    ],
    correctIndex: 0,
    explanation: "This six-year-old is shorter than 4 feet 9 inches and must ride properly secured in a suitable child restraint in the back seat. No front-seat exception applies here. Check the fit as the child grows.",
    source: "CA Driver’s Handbook (rev. 6/2025) · p. 66",
    curriculumArea: "safe-driving",
    studyTopic: "ca-124",
    sourceUrl: "https://www.dmv.ca.gov/portal/handbook/california-driver-handbook/safe-driving-cont1/",
    reviewedOn: "2026-12-22",
    handbookSourceUrl: "https://www.dmv.ca.gov/portal/handbook/california-driver-handbook/safe-driving-cont1/"
  },
  {
    id: "ca-125",
    officialSample: false,
    category: "Rules of the Road",
    prompt: "On a hot day, what can happen to a child left in a parked car with the windows open an inch?",
    choices: [
      "The child can suffer heat stroke within a short time.",
      "The child stays cool if the car is parked in the shade.",
      "The child stays at the outside temperature as air circulates."
    ],
    correctIndex: 0,
    explanation: "A cracked window does not prevent dangerous heating. Never leave children or pets in a hot vehicle. Supervision rules do not make hazardous heat safe.",
    source: "CA Driver’s Handbook (rev. 6/2025) · p. 67",
    curriculumArea: "safe-driving",
    studyTopic: "ca-125",
    sourceUrl: "https://www.dmv.ca.gov/portal/handbook/california-driver-handbook/safe-driving-cont1/",
    reviewedOn: "2026-12-22",
    handbookSourceUrl: "https://www.dmv.ca.gov/portal/handbook/california-driver-handbook/safe-driving-cont1/"
  },
  {
    id: "ca-126",
    officialSample: false,
    category: "Rules of the Road",
    prompt: "May you smoke a cigarette in your vehicle with a 17-year-old passenger?",
    choices: [
      "No, the passenger is under 18.",
      "Yes, if a window is rolled down.",
      "Yes, if the passenger agrees."
    ],
    correctIndex: 0,
    explanation: "You can be fined for smoking a cigarette, cigar or pipe in a vehicle with anyone under 18. An open window or the minor’s permission does not change the rule.",
    source: "CA Driver’s Handbook (rev. 6/2025) · p. 52",
    curriculumArea: "safe-driving",
    studyTopic: "ca-126",
    sourceUrl: "https://www.dmv.ca.gov/portal/handbook/california-driver-handbook/laws-and-rules-of-the-road-cont2/",
    reviewedOn: "2026-12-22",
    handbookSourceUrl: "https://www.dmv.ca.gov/portal/handbook/california-driver-handbook/laws-and-rules-of-the-road-cont2/"
  },
  {
    id: "ca-127",
    officialSample: false,
    category: "Rules of the Road",
    prompt: "If you can still control the car, what minimum distance should you keep between your breastbone and the steering wheel airbag?",
    choices: [
      "10 inches.",
      "6 inches.",
      "8 inches."
    ],
    correctIndex: 0,
    explanation: "Sit at least 10 inches from the steering wheel airbag if you can maintain full control. If you cannot safely sit that far away, consult the vehicle dealer or manufacturer about adjustments.",
    source: "CA Driver’s Handbook (rev. 6/2025) · p. 67",
    curriculumArea: "safe-driving",
    studyTopic: "ca-127",
    sourceUrl: "https://www.dmv.ca.gov/portal/handbook/california-driver-handbook/safe-driving-cont1/",
    reviewedOn: "2026-12-22",
    handbookSourceUrl: "https://www.dmv.ca.gov/portal/handbook/california-driver-handbook/safe-driving-cont1/"
  },
  {
    id: "ca-128",
    officialSample: false,
    category: "Rules of the Road",
    prompt: "How should you use your hands when steering with the push-pull method?",
    choices: [
      "Start at 9 and 3 and keep each hand on its side.",
      "Start at 9 and 3 and cross your hands as you turn.",
      "Start at 10 and 2 and reach across the wheel."
    ],
    correctIndex: 0,
    explanation: "For push-pull steering, start at 9 and 3 or 8 and 4 o’clock. Keep each hand on its side of the wheel as you turn.",
    source: "CA Driver’s Handbook (rev. 6/2025) · p. 9",
    curriculumArea: "safe-driving",
    studyTopic: "ca-128",
    sourceUrl: "https://www.dmv.ca.gov/portal/handbook/california-driver-handbook/introduction-to-driving/",
    reviewedOn: "2026-12-22",
    handbookSourceUrl: "https://www.dmv.ca.gov/portal/handbook/california-driver-handbook/introduction-to-driving/"
  },
  {
    id: "ca-129",
    officialSample: false,
    category: "Rules of the Road",
    prompt: "How soon must you notify DMV after changing your home address?",
    choices: [
      "Within 5 days.",
      "Within 10 days.",
      "Within 30 days."
    ],
    correctIndex: 1,
    explanation: "California law requires notifying the DMV within 10 days of changing your residential or mailing address.",
    source: "CA Driver’s Handbook (rev. 6/2025) · p. 8",
    curriculumArea: "safe-driving",
    studyTopic: "ca-129",
    sourceUrl: "https://www.dmv.ca.gov/portal/handbook/california-driver-handbook/changing-replacing-and-renewing-your-drivers-license/",
    reviewedOn: "2026-12-22",
    handbookSourceUrl: "https://www.dmv.ca.gov/portal/handbook/california-driver-handbook/changing-replacing-and-renewing-your-drivers-license/"
  },
  {
    id: "ca-130",
    officialSample: false,
    category: "Teen Permit & Alcohol/Drugs",
    prompt: "You are under 18. How long must you hold an instruction permit before scheduling your driving test?",
    choices: [
      "At least 3 months.",
      "At least 6 months.",
      "At least 12 months."
    ],
    correctIndex: 1,
    explanation: "While still under 18, hold an instruction permit from California or another state for at least six months before scheduling the test. Also complete driver education/training and the required supervised practice.",
    source: "CA Driver’s Handbook (rev. 6/2025) · p. 3",
    curriculumArea: "teen-rules",
    studyTopic: "ca-130",
    sourceUrl: "https://www.dmv.ca.gov/portal/handbook/california-driver-handbook/getting-an-instruction-permit-and-drivers-license/",
    reviewedOn: "2026-12-22",
    studyStrand: "permit-practice",
    handbookSourceUrl: "https://www.dmv.ca.gov/portal/handbook/california-driver-handbook/getting-an-instruction-permit-and-drivers-license/"
  },
  {
    id: "ca-131",
    officialSample: false,
    category: "Teen Permit & Alcohol/Drugs",
    prompt: "What is the minimum supervised driving practice required for a provisional license before age 18?",
    choices: [
      "40 hours, including 10 hours at night.",
      "50 hours, including 10 hours at night.",
      "50 hours, including 15 hours at night."
    ],
    correctIndex: 1,
    explanation: "Complete at least 50 hours of practice with a California-licensed driver who is at least 25 years old. At least 10 hours must be at night.",
    source: "CA Driver’s Handbook (rev. 6/2025) · p. 3",
    curriculumArea: "teen-rules",
    studyTopic: "ca-131",
    sourceUrl: "https://www.dmv.ca.gov/portal/handbook/california-driver-handbook/getting-an-instruction-permit-and-drivers-license/",
    reviewedOn: "2026-12-22",
    studyStrand: "permit-practice",
    handbookSourceUrl: "https://www.dmv.ca.gov/portal/handbook/california-driver-handbook/getting-an-instruction-permit-and-drivers-license/"
  },
  {
    id: "ca-132",
    officialSample: false,
    category: "Teen Permit & Alcohol/Drugs",
    prompt: "You are 16 and have a validated permit. Which 25-year-old may supervise your driving practice?",
    choices: [
      "A California-licensed driver seated beside you.",
      "A California-licensed driver seated behind you.",
      "A driver seated beside you with only a Nevada license."
    ],
    correctIndex: 0,
    explanation: "For ordinary supervised permit practice, the handbook requires a California-licensed adult at least 25 years old for a minor, seated close enough to take control. A permit does not authorize driving alone.",
    source: "CA Driver’s Handbook (rev. 6/2025) · p. 3",
    curriculumArea: "teen-rules",
    studyTopic: "ca-132",
    sourceUrl: "https://www.dmv.ca.gov/portal/handbook/california-driver-handbook/getting-an-instruction-permit-and-drivers-license/",
    reviewedOn: "2026-12-22",
    studyStrand: "permit-practice",
    handbookSourceUrl: "https://www.dmv.ca.gov/portal/handbook/california-driver-handbook/getting-an-instruction-permit-and-drivers-license/"
  },
  {
    id: "ca-133",
    officialSample: false,
    category: "Teen Permit & Alcohol/Drugs",
    prompt: "You are 16, licensed for three months and want to drive an 18-year-old friend. Without a written exception, which neighbor can supervise you?",
    choices: [
      "A 21-year-old neighbor with a California license.",
      "A 25-year-old neighbor with a California license.",
      "A 25-year-old neighbor with an instruction permit."
    ],
    correctIndex: 1,
    explanation: "During the first 12 months while you are under 18, carrying a passenger under 20 generally requires a parent, guardian or another California-licensed driver age 25 or older. The licensed 25-year-old meets this rule.",
    source: "CA Driver’s Handbook (rev. 6/2025) · p. 4",
    curriculumArea: "teen-rules",
    studyTopic: "ca-133",
    sourceUrl: "https://www.dmv.ca.gov/portal/handbook/california-driver-handbook/getting-an-instruction-permit-and-drivers-license/",
    reviewedOn: "2026-12-22",
    studyStrand: "provisional-limits",
    handbookSourceUrl: "https://www.dmv.ca.gov/portal/handbook/california-driver-handbook/getting-an-instruction-permit-and-drivers-license/"
  },
  {
    id: "ca-134",
    officialSample: false,
    category: "Teen Permit & Alcohol/Drugs",
    prompt: "You are 17 and have a hands-free phone. When may you use it while driving?",
    choices: [
      "To call for emergency help.",
      "To answer a parent’s call.",
      "To reply to a text by voice."
    ],
    correctIndex: 0,
    explanation: "Drivers under 18 may call for emergency assistance. Even with hands-free equipment, they may not answer routine calls or send or reply to texts while driving.",
    source: "CA Driver’s Handbook (rev. 6/2025) · p. 71",
    curriculumArea: "teen-rules",
    studyTopic: "ca-134",
    sourceUrl: "https://www.dmv.ca.gov/portal/handbook/california-driver-handbook/safe-driving-cont2/",
    reviewedOn: "2026-12-22",
    studyStrand: "minor-phone",
    handbookSourceUrl: "https://www.dmv.ca.gov/portal/handbook/california-driver-handbook/safe-driving-cont2/"
  },
  {
    id: "ca-135",
    officialSample: false,
    category: "Teen Permit & Alcohol/Drugs",
    prompt: "What blood alcohol concentration (BAC) limit applies to drivers under 21 and drivers on DUI probation?",
    choices: [
      "0.01%.",
      "0.04%.",
      "0.08%."
    ],
    correctIndex: 0,
    explanation: "Driving with a BAC of 0.01% or higher is illegal if you are under 21. The same threshold applies at any age on DUI probation.",
    source: "CA Driver’s Handbook (rev. 6/2025) · p. 73",
    curriculumArea: "alcohol-drugs",
    studyTopic: "ca-135",
    sourceUrl: "https://www.dmv.ca.gov/portal/handbook/california-driver-handbook/alcohol-and-drugs/",
    reviewedOn: "2026-12-22",
    handbookSourceUrl: "https://www.dmv.ca.gov/portal/handbook/california-driver-handbook/alcohol-and-drugs/"
  },
  {
    id: "ca-136",
    officialSample: false,
    category: "Teen Permit & Alcohol/Drugs",
    prompt: "You are 30, driving your own car alone and not on DUI probation. What is the blood alcohol concentration (BAC) limit?",
    choices: [
      "0.05%.",
      "0.08%.",
      "0.10%."
    ],
    correctIndex: 1,
    explanation: "The ordinary adult threshold is 0.08% or higher. The handbook lists lower thresholds for drivers under 21, DUI probation, commercial-license-required vehicles, and carrying a passenger for hire. Impairment can also lead to DUI consequences below the numerical limit.",
    source: "CA Driver’s Handbook (rev. 6/2025) · p. 73",
    curriculumArea: "alcohol-drugs",
    studyTopic: "ca-136",
    sourceUrl: "https://www.dmv.ca.gov/portal/handbook/california-driver-handbook/alcohol-and-drugs/",
    reviewedOn: "2026-12-22",
    handbookSourceUrl: "https://www.dmv.ca.gov/portal/handbook/california-driver-handbook/alcohol-and-drugs/"
  },
  {
    id: "ca-137",
    officialSample: false,
    category: "Teen Permit & Alcohol/Drugs",
    prompt: "What can DMV do if you refuse a required chemical test after a DUI arrest?",
    choices: [
      "Suspend or revoke your driving privilege.",
      "Restrict you to driving during daylight hours.",
      "Allow you to drive until your license expires."
    ],
    correctIndex: 0,
    explanation: "Driving in California includes consent to DUI chemical testing as described in the handbook. A preliminary alcohol screening or breath test may still be followed by blood or urine testing for drugs. Refusal can result in DMV suspension or revocation.",
    source: "CA Driver’s Handbook (rev. 6/2025) · p. 74",
    curriculumArea: "alcohol-drugs",
    studyTopic: "ca-137",
    sourceUrl: "https://www.dmv.ca.gov/portal/handbook/california-driver-handbook/alcohol-and-drugs/",
    reviewedOn: "2026-12-22",
    handbookSourceUrl: "https://www.dmv.ca.gov/portal/handbook/california-driver-handbook/alcohol-and-drugs/"
  },
  {
    id: "ca-138",
    officialSample: false,
    category: "Teen Permit & Alcohol/Drugs",
    prompt: "A medicine you bought legally impairs your driving. Which statement is true?",
    choices: [
      "You can be charged with driving under the influence.",
      "You may drive if you took the recommended dose.",
      "You may drive if you bought it without a prescription."
    ],
    correctIndex: 0,
    explanation: "DUI laws cover drugs and alcohol that impair driving, including cannabis, prescriptions, over-the-counter medicines and alcohol in cough syrup. A legal purchase does not make impaired driving lawful.",
    source: "CA Driver’s Handbook (rev. 6/2025) · p. 72",
    curriculumArea: "alcohol-drugs",
    studyTopic: "ca-138",
    sourceUrl: "https://www.dmv.ca.gov/portal/handbook/california-driver-handbook/alcohol-and-drugs/",
    reviewedOn: "2026-12-22",
    handbookSourceUrl: "https://www.dmv.ca.gov/portal/handbook/california-driver-handbook/alcohol-and-drugs/"
  },
  {
    id: "ca-139",
    officialSample: true,
    category: "Teen Permit & Alcohol/Drugs",
    prompt: "You are over 21 and carrying an opened bottle of wine in your car. Where may you keep it?",
    choices: [
      "In a locked glove compartment.",
      "In the trunk of the car.",
      "In a bag under the rear seat."
    ],
    correctIndex: 1,
    explanation: "Keep an opened alcohol container in the trunk or another area where passengers do not sit. The glove compartment is not allowed. Never drink alcohol or use cannabis while driving.",
    source: "DMV public sample 4 (adapted) · Handbook p. 72",
    curriculumArea: "alcohol-drugs",
    studyTopic: "ca-139",
    sourceUrl: "https://www.dmv.ca.gov/portal/driver-education-and-safety/educational-materials/sample-driver-license-dl-knowledge-tests/sample-class-c-written-test-4/",
    reviewedOn: "2026-12-22",
    handbookSourceUrl: "https://www.dmv.ca.gov/portal/handbook/california-driver-handbook/alcohol-and-drugs/"
  },
  {
    id: "ca-140",
    officialSample: false,
    category: "Teen Permit & Alcohol/Drugs",
    prompt: "What is the minimum number of points in 12 months that can lead to a negligent-driver suspension for an adult?",
    choices: [
      "4 points.",
      "6 points.",
      "8 points."
    ],
    correctIndex: 0,
    explanation: "DMV may suspend an adult’s license for 4 points in 12 months, 6 in 24 months or 8 in 36 months. DMV gives notice of its action and the right to a hearing. Minors have separate, stricter rules for collisions and convictions.",
    source: "CA Driver’s Handbook (rev. 6/2025) · p. 54",
    curriculumArea: "safe-driving",
    studyTopic: "ca-140",
    sourceUrl: "https://www.dmv.ca.gov/portal/handbook/california-driver-handbook/laws-and-rules-of-the-road-cont2/",
    reviewedOn: "2026-12-22",
    handbookSourceUrl: "https://www.dmv.ca.gov/portal/handbook/california-driver-handbook/laws-and-rules-of-the-road-cont2/"
  },
  {
    id: "ca-141",
    officialSample: false,
    category: "Teen Permit & Alcohol/Drugs",
    prompt: "In your first year as a minor driver, you have one at-fault collision and one traffic conviction. What restriction applies?",
    choices: [
      "30 days of supervision by a licensed adult age 25 or older.",
      "60 days of supervision by a licensed adult age 18 or older.",
      "90 days of supervision by a licensed adult age 21 or older."
    ],
    correctIndex: 0,
    explanation: "Two at-fault collisions, two traffic convictions or one of each in the first 12 months mean you can drive for 30 days only with a licensed adult age 25 or older. Three such events bring a six-month suspension and one year of probation. Turning 18 does not erase or end existing restrictions, suspensions, or probation sentences.",
    source: "CA Driver’s Handbook (rev. 6/2025) · p. 55",
    curriculumArea: "teen-rules",
    studyTopic: "ca-141",
    sourceUrl: "https://www.dmv.ca.gov/portal/handbook/california-driver-handbook/laws-and-rules-of-the-road-cont2/",
    reviewedOn: "2026-12-22",
    studyStrand: "teen-responsibilities",
    handbookSourceUrl: "https://www.dmv.ca.gov/portal/handbook/california-driver-handbook/laws-and-rules-of-the-road-cont2/"
  },
  {
    id: "ca-142",
    officialSample: false,
    category: "Teen Permit & Alcohol/Drugs",
    prompt: "How long does a DUI conviction stay on your California driving record?",
    choices: [
      "10 years.",
      "3 years.",
      "7 years."
    ],
    correctIndex: 0,
    explanation: "DUI convictions remain on your driving record for 10 years. Another DUI during that period can bring an additional penalty.",
    source: "CA Driver’s Handbook (rev. 6/2025) · p. 74",
    curriculumArea: "alcohol-drugs",
    studyTopic: "ca-142",
    sourceUrl: "https://www.dmv.ca.gov/portal/handbook/california-driver-handbook/alcohol-and-drugs/",
    reviewedOn: "2026-12-22",
    handbookSourceUrl: "https://www.dmv.ca.gov/portal/handbook/california-driver-handbook/alcohol-and-drugs/"
  },
  {
    id: "ca-143",
    officialSample: false,
    category: "Rules of the Road",
    prompt: "You pull over for a traffic stop. While the officer approaches, what should you do?",
    choices: [
      "Reach into the glove compartment for your registration.",
      "Stay in the vehicle with your hands in plain sight.",
      "Step out of the vehicle with your license in hand."
    ],
    correctIndex: 1,
    explanation: "Signal right, pull completely onto the right shoulder, turn off your radio, roll down your window, keep your hands in clear view, and remain inside your vehicle unless directed to get out by the officer.",
    source: "CA Driver’s Handbook (rev. 6/2025) · p. 29",
    curriculumArea: "safe-driving",
    studyTopic: "ca-143",
    sourceUrl: "https://www.dmv.ca.gov/portal/handbook/california-driver-handbook/navigating-the-roads-cont1/",
    reviewedOn: "2026-12-22",
    handbookSourceUrl: "https://www.dmv.ca.gov/portal/handbook/california-driver-handbook/navigating-the-roads-cont1/"
  },
  {
    id: "ca-144",
    officialSample: false,
    category: "Rules of the Road",
    prompt: "What documents must you show an officer during a traffic stop?",
    choices: [
      "Your license, registration and proof of insurance.",
      "Your license, vehicle title and proof of insurance.",
      "Your license, registration and smog certificate."
    ],
    correctIndex: 0,
    explanation: "The driver of a stopped vehicle must produce a driver’s license, proof of insurance, and vehicle registration when stopped by law enforcement.",
    source: "CA Driver’s Handbook (rev. 6/2025) · p. 30",
    curriculumArea: "insurance-collisions",
    studyTopic: "ca-144",
    sourceUrl: "https://www.dmv.ca.gov/portal/handbook/california-driver-handbook/navigating-the-roads-cont1/",
    reviewedOn: "2026-12-22",
    handbookSourceUrl: "https://www.dmv.ca.gov/portal/handbook/california-driver-handbook/navigating-the-roads-cont1/"
  },
  {
    id: "ca-145",
    officialSample: false,
    category: "Safe Driving & Sharing the Road",
    prompt: "You plan to turn across light rail tracks and see a train approaching. What should you do?",
    choices: [
      "Turn ahead of it if your traffic light is green.",
      "Wait for it to pass and obey the traffic signal.",
      "Turn ahead of it if you can clear the tracks in time."
    ],
    correctIndex: 1,
    explanation: "Do not turn in front of an approaching light rail vehicle. Check for trains before crossing the tracks and obey signals. Light rail vehicles have the same rights and responsibilities on public roads as other vehicles.",
    source: "CA Driver’s Handbook (rev. 6/2025) · p. 44",
    curriculumArea: "sharing-road",
    studyTopic: "ca-145",
    sourceUrl: "https://www.dmv.ca.gov/portal/handbook/california-driver-handbook/laws-and-rules-of-the-road-cont1/",
    reviewedOn: "2026-12-22",
    handbookSourceUrl: "https://www.dmv.ca.gov/portal/handbook/california-driver-handbook/laws-and-rules-of-the-road-cont1/"
  },
  {
    id: "ca-146",
    officialSample: false,
    category: "Rules of the Road",
    prompt: "What will DMV do if you are convicted of hit-and-run or reckless driving that caused an injury?",
    choices: [
      "Revoke your driving privilege.",
      "Restrict your driving to work trips.",
      "Place you on a warning period."
    ],
    correctIndex: 0,
    explanation: "The handbook states that DMV will revoke your driving privilege for a conviction of hit-and-run or reckless driving resulting in injury. Do not assume paying a fine preserves your license.",
    source: "CA Driver’s Handbook (rev. 6/2025) · p. 54",
    curriculumArea: "safe-driving",
    studyTopic: "ca-146",
    sourceUrl: "https://www.dmv.ca.gov/portal/handbook/california-driver-handbook/laws-and-rules-of-the-road-cont2/",
    reviewedOn: "2026-12-22",
    handbookSourceUrl: "https://www.dmv.ca.gov/portal/handbook/california-driver-handbook/laws-and-rules-of-the-road-cont2/"
  },
  {
    id: "ca-147",
    officialSample: false,
    category: "Right-of-Way & Turns",
    prompt: "You turn left onto a two-way street. Unless signs or arrows direct you otherwise, which lane should you enter?",
    choices: [
      "In the lane nearest the centerline.",
      "In the lane nearest the right curb.",
      "In any open lane in your direction."
    ],
    correctIndex: 0,
    explanation: "Finish in the left lane nearest the centerline going in your direction. Start next to the centerline on a two-way street or in the far-left lane on a one-way street. Signs or arrows may allow additional lanes.",
    source: "CA Driver’s Handbook (rev. 6/2025) · pp. 19, 21",
    curriculumArea: "lanes-passing",
    studyTopic: "ca-147",
    sourceUrl: "https://www.dmv.ca.gov/portal/handbook/california-driver-handbook/navigating-the-roads/",
    reviewedOn: "2026-12-22",
    handbookSourceUrl: "https://www.dmv.ca.gov/portal/handbook/california-driver-handbook/navigating-the-roads/"
  },
  {
    id: "ca-148",
    officialSample: false,
    category: "Parking & Speed Limits",
    prompt: "What does a broken white line between two traffic lanes mean?",
    choices: [
      "Traffic moves in opposite directions and passing is allowed.",
      "Traffic moves in the same direction and you may change lanes when safe.",
      "Traffic moves in the same direction and you may cross only to exit."
    ],
    correctIndex: 1,
    explanation: "White lines separate traffic moving in the same direction. Broken white lines mean you may cross them to change lanes when safe.",
    source: "CA Driver’s Handbook (rev. 6/2025) · p. 14",
    curriculumArea: "signs-signals",
    studyTopic: "ca-148",
    sourceUrl: "https://www.dmv.ca.gov/portal/handbook/california-driver-handbook/navigating-the-roads/",
    reviewedOn: "2026-12-22",
    handbookSourceUrl: "https://www.dmv.ca.gov/portal/handbook/california-driver-handbook/navigating-the-roads/"
  },
  {
    id: "ca-150",
    officialSample: false,
    category: "Safe Driving & Sharing the Road",
    prompt: "You have a green light and want to turn right. A bicyclist beside you is going straight through the intersection. What must you do?",
    choices: [
      "Turn first if you signaled before the bicyclist reached you.",
      "Yield until the bicyclist has cleared your path.",
      "Turn first if the bicyclist is outside the marked bike lane."
    ],
    correctIndex: 1,
    explanation: "Even with a green light, you must yield to pedestrians crossing the street and bicyclists riding straight through the intersection. Wait until they are safely out of your path.",
    source: "CA Driver’s Handbook (rev. 6/2025) · p. 39",
    curriculumArea: "right-of-way",
    studyTopic: "ca-150",
    sourceUrl: "https://www.dmv.ca.gov/portal/handbook/california-driver-handbook/laws-and-rules-of-the-road/",
    reviewedOn: "2026-12-22",
    handbookSourceUrl: "https://www.dmv.ca.gov/portal/handbook/california-driver-handbook/laws-and-rules-of-the-road/"
  },
  {
    id: "ca-151",
    officialSample: false,
    category: "Safe Driving & Sharing the Road",
    prompt: "Your right wheels drift onto the shoulder. Why should you avoid steering sharply back onto the pavement?",
    choices: [
      "You could cross into oncoming traffic.",
      "You could lock the brakes on one side.",
      "You could disable the power steering."
    ],
    correctIndex: 0,
    explanation: "A sudden, forceful steering correction can carry you across the roadway. Grip the wheel, ease off the accelerator, brake gently, and check traffic before carefully returning.",
    source: "CA Driver’s Handbook (rev. 6/2025) · p. 68",
    studyTopic: "ca-151",
    curriculumArea: "emergencies",
    sourceUrl: "https://www.dmv.ca.gov/portal/handbook/california-driver-handbook/safe-driving-cont2/",
    reviewedOn: "2026-12-22",
    handbookSourceUrl: "https://www.dmv.ca.gov/portal/handbook/california-driver-handbook/safe-driving-cont2/"
  },
  {
    id: "ca-152",
    officialSample: false,
    category: "Safe Driving & Sharing the Road",
    prompt: "Your vehicle has four-wheel antilock brakes (ABS). How should you brake in a locked-wheel skid?",
    choices: [
      "Pump the brake pedal quickly.",
      "Press firmly on the brake pedal.",
      "Release the pedal each time it pulses."
    ],
    correctIndex: 1,
    explanation: "Four-wheel ABS requires firm brake-pedal pressure in this situation. Do not substitute the pumping technique described for a vehicle without ABS.",
    source: "CA Driver’s Handbook (rev. 6/2025) · p. 60",
    studyTopic: "ca-152",
    curriculumArea: "emergencies",
    sourceUrl: "https://www.dmv.ca.gov/portal/handbook/california-driver-handbook/safe-driving/",
    reviewedOn: "2026-12-22",
    handbookSourceUrl: "https://www.dmv.ca.gov/portal/handbook/california-driver-handbook/safe-driving/"
  },
  {
    id: "ca-153",
    officialSample: false,
    category: "Safe Driving & Sharing the Road",
    prompt: "Your car has no antilock brakes (ABS) and starts to skid as you brake. What should you do?",
    choices: [
      "Keep steady pressure on the brake pedal.",
      "Apply the parking brake gradually.",
      "Pump the brakes quickly until you slow down."
    ],
    correctIndex: 2,
    explanation: "Without ABS, pump the brakes quickly until you reach a safe speed. With four-wheel ABS, apply firm pressure instead.",
    source: "CA Driver’s Handbook (rev. 6/2025) · p. 61",
    studyTopic: "ca-153",
    curriculumArea: "emergencies",
    sourceUrl: "https://www.dmv.ca.gov/portal/handbook/california-driver-handbook/safe-driving/",
    reviewedOn: "2026-12-22",
    handbookSourceUrl: "https://www.dmv.ca.gov/portal/handbook/california-driver-handbook/safe-driving/"
  },
  {
    id: "ca-154",
    officialSample: false,
    category: "Safe Driving & Sharing the Road",
    prompt: "How can you dry wet brakes while driving?",
    choices: [
      "Press the gas and brake pedals lightly together.",
      "Pump the brake pedal firmly several times.",
      "Alternate between pressing the gas and the brake."
    ],
    correctIndex: 0,
    explanation: "Use light pressure on both the accelerator and brake pedals at the same time. Stop once the brakes are dry.",
    source: "CA Driver’s Handbook (rev. 6/2025) · p. 61",
    studyTopic: "ca-154",
    curriculumArea: "emergencies",
    sourceUrl: "https://www.dmv.ca.gov/portal/handbook/california-driver-handbook/safe-driving/",
    reviewedOn: "2026-12-22",
    handbookSourceUrl: "https://www.dmv.ca.gov/portal/handbook/california-driver-handbook/safe-driving/"
  },
  {
    id: "ca-155",
    officialSample: false,
    category: "Safe Driving & Sharing the Road",
    prompt: "Your brake pedal sinks to the floor. What should you try first?",
    choices: [
      "Hold the pedal firmly against the floor.",
      "Pump the pedal quickly with gentle pressure.",
      "Release the pedal and coast in neutral."
    ],
    correctIndex: 1,
    explanation: "Quickly pump the brakes by gently pressing and releasing the pedal if it sinks to the floor.",
    source: "CA Driver’s Handbook (rev. 6/2025) · p. 61",
    studyTopic: "ca-155",
    curriculumArea: "emergencies",
    sourceUrl: "https://www.dmv.ca.gov/portal/handbook/california-driver-handbook/safe-driving/",
    reviewedOn: "2026-12-22",
    handbookSourceUrl: "https://www.dmv.ca.gov/portal/handbook/california-driver-handbook/safe-driving/"
  },
  {
    id: "ca-156",
    officialSample: false,
    category: "Safe Driving & Sharing the Road",
    prompt: "Your vehicle is stuck in snow. How should you use the gas pedal as you try to get free?",
    choices: [
      "Press it firmly to spin the tires briefly.",
      "Press it in quick bursts to build speed.",
      "Press it gently to avoid spinning the tires."
    ],
    correctIndex: 2,
    explanation: "Gentle acceleration helps the tires regain traction. Rock the car slowly forward and backward. Only put traction material under the tires while the car is stopped.",
    source: "CA Driver’s Handbook (rev. 6/2025) · p. 62",
    studyTopic: "ca-156",
    curriculumArea: "emergencies",
    sourceUrl: "https://www.dmv.ca.gov/portal/handbook/california-driver-handbook/safe-driving/",
    reviewedOn: "2026-12-22",
    handbookSourceUrl: "https://www.dmv.ca.gov/portal/handbook/california-driver-handbook/safe-driving/"
  },
  {
    id: "ca-157",
    officialSample: false,
    category: "Safe Driving & Sharing the Road",
    prompt: "The road ahead is flooded and you cannot tell how deep the water is. What is the safest choice?",
    choices: [
      "Turn back and take another route.",
      "Follow a larger vehicle across.",
      "Drive along the center of the road."
    ],
    correctIndex: 0,
    explanation: "Water depth and hidden hazards cannot reliably be judged by looking. Floodwater can sweep a vehicle away, conceal road damage, or cause vehicle malfunction.",
    source: "CA Driver’s Handbook (rev. 6/2025) · p. 63",
    studyTopic: "ca-157",
    curriculumArea: "emergencies",
    sourceUrl: "https://www.dmv.ca.gov/portal/handbook/california-driver-handbook/safe-driving/",
    reviewedOn: "2026-12-22",
    handbookSourceUrl: "https://www.dmv.ca.gov/portal/handbook/california-driver-handbook/safe-driving/"
  },
  {
    id: "ca-158",
    officialSample: false,
    category: "Safe Driving & Sharing the Road",
    prompt: "What should you test as soon as you have driven through water on a flooded road?",
    choices: [
      "Your steering response.",
      "Your braking ability.",
      "Your tire pressure."
    ],
    correctIndex: 1,
    explanation: "Water can reduce braking power. Test your brakes as soon as you are through the water to make sure they work properly.",
    source: "CA Driver’s Handbook (rev. 6/2025) · p. 63",
    studyTopic: "ca-158",
    curriculumArea: "emergencies",
    sourceUrl: "https://www.dmv.ca.gov/portal/handbook/california-driver-handbook/safe-driving/",
    reviewedOn: "2026-12-22",
    handbookSourceUrl: "https://www.dmv.ca.gov/portal/handbook/california-driver-handbook/safe-driving/"
  },
  {
    id: "ca-159",
    officialSample: false,
    category: "Safe Driving & Sharing the Road",
    prompt: "What should you do with cruise control when strong gusts of wind hit your car?",
    choices: [
      "Set it just below the speed limit.",
      "Use it to hold a steady speed.",
      "Turn it off and control your speed."
    ],
    correctIndex: 2,
    explanation: "Keeping cruise control off leaves control of the accelerator with you during a gust. Slow down, hold the wheel firmly, and consider waiting out dangerous winds.",
    source: "CA Driver’s Handbook (rev. 6/2025) · p. 63",
    studyTopic: "ca-159",
    curriculumArea: "emergencies",
    sourceUrl: "https://www.dmv.ca.gov/portal/handbook/california-driver-handbook/safe-driving/",
    reviewedOn: "2026-12-22",
    handbookSourceUrl: "https://www.dmv.ca.gov/portal/handbook/california-driver-handbook/safe-driving/"
  },
  {
    id: "ca-160",
    officialSample: false,
    category: "Safe Driving & Sharing the Road",
    prompt: "Fog is too thick to drive safely. What should you do if there is a safe place to pull off the road?",
    choices: [
      "Pull off, turn on your flashers and wait.",
      "Follow the taillights ahead at a lower speed.",
      "Stop in your lane with your flashers on."
    ],
    correctIndex: 0,
    explanation: "When visibility is no longer adequate for safe driving, consider leaving the road and waiting with emergency flashers on. Do not stop in a travel lane or use another vehicle’s lights as a substitute for visibility.",
    source: "CA Driver’s Handbook (rev. 6/2025) · p. 64",
    studyTopic: "ca-160",
    curriculumArea: "emergencies",
    sourceUrl: "https://www.dmv.ca.gov/portal/handbook/california-driver-handbook/safe-driving/",
    reviewedOn: "2026-12-22",
    handbookSourceUrl: "https://www.dmv.ca.gov/portal/handbook/california-driver-handbook/safe-driving/"
  },
  {
    id: "ca-161",
    officialSample: false,
    category: "Safe Driving & Sharing the Road",
    prompt: "A patrol car with flashing lights is weaving slowly across freeway lanes to create a traffic break. What should you do?",
    choices: [
      "Turn on your flashers, slow gradually and stay behind it.",
      "Move to the right shoulder and wait for the officer to pass.",
      "Slow down and pass when the officer moves out of your lane."
    ],
    correctIndex: 0,
    explanation: "Turn on emergency flashers, slowly decrease speed to match the officer and keep a safe distance. Do not pass. Resume normal speed only after the officer turns off the emergency lights and traffic conditions permit it. Avoid sudden braking unless needed to prevent a collision.",
    source: "CA Driver’s Handbook (rev. 6/2025) · p. 64",
    studyTopic: "ca-161",
    curriculumArea: "emergencies",
    sourceUrl: "https://www.dmv.ca.gov/portal/handbook/california-driver-handbook/safe-driving/",
    reviewedOn: "2026-12-22",
    handbookSourceUrl: "https://www.dmv.ca.gov/portal/handbook/california-driver-handbook/safe-driving/"
  },
  {
    id: "ca-163",
    officialSample: false,
    category: "Safe Driving & Sharing the Road",
    prompt: "Your car breaks down on a wide freeway shoulder on the right. If it is safe to stay inside, how should you wait for help?",
    choices: [
      "Stay in the car with your seat belt fastened.",
      "Stand behind the car facing oncoming traffic.",
      "Sit in the car with the driver’s door open."
    ],
    correctIndex: 0,
    explanation: "When it is safe to remain, stay belted inside until help arrives. If you must leave or return, use the right side away from traffic. Insufficient shoulder space or a safer area away from freeway lanes can make leaving the vehicle safer.",
    source: "CA Driver’s Handbook (rev. 6/2025) · p. 69",
    studyTopic: "ca-163",
    curriculumArea: "emergencies",
    sourceUrl: "https://www.dmv.ca.gov/portal/handbook/california-driver-handbook/safe-driving-cont2/",
    reviewedOn: "2026-12-22",
    handbookSourceUrl: "https://www.dmv.ca.gov/portal/handbook/california-driver-handbook/safe-driving-cont2/"
  },
  {
    id: "ca-165",
    officialSample: false,
    category: "Safe Driving & Sharing the Road",
    prompt: "Your car stalls on railroad tracks as a train approaches and warning lights flash. After getting out immediately, which way should you run?",
    choices: [
      "Away from the tracks in the direction the train is moving.",
      "Along the tracks in the direction the train is moving.",
      "Diagonally away from the tracks toward the approaching train."
    ],
    correctIndex: 2,
    explanation: "Leaving the vehicle is the immediate priority. Moving diagonally away from the tracks toward the approaching train’s direction helps you avoid the area where collision debris may travel.",
    source: "CA Driver’s Handbook (rev. 6/2025) · p. 70",
    studyTopic: "ca-165",
    curriculumArea: "emergencies",
    sourceUrl: "https://www.dmv.ca.gov/portal/handbook/california-driver-handbook/safe-driving-cont2/",
    reviewedOn: "2026-12-22",
    handbookSourceUrl: "https://www.dmv.ca.gov/portal/handbook/california-driver-handbook/safe-driving-cont2/"
  },
  {
    id: "ca-166",
    officialSample: false,
    category: "Safe Driving & Sharing the Road",
    prompt: "Your car stalls on railroad tracks. No train is in sight and no lights are flashing. After everyone gets out, whom should you call first?",
    choices: [
      "The railroad at the number posted at the crossing.",
      "A towing service that can clear the crossing.",
      "The local police department’s nonemergency line."
    ],
    correctIndex: 0,
    explanation: "Notify the railroad so it can address a vehicle blocking its tracks, even when no train is visible. Supply the crossing number when posted, tell them a vehicle is on the tracks, and call 911.",
    source: "CA Driver’s Handbook (rev. 6/2025) · p. 70",
    studyTopic: "ca-166",
    curriculumArea: "emergencies",
    sourceUrl: "https://www.dmv.ca.gov/portal/handbook/california-driver-handbook/safe-driving-cont2/",
    reviewedOn: "2026-12-22",
    handbookSourceUrl: "https://www.dmv.ca.gov/portal/handbook/california-driver-handbook/safe-driving-cont2/"
  },
  {
    id: "ca-167",
    officialSample: false,
    category: "Safe Driving & Sharing the Road",
    prompt: "How can you help prevent your engine from overheating in extreme heat?",
    choices: [
      "Keep the air conditioner on and drive at a steady high speed.",
      "Turn off the air conditioner and watch the temperature gauge.",
      "Set the air conditioner to low and drive in a lower gear."
    ],
    correctIndex: 1,
    explanation: "In extreme heat, monitor the temperature gauge, avoid prolonged high-speed driving, and turn off the air conditioner. Consult the vehicle owner’s manual for vehicle-specific instructions.",
    source: "CA Driver’s Handbook (rev. 6/2025) · p. 69",
    studyTopic: "ca-167",
    curriculumArea: "emergencies",
    sourceUrl: "https://www.dmv.ca.gov/portal/handbook/california-driver-handbook/safe-driving-cont2/",
    reviewedOn: "2026-12-22",
    handbookSourceUrl: "https://www.dmv.ca.gov/portal/handbook/california-driver-handbook/safe-driving-cont2/"
  },
  {
    id: "ca-168",
    officialSample: false,
    category: "Safe Driving & Sharing the Road",
    prompt: "Why should you never start a gasoline engine in a garage with the door closed?",
    choices: [
      "The engine can overheat before the fan starts.",
      "Fuel vapor can prevent the engine from idling.",
      "Deadly carbon monoxide can build up without an odor."
    ],
    correctIndex: 2,
    explanation: "You cannot rely on smell to warn you about carbon monoxide. A running gas-powered vehicle can release this deadly gas into an enclosed garage.",
    source: "CA Driver’s Handbook (rev. 6/2025) · p. 71",
    studyTopic: "ca-168",
    curriculumArea: "safe-driving",
    sourceUrl: "https://www.dmv.ca.gov/portal/handbook/california-driver-handbook/safe-driving-cont2/",
    reviewedOn: "2026-12-22",
    handbookSourceUrl: "https://www.dmv.ca.gov/portal/handbook/california-driver-handbook/safe-driving-cont2/"
  },
  {
    id: "ca-170",
    officialSample: false,
    category: "Safe Driving & Sharing the Road",
    prompt: "A blind pedestrian pulls in their cane and steps back from the intersection. What does this usually mean?",
    choices: [
      "They want you to tap your horn.",
      "You may go if the way is clear.",
      "They are about to start crossing."
    ],
    correctIndex: 1,
    explanation: "Retracting the cane and stepping away usually signals that the pedestrian is not proceeding into the intersection. Continue to check for other people and traffic before moving.",
    source: "CA Driver’s Handbook (rev. 6/2025) · p. 42",
    studyTopic: "ca-170",
    curriculumArea: "sharing-road",
    sourceUrl: "https://www.dmv.ca.gov/portal/handbook/california-driver-handbook/laws-and-rules-of-the-road/",
    reviewedOn: "2026-12-22",
    handbookSourceUrl: "https://www.dmv.ca.gov/portal/handbook/california-driver-handbook/laws-and-rules-of-the-road/"
  },
  {
    id: "ca-171",
    officialSample: false,
    category: "Safe Driving & Sharing the Road",
    prompt: "A car in the next lane has stopped at a crosswalk and blocks your view. What should you do?",
    choices: [
      "Pass slowly if the traffic light is green.",
      "Pass if the crosswalk looks clear on your side.",
      "Stop behind the crosswalk without passing."
    ],
    correctIndex: 2,
    explanation: "Do not pass a vehicle stopped at a crosswalk. It may hide a pedestrian about to step into your lane.",
    source: "CA Driver’s Handbook (rev. 6/2025) · p. 41",
    studyTopic: "ca-171",
    curriculumArea: "sharing-road",
    sourceUrl: "https://www.dmv.ca.gov/portal/handbook/california-driver-handbook/laws-and-rules-of-the-road/",
    reviewedOn: "2026-12-22",
    handbookSourceUrl: "https://www.dmv.ca.gov/portal/handbook/california-driver-handbook/laws-and-rules-of-the-road/"
  },
  {
    id: "ca-173",
    officialSample: false,
    category: "Safe Driving & Sharing the Road",
    prompt: "When may you drive through a marked safety zone for transit passengers?",
    choices: [
      "When no passengers are waiting.",
      "Under no circumstances.",
      "When the streetcar has left."
    ],
    correctIndex: 1,
    explanation: "A transit safety zone is reserved for pedestrians waiting for buses, streetcars, or trolleys. Its protection does not disappear when it looks empty.",
    source: "CA Driver’s Handbook (rev. 6/2025) · p. 43",
    studyTopic: "ca-173",
    curriculumArea: "sharing-road",
    sourceUrl: "https://www.dmv.ca.gov/portal/handbook/california-driver-handbook/laws-and-rules-of-the-road-cont1/",
    reviewedOn: "2026-12-22",
    handbookSourceUrl: "https://www.dmv.ca.gov/portal/handbook/california-driver-handbook/laws-and-rules-of-the-road-cont1/"
  },
  {
    id: "ca-174",
    officialSample: false,
    category: "Safe Driving & Sharing the Road",
    prompt: "You may legally pass a streetcar stopped at a safety zone. What is the maximum speed as you pass?",
    choices: [
      "25 mph.",
      "15 mph.",
      "10 mph."
    ],
    correctIndex: 2,
    explanation: "The handbook limits passing a bus, streetcar, or trolley stopped at a safety zone or traffic light to 10 mph. Continue watching for passengers and obey any other restrictions.",
    source: "CA Driver’s Handbook (rev. 6/2025) · p. 43",
    studyTopic: "ca-174",
    curriculumArea: "sharing-road",
    sourceUrl: "https://www.dmv.ca.gov/portal/handbook/california-driver-handbook/laws-and-rules-of-the-road-cont1/",
    reviewedOn: "2026-12-22",
    handbookSourceUrl: "https://www.dmv.ca.gov/portal/handbook/california-driver-handbook/laws-and-rules-of-the-road-cont1/"
  },
  {
    id: "ca-175",
    officialSample: false,
    category: "Safe Driving & Sharing the Road",
    prompt: "When may you pass a streetcar on the left if there is room on its right and no officer directing traffic?",
    choices: [
      "On a one-way street.",
      "On a two-way road at a stop.",
      "On a two-way road at a light."
    ],
    correctIndex: 0,
    explanation: "The handbook normally prohibits passing a streetcar on the left. A one-way street, insufficient room on the right because of track placement, or an officer’s direction can create an exception.",
    source: "CA Driver’s Handbook (rev. 6/2025) · p. 44",
    studyTopic: "ca-175",
    curriculumArea: "sharing-road",
    sourceUrl: "https://www.dmv.ca.gov/portal/handbook/california-driver-handbook/laws-and-rules-of-the-road-cont1/",
    reviewedOn: "2026-12-22",
    handbookSourceUrl: "https://www.dmv.ca.gov/portal/handbook/california-driver-handbook/laws-and-rules-of-the-road-cont1/"
  },
  {
    id: "ca-176",
    officialSample: false,
    category: "Safe Driving & Sharing the Road",
    prompt: "A motorcycle is traveling ahead of you in your lane. How should you pass?",
    choices: [
      "Stay in the lane and allow three feet of space.",
      "Move into another lane when it is safe.",
      "Stay in the lane if the rider moves to the right."
    ],
    correctIndex: 1,
    explanation: "Motorcyclists are harder to see and may change position for road conditions. Give them room instead of attempting to pass within their lane.",
    source: "CA Driver’s Handbook (rev. 6/2025) · p. 44",
    studyTopic: "ca-176",
    curriculumArea: "sharing-road",
    sourceUrl: "https://www.dmv.ca.gov/portal/handbook/california-driver-handbook/laws-and-rules-of-the-road-cont1/",
    reviewedOn: "2026-12-22",
    handbookSourceUrl: "https://www.dmv.ca.gov/portal/handbook/california-driver-handbook/laws-and-rules-of-the-road-cont1/"
  },
  {
    id: "ca-178",
    officialSample: false,
    category: "Safe Driving & Sharing the Road",
    prompt: "A traffic officer waves you through a red light. What should you do?",
    choices: [
      "Proceed as directed when safe.",
      "Wait until the light turns green.",
      "Wait for cross traffic to get a red light."
    ],
    correctIndex: 0,
    explanation: "An officer’s traffic direction takes precedence over existing signs or signals. Follow the direction while checking that you can move safely.",
    source: "CA Driver’s Handbook (rev. 6/2025) · p. 45",
    studyTopic: "ca-178",
    curriculumArea: "sharing-road",
    sourceUrl: "https://www.dmv.ca.gov/portal/handbook/california-driver-handbook/laws-and-rules-of-the-road-cont1/",
    reviewedOn: "2026-12-22",
    handbookSourceUrl: "https://www.dmv.ca.gov/portal/handbook/california-driver-handbook/laws-and-rules-of-the-road-cont1/"
  },
  {
    id: "ca-179",
    officialSample: false,
    category: "Safe Driving & Sharing the Road",
    prompt: "A person handling livestock next to the road signals you to wait. What should you do?",
    choices: [
      "Slow down and pass on the far side of the lane.",
      "Slow down and stop as the handler directs.",
      "Tap your horn and pass at walking speed."
    ],
    correctIndex: 1,
    explanation: "Animals can react unpredictably, and intentionally frightening horses or livestock is unlawful. Slow or stop as needed and follow the person handling them.",
    source: "CA Driver’s Handbook (rev. 6/2025) · p. 46",
    studyTopic: "ca-179",
    curriculumArea: "sharing-road",
    sourceUrl: "https://www.dmv.ca.gov/portal/handbook/california-driver-handbook/laws-and-rules-of-the-road-cont1/",
    reviewedOn: "2026-12-22",
    handbookSourceUrl: "https://www.dmv.ca.gov/portal/handbook/california-driver-handbook/laws-and-rules-of-the-road-cont1/"
  },
  {
    id: "ca-180",
    officialSample: false,
    category: "Rules of the Road",
    prompt: "You hit and injure an animal on the road. What should you do?",
    choices: [
      "Move the animal off the road before calling for help.",
      "Take the animal to the nearest veterinary clinic.",
      "Leave it in place and call law enforcement."
    ],
    correctIndex: 2,
    explanation: "An injured animal can be dangerous to approach or move. Call the humane society or law enforcement for assistance.",
    source: "CA Driver’s Handbook (rev. 6/2025) · p. 77",
    studyTopic: "ca-180",
    curriculumArea: "insurance-collisions",
    sourceUrl: "https://www.dmv.ca.gov/portal/handbook/california-driver-handbook/financial-responsibility-insurance-requirements-and-collisions/",
    reviewedOn: "2026-12-22",
    handbookSourceUrl: "https://www.dmv.ca.gov/portal/handbook/california-driver-handbook/financial-responsibility-insurance-requirements-and-collisions/"
  },
  {
    id: "ca-181",
    officialSample: false,
    category: "Safe Driving & Sharing the Road",
    prompt: "An officer is leading a funeral procession through your intersection. Your light turns green. What should you do?",
    choices: [
      "Wait for the entire procession to pass.",
      "Proceed when the officer clears the intersection.",
      "Enter a gap between vehicles in the procession."
    ],
    correctIndex: 0,
    explanation: "A funeral procession led by an officer has the right-of-way. Do not interrupt its marked vehicles or cut into the procession.",
    source: "CA Driver’s Handbook (rev. 6/2025) · p. 53",
    studyTopic: "ca-181",
    curriculumArea: "sharing-road",
    sourceUrl: "https://www.dmv.ca.gov/portal/handbook/california-driver-handbook/laws-and-rules-of-the-road-cont2/",
    reviewedOn: "2026-12-22",
    handbookSourceUrl: "https://www.dmv.ca.gov/portal/handbook/california-driver-handbook/laws-and-rules-of-the-road-cont2/"
  },
  {
    id: "ca-182",
    officialSample: false,
    category: "Safe Driving & Sharing the Road",
    prompt: "The lane is too narrow for you to share safely with a bicyclist. Where may the bicyclist ride?",
    choices: [
      "Only next to the right curb.",
      "Farther out in the lane.",
      "Only on the paved shoulder."
    ],
    correctIndex: 1,
    explanation: "A bicyclist need not keep against the curb when the lane is too narrow to share safely. Follow at a safe distance and wait for a safe passing opportunity.",
    source: "CA Driver’s Handbook (rev. 6/2025) · p. 48",
    studyTopic: "ca-182",
    curriculumArea: "sharing-road",
    sourceUrl: "https://www.dmv.ca.gov/portal/handbook/california-driver-handbook/laws-and-rules-of-the-road-cont1/",
    reviewedOn: "2026-12-22",
    handbookSourceUrl: "https://www.dmv.ca.gov/portal/handbook/california-driver-handbook/laws-and-rules-of-the-road-cont1/"
  },
  {
    id: "ca-183",
    officialSample: false,
    category: "Rules of the Road",
    prompt: "You are towing a trailer on a highway with two lanes in your direction. No lane is marked for slower vehicles. Which lane should you use?",
    choices: [
      "The left lane.",
      "Either lane.",
      "The right lane."
    ],
    correctIndex: 2,
    explanation: "When towing a vehicle or trailer, use the far-right lane or a lane marked for slower vehicles. This scenario has no marked slow-vehicle lane and only two lanes in your direction.",
    source: "CA Driver’s Handbook (rev. 6/2025) · p. 50",
    studyTopic: "ca-183",
    curriculumArea: "lanes-passing",
    sourceUrl: "https://www.dmv.ca.gov/portal/handbook/california-driver-handbook/laws-and-rules-of-the-road-cont1/",
    reviewedOn: "2026-12-22",
    handbookSourceUrl: "https://www.dmv.ca.gov/portal/handbook/california-driver-handbook/laws-and-rules-of-the-road-cont1/"
  },
  {
    id: "ca-184",
    officialSample: false,
    category: "Safe Driving & Sharing the Road",
    prompt: "A truck displaying a hazardous materials placard approaches railroad tracks. What should you expect the driver to do?",
    choices: [
      "Stop before crossing the tracks.",
      "Stop only if the warning lights flash.",
      "Slow down and cross if no train is visible."
    ],
    correctIndex: 0,
    explanation: "A hazardous-load placard signals a truck that must stop before railroad tracks. Leave room and anticipate the stop even when no train is apparent.",
    source: "CA Driver’s Handbook (rev. 6/2025) · p. 52",
    studyTopic: "ca-184",
    curriculumArea: "sharing-road",
    sourceUrl: "https://www.dmv.ca.gov/portal/handbook/california-driver-handbook/laws-and-rules-of-the-road-cont1/",
    reviewedOn: "2026-12-22",
    handbookSourceUrl: "https://www.dmv.ca.gov/portal/handbook/california-driver-handbook/laws-and-rules-of-the-road-cont1/"
  },
  {
    id: "ca-185",
    officialSample: false,
    category: "Safe Driving & Sharing the Road",
    prompt: "You are stopped behind a school bus. The children have reached the sidewalk, but the red lights are still flashing. What should you do?",
    choices: [
      "Pass slowly once the bus door closes.",
      "Stay stopped until the red lights stop flashing.",
      "Proceed once the driver retracts the stop sign."
    ],
    correctIndex: 1,
    explanation: "The red flashing lights require you to remain stopped. Seeing children reach the sidewalk does not allow you to disregard lights that are still flashing.",
    source: "CA Driver’s Handbook (rev. 6/2025) · p. 51",
    studyTopic: "ca-185",
    curriculumArea: "sharing-road",
    sourceUrl: "https://www.dmv.ca.gov/portal/handbook/california-driver-handbook/laws-and-rules-of-the-road-cont1/",
    reviewedOn: "2026-12-22",
    handbookSourceUrl: "https://www.dmv.ca.gov/portal/handbook/california-driver-handbook/laws-and-rules-of-the-road-cont1/"
  },
  {
    id: "ca-186",
    officialSample: false,
    category: "Rules of the Road",
    prompt: "Double solid white lines separate your carpool lane from the next lane. When may you move out of the carpool lane?",
    choices: [
      "When the next lane has a large enough gap.",
      "When you are within 200 feet of your exit.",
      "At an opening marked by a broken white line."
    ],
    correctIndex: 2,
    explanation: "Double solid white lines are a lane barrier. Wait for the permitted opening rather than crossing the barrier to reach another lane.",
    source: "CA Driver’s Handbook (rev. 6/2025) · p. 14",
    studyTopic: "ca-186",
    curriculumArea: "lanes-passing",
    sourceUrl: "https://www.dmv.ca.gov/portal/handbook/california-driver-handbook/navigating-the-roads/",
    reviewedOn: "2026-12-22",
    handbookSourceUrl: "https://www.dmv.ca.gov/portal/handbook/california-driver-handbook/navigating-the-roads/"
  },
  {
    id: "ca-187",
    officialSample: false,
    category: "Rules of the Road",
    prompt: "The white dashes next to your freeway lane become much larger. What does this mean?",
    choices: [
      "Your lane may end or become an exit lane.",
      "Your lane is about to become a carpool lane.",
      "Your lane is reserved for slower vehicles ahead."
    ],
    correctIndex: 0,
    explanation: "Large broken lane markings warn that your lane may end or lead off the freeway. Read the signs and plan a safe merge or exit.",
    source: "CA Driver’s Handbook (rev. 6/2025) · p. 14",
    studyTopic: "ca-187",
    curriculumArea: "lanes-passing",
    sourceUrl: "https://www.dmv.ca.gov/portal/handbook/california-driver-handbook/navigating-the-roads/",
    reviewedOn: "2026-12-22",
    handbookSourceUrl: "https://www.dmv.ca.gov/portal/handbook/california-driver-handbook/navigating-the-roads/"
  },
  {
    id: "ca-188",
    officialSample: false,
    category: "Rules of the Road",
    prompt: "You realize you have missed your turn. What should you do?",
    choices: [
      "Pull to the curb and back up to the corner.",
      "Continue to a safe, legal place to turn around.",
      "Stop and back up if the lane behind you is clear."
    ],
    correctIndex: 1,
    explanation: "A missed turn does not justify a sudden lane change, stop, or reversal. Continue to a place where changing direction is safe and lawful.",
    source: "CA Driver’s Handbook (rev. 6/2025) · p. 15",
    studyTopic: "ca-188",
    curriculumArea: "lanes-passing",
    sourceUrl: "https://www.dmv.ca.gov/portal/handbook/california-driver-handbook/navigating-the-roads/",
    reviewedOn: "2026-12-22",
    handbookSourceUrl: "https://www.dmv.ca.gov/portal/handbook/california-driver-handbook/navigating-the-roads/"
  },
  {
    id: "ca-190",
    officialSample: false,
    category: "Right-of-Way & Turns",
    prompt: "You need to turn right across a bus-only lane. What may you do?",
    choices: [
      "Cross the bus lane to make your turn.",
      "Drive in the bus lane for the last 200 feet.",
      "Use the bus lane to pass traffic before turning."
    ],
    correctIndex: 0,
    explanation: "A bus-only lane is generally restricted to transit use, but it may be crossed to turn right. That exception does not permit using it to bypass traffic or park.",
    source: "CA Driver’s Handbook (rev. 6/2025) · p. 18",
    studyTopic: "ca-190",
    curriculumArea: "right-of-way",
    sourceUrl: "https://www.dmv.ca.gov/portal/handbook/california-driver-handbook/navigating-the-roads/",
    reviewedOn: "2026-12-22",
    handbookSourceUrl: "https://www.dmv.ca.gov/portal/handbook/california-driver-handbook/navigating-the-roads/"
  },
  {
    id: "ca-191",
    officialSample: false,
    category: "Right-of-Way & Turns",
    prompt: "Which way should your front wheels point while you wait to turn left across traffic?",
    choices: [
      "Slightly to the left.",
      "Straight ahead.",
      "Slightly to the right."
    ],
    correctIndex: 1,
    explanation: "Keeping the wheels straight reduces the chance of being pushed into oncoming traffic if struck from behind. Turn the wheels when it is safe to start the turn.",
    source: "CA Driver’s Handbook (rev. 6/2025) · p. 19",
    studyTopic: "ca-191",
    curriculumArea: "right-of-way",
    sourceUrl: "https://www.dmv.ca.gov/portal/handbook/california-driver-handbook/navigating-the-roads/",
    reviewedOn: "2026-12-22",
    handbookSourceUrl: "https://www.dmv.ca.gov/portal/handbook/california-driver-handbook/navigating-the-roads/"
  },
  {
    id: "ca-192",
    officialSample: false,
    category: "Right-of-Way & Turns",
    prompt: "You want to turn left. An oncoming car is signaling a right turn. When can you rely on that signal?",
    choices: [
      "When the car starts to slow down.",
      "When the car moves near the curb.",
      "When the car starts to turn."
    ],
    correctIndex: 2,
    explanation: "A signal may have been left on accidentally or may refer to a turn beyond you. Wait for the oncoming vehicle to actually begin turning before relying on its signal.",
    source: "CA Driver’s Handbook (rev. 6/2025) · p. 24",
    studyTopic: "ca-192",
    curriculumArea: "right-of-way",
    sourceUrl: "https://www.dmv.ca.gov/portal/handbook/california-driver-handbook/navigating-the-roads/",
    reviewedOn: "2026-12-22",
    handbookSourceUrl: "https://www.dmv.ca.gov/portal/handbook/california-driver-handbook/navigating-the-roads/"
  },
  {
    id: "ca-194",
    officialSample: false,
    category: "Rules of the Road",
    prompt: "Another driver starts to pass you. What should you do?",
    choices: [
      "Move onto the shoulder and slow down.",
      "Keep your speed and position in your lane.",
      "Move to the right edge of your lane and brake."
    ],
    correctIndex: 1,
    explanation: "Allow the other vehicle to complete its pass without changing your lane position or speeding up. Predictable movement helps the passing driver judge the available space.",
    source: "CA Driver’s Handbook (rev. 6/2025) · p. 25",
    studyTopic: "ca-194",
    curriculumArea: "lanes-passing",
    sourceUrl: "https://www.dmv.ca.gov/portal/handbook/california-driver-handbook/navigating-the-roads/",
    reviewedOn: "2026-12-22",
    handbookSourceUrl: "https://www.dmv.ca.gov/portal/handbook/california-driver-handbook/navigating-the-roads/"
  },
  {
    id: "ca-196",
    officialSample: false,
    category: "Signs & Signals",
    prompt: "A railroad gate has gone up but the red lights are still flashing. When may you cross?",
    choices: [
      "When the lights stop flashing and the tracks are clear.",
      "When the gate is fully raised and you see no other train.",
      "When the train clears the road and the crossing bell stops."
    ],
    correctIndex: 0,
    explanation: "Raised gates alone do not authorize crossing while red lights continue flashing. Wait until those warning lights stop and the crossing is safe.",
    source: "CA Driver’s Handbook (rev. 6/2025) · p. 51",
    studyTopic: "ca-196",
    curriculumArea: "signs-signals",
    sourceUrl: "https://www.dmv.ca.gov/portal/handbook/california-driver-handbook/laws-and-rules-of-the-road-cont1/",
    reviewedOn: "2026-12-22",
    handbookSourceUrl: "https://www.dmv.ca.gov/portal/handbook/california-driver-handbook/laws-and-rules-of-the-road-cont1/"
  },
  {
    id: "ca-197",
    officialSample: false,
    category: "Safe Driving & Sharing the Road",
    prompt: "Cones close your lane ahead in a work zone. How should you merge?",
    choices: [
      "Drive between the cones at the first available gap.",
      "Merge when safe before reaching the cones.",
      "Follow the closed lane until you reach the workers."
    ],
    correctIndex: 1,
    explanation: "Cones and drums define the work zone’s traffic path. Merge safely as directed instead of crossing those barriers.",
    source: "CA Driver’s Handbook (rev. 6/2025) · p. 49",
    studyTopic: "ca-197",
    curriculumArea: "sharing-road",
    sourceUrl: "https://www.dmv.ca.gov/portal/handbook/california-driver-handbook/laws-and-rules-of-the-road-cont1/",
    reviewedOn: "2026-12-22",
    handbookSourceUrl: "https://www.dmv.ca.gov/portal/handbook/california-driver-handbook/laws-and-rules-of-the-road-cont1/"
  },
  {
    id: "ca-198",
    officialSample: false,
    category: "Rules of the Road",
    prompt: "Someone is injured in a collision you are involved in. How soon must you report it to law enforcement?",
    choices: [
      "Within 10 days.",
      "Within 48 hours.",
      "Within 24 hours."
    ],
    correctIndex: 2,
    explanation: "An injury or death triggers a law-enforcement reporting requirement within 24 hours. This is separate from any DMV collision report that may also be required.",
    source: "CA Driver’s Handbook (rev. 6/2025) · p. 77",
    studyTopic: "ca-198",
    curriculumArea: "insurance-collisions",
    sourceUrl: "https://www.dmv.ca.gov/portal/handbook/california-driver-handbook/financial-responsibility-insurance-requirements-and-collisions/",
    reviewedOn: "2026-12-22",
    handbookSourceUrl: "https://www.dmv.ca.gov/portal/handbook/california-driver-handbook/financial-responsibility-insurance-requirements-and-collisions/"
  },
  {
    id: "ca-199",
    officialSample: false,
    category: "Rules of the Road",
    prompt: "What are California’s minimum liability insurance limits for injury to one person, injury to several people and property damage, in that order?",
    choices: [
      "$30,000 / $60,000 / $15,000.",
      "$15,000 / $30,000 / $5,000.",
      "$25,000 / $50,000 / $10,000."
    ],
    correctIndex: 0,
    explanation: "California requires at least $30,000 for injury or death to one person, $60,000 for injury or death to more than one person and $15,000 for property damage. Actual damages may exceed these amounts.",
    source: "CA Driver’s Handbook (rev. 6/2025) · p. 76",
    studyTopic: "ca-199",
    curriculumArea: "insurance-collisions",
    sourceUrl: "https://www.dmv.ca.gov/portal/handbook/california-driver-handbook/financial-responsibility-insurance-requirements-and-collisions/",
    reviewedOn: "2026-12-22",
    handbookSourceUrl: "https://www.dmv.ca.gov/portal/handbook/california-driver-handbook/financial-responsibility-insurance-requirements-and-collisions/"
  },
  {
    id: "ca-200",
    officialSample: false,
    category: "Rules of the Road",
    prompt: "You are driving without the required insurance when another driver causes a collision with you. Can DMV suspend your driving privilege?",
    choices: [
      "No, because the other driver caused the collision.",
      "Yes, even though you were not at fault.",
      "Only if the other driver also lacks insurance."
    ],
    correctIndex: 1,
    explanation: "Proper insurance is required even if you did not cause the collision. The handbook describes a suspension of up to four years for being involved without the required coverage.",
    source: "CA Driver’s Handbook (rev. 6/2025) · p. 76",
    studyTopic: "ca-200",
    curriculumArea: "insurance-collisions",
    sourceUrl: "https://www.dmv.ca.gov/portal/handbook/california-driver-handbook/financial-responsibility-insurance-requirements-and-collisions/",
    reviewedOn: "2026-12-22",
    handbookSourceUrl: "https://www.dmv.ca.gov/portal/handbook/california-driver-handbook/financial-responsibility-insurance-requirements-and-collisions/"
  },
  {
    id: "ca-201",
    officialSample: false,
    category: "Rules of the Road",
    prompt: "Who assumes financial responsibility for a driver under 18?",
    choices: [
      "The driving instructor.",
      "The licensing agency.",
      "The parent or guardian."
    ],
    correctIndex: 2,
    explanation: "Parents or guardians take on financial responsibility for drivers under 18, including paying for collision damage. A permit does not transfer that responsibility to DMV or an instructor.",
    source: "CA Driver’s Handbook (rev. 6/2025) · p. 76",
    studyTopic: "ca-201",
    curriculumArea: "insurance-collisions",
    sourceUrl: "https://www.dmv.ca.gov/portal/handbook/california-driver-handbook/financial-responsibility-insurance-requirements-and-collisions/",
    reviewedOn: "2026-12-22",
    handbookSourceUrl: "https://www.dmv.ca.gov/portal/handbook/california-driver-handbook/financial-responsibility-insurance-requirements-and-collisions/"
  },
  {
    id: "ca-203",
    officialSample: false,
    category: "Teen Permit & Alcohol/Drugs",
    prompt: "As a provisional driver, you qualify for a medical exception to the nighttime restriction. Whose signed note must you carry?",
    choices: [
      "Your parent’s or guardian’s.",
      "Your physician’s.",
      "Your driving instructor’s."
    ],
    correctIndex: 1,
    explanation: "The medical exception applies when you have a medical need and cannot reasonably find another way to travel. Your physician must sign a note stating your condition and expected recovery date.",
    source: "CA Driver’s Handbook (rev. 6/2025) · p. 4",
    studyTopic: "ca-203",
    curriculumArea: "teen-rules",
    sourceUrl: "https://www.dmv.ca.gov/portal/handbook/california-driver-handbook/getting-an-instruction-permit-and-drivers-license/",
    reviewedOn: "2026-12-22",
    studyStrand: "provisional-limits",
    handbookSourceUrl: "https://www.dmv.ca.gov/portal/handbook/california-driver-handbook/getting-an-instruction-permit-and-drivers-license/"
  },
  {
    id: "ca-204",
    officialSample: false,
    category: "Teen Permit & Alcohol/Drugs",
    prompt: "You have a provisional license and must drive during restricted hours for work. What must you carry?",
    choices: [
      "A copy of your work schedule.",
      "A signed note from your parent.",
      "A signed note from your employer."
    ],
    correctIndex: 2,
    explanation: "Your employer must sign a note confirming your employment. Explaining why you need to drive for work does not take the place of the note.",
    source: "CA Driver’s Handbook (rev. 6/2025) · p. 4",
    studyTopic: "ca-204",
    curriculumArea: "teen-rules",
    sourceUrl: "https://www.dmv.ca.gov/portal/handbook/california-driver-handbook/getting-an-instruction-permit-and-drivers-license/",
    reviewedOn: "2026-12-22",
    studyStrand: "provisional-limits",
    handbookSourceUrl: "https://www.dmv.ca.gov/portal/handbook/california-driver-handbook/getting-an-instruction-permit-and-drivers-license/"
  },
  {
    id: "ca-205",
    officialSample: false,
    category: "Teen Permit & Alcohol/Drugs",
    prompt: "Your blood alcohol concentration (BAC) is below the legal limit. When can you still be convicted of driving under the influence?",
    choices: [
      "When alcohol impairs your driving.",
      "Only after an injury collision.",
      "Only if you also took medication."
    ],
    correctIndex: 0,
    explanation: "Alcohol can impair your ability to drive below the legal BAC limit. You can be arrested and convicted of DUI based on impairment even without a BAC measurement.",
    source: "CA Driver’s Handbook (rev. 6/2025) · p. 73",
    studyTopic: "ca-205",
    curriculumArea: "alcohol-drugs",
    sourceUrl: "https://www.dmv.ca.gov/portal/handbook/california-driver-handbook/alcohol-and-drugs/",
    reviewedOn: "2026-12-22",
    handbookSourceUrl: "https://www.dmv.ca.gov/portal/handbook/california-driver-handbook/alcohol-and-drugs/"
  },
  {
    id: "ca-207",
    officialSample: false,
    category: "Teen Permit & Alcohol/Drugs",
    prompt: "A 17-year-old is convicted of riding a bicycle under the influence of alcohol or drugs. What can happen to their driving privilege?",
    choices: [
      "It can be restricted to daytime driving for a year.",
      "It can be affected only if the bicycle has a motor.",
      "It can be suspended or delayed for a year."
    ],
    correctIndex: 2,
    explanation: "A bicycle DUI conviction from age 13 through 20 can result in a one-year suspension of your driving privilege. If you are not yet eligible to drive, eligibility can be delayed for a year.",
    source: "CA Driver’s Handbook (rev. 6/2025) · p. 72",
    studyTopic: "ca-207",
    curriculumArea: "alcohol-drugs",
    sourceUrl: "https://www.dmv.ca.gov/portal/handbook/california-driver-handbook/alcohol-and-drugs/",
    reviewedOn: "2026-12-22",
    handbookSourceUrl: "https://www.dmv.ca.gov/portal/handbook/california-driver-handbook/alcohol-and-drugs/"
  },
  {
    id: "ca-208",
    officialSample: false,
    category: "Teen Permit & Alcohol/Drugs",
    prompt: "You are 19 and work for a store licensed to sell alcohol for use off the premises. What may you transport alone for work?",
    choices: [
      "Alcohol in closed containers.",
      "Open bottles in a locked trunk.",
      "Open bottles in a sealed cooler."
    ],
    correctIndex: 0,
    explanation: "If your employer holds an off-site liquor sales license, you may carry alcoholic beverages in closed containers for work. The exception does not allow drinking while driving.",
    source: "CA Driver’s Handbook (rev. 6/2025) · p. 75",
    studyTopic: "ca-208",
    curriculumArea: "alcohol-drugs",
    sourceUrl: "https://www.dmv.ca.gov/portal/handbook/california-driver-handbook/alcohol-and-drugs/",
    reviewedOn: "2026-12-22",
    handbookSourceUrl: "https://www.dmv.ca.gov/portal/handbook/california-driver-handbook/alcohol-and-drugs/"
  },
  {
    id: "ca-210",
    officialSample: false,
    category: "Teen Permit & Alcohol/Drugs",
    prompt: "How can a parent or guardian ask DMV to cancel a minor’s driver’s license?",
    choices: [
      "By filing a collision report with DMV.",
      "By signing the teen’s instruction permit.",
      "By submitting DMV’s cancellation form."
    ],
    correctIndex: 2,
    explanation: "A parent or guardian can complete DMV’s Request for Cancellation or Surrender of a Driver License or ID Card. The teen does not need a history of collisions.",
    source: "CA Driver’s Handbook (rev. 6/2025) · p. 4",
    studyTopic: "ca-210",
    curriculumArea: "teen-rules",
    sourceUrl: "https://www.dmv.ca.gov/portal/handbook/california-driver-handbook/getting-an-instruction-permit-and-drivers-license/",
    reviewedOn: "2026-12-22",
    studyStrand: "teen-responsibilities",
    handbookSourceUrl: "https://www.dmv.ca.gov/portal/handbook/california-driver-handbook/getting-an-instruction-permit-and-drivers-license/"
  },
  {
    id: "ca-211",
    officialSample: false,
    category: "Safe Driving & Sharing the Road",
    prompt: "You are hauling loose items in the bed of a pickup. What should you do before driving?",
    choices: [
      "Secure the items so they cannot create a hazard.",
      "Place the heaviest items on top of the others.",
      "Stack the items against the closed tailgate."
    ],
    correctIndex: 0,
    explanation: "Secure loose cargo before entering traffic. You may not drive with an unsecured load that poses a safety hazard.",
    source: "CA Driver’s Handbook (rev. 6/2025) · p. 52",
    sourceUrl: "https://www.dmv.ca.gov/portal/handbook/california-driver-handbook/laws-and-rules-of-the-road-cont2/",
    reviewedOn: "2026-12-22",
    curriculumArea: "safe-driving",
    studyTopic: "ca-211",
    handbookSourceUrl: "https://www.dmv.ca.gov/portal/handbook/california-driver-handbook/laws-and-rules-of-the-road-cont2/"
  },
  {
    id: "ca-212",
    officialSample: false,
    category: "Safe Driving & Sharing the Road",
    prompt: "A load is tied down but blocks your view to the side. What should you do before driving?",
    choices: [
      "Rearrange the load to clear your view.",
      "Tighten the straps to prevent shifting.",
      "Plan a route that avoids lane changes."
    ],
    correctIndex: 0,
    explanation: "Even a secured load must allow you to control the vehicle and see ahead and to both sides.",
    source: "CA Driver’s Handbook (rev. 6/2025) · p. 52",
    sourceUrl: "https://www.dmv.ca.gov/portal/handbook/california-driver-handbook/laws-and-rules-of-the-road-cont2/",
    reviewedOn: "2026-12-22",
    curriculumArea: "safe-driving",
    studyTopic: "ca-212",
    handbookSourceUrl: "https://www.dmv.ca.gov/portal/handbook/california-driver-handbook/laws-and-rules-of-the-road-cont2/"
  },
  {
    id: "ca-213",
    officialSample: false,
    category: "Safe Driving & Sharing the Road",
    prompt: "Your load extends more than four feet past the rear bumper. How must you mark it by day and at night?",
    choices: [
      "A red or fluorescent orange flag by day and two red lights at night.",
      "A red or fluorescent orange flag by day and one white light at night.",
      "Two red reflectors by day and a flashing amber light at night."
    ],
    correctIndex: 0,
    explanation: "Even when tied down, a load extending more than four feet past the rear bumper needs a 12-inch square red or fluorescent orange flag in daylight and two red lights at night.",
    source: "CA Driver’s Handbook (rev. 6/2025) · p. 52",
    sourceUrl: "https://www.dmv.ca.gov/portal/handbook/california-driver-handbook/laws-and-rules-of-the-road-cont2/",
    reviewedOn: "2026-12-22",
    curriculumArea: "safe-driving",
    studyTopic: "ca-213",
    handbookSourceUrl: "https://www.dmv.ca.gov/portal/handbook/california-driver-handbook/laws-and-rules-of-the-road-cont2/"
  },
  {
    id: "ca-215",
    officialSample: false,
    category: "Safe Driving & Sharing the Road",
    prompt: "How should you transport a dog in the open bed of a pickup?",
    choices: [
      "Secure it so it cannot fall or jump out.",
      "Let it ride loose behind a closed tailgate.",
      "Let it ride loose if it stays near the cab."
    ],
    correctIndex: 0,
    explanation: "Secure any animal riding in the back of a truck so it cannot fall, jump, or be thrown out. A closed tailgate alone is insufficient.",
    source: "CA Driver’s Handbook (rev. 6/2025) · p. 52",
    sourceUrl: "https://www.dmv.ca.gov/portal/handbook/california-driver-handbook/laws-and-rules-of-the-road-cont2/",
    reviewedOn: "2026-12-22",
    curriculumArea: "safe-driving",
    studyTopic: "ca-215",
    handbookSourceUrl: "https://www.dmv.ca.gov/portal/handbook/california-driver-handbook/laws-and-rules-of-the-road-cont2/"
  },
  {
    id: "ca-216",
    officialSample: false,
    category: "Safe Driving & Sharing the Road",
    prompt: "When may a passenger ride in the bed of a pickup?",
    choices: [
      "When buckled into a securely mounted seat.",
      "When seated on the floor behind the cab.",
      "When seated below the sides on a short trip."
    ],
    correctIndex: 0,
    explanation: "Anyone riding in the back of a truck needs a secure seat and must wear a safety belt, even on a short trip.",
    source: "CA Driver’s Handbook (rev. 6/2025) · pp. 52, 65",
    sourceUrl: "https://www.dmv.ca.gov/portal/handbook/california-driver-handbook/laws-and-rules-of-the-road-cont2/",
    reviewedOn: "2026-12-22",
    curriculumArea: "safe-driving",
    studyTopic: "ca-216",
    handbookSourceUrl: "https://www.dmv.ca.gov/portal/handbook/california-driver-handbook/laws-and-rules-of-the-road-cont2/"
  },
  {
    id: "ca-217",
    officialSample: false,
    category: "Safe Driving & Sharing the Road",
    prompt: "Before opening your car door on the traffic side, what should you do?",
    choices: [
      "Check your blind spots for approaching traffic.",
      "Check only your mirror for approaching traffic.",
      "Open the door slightly to alert passing drivers."
    ],
    correctIndex: 0,
    explanation: "Look for bicyclists and other vehicles in your blind spots before opening the door. A mirror check alone can miss someone riding next to you.",
    source: "CA Driver’s Handbook (rev. 6/2025) · p. 58",
    sourceUrl: "https://www.dmv.ca.gov/portal/handbook/california-driver-handbook/safe-driving/",
    reviewedOn: "2026-12-22",
    curriculumArea: "safe-driving",
    studyTopic: "ca-217",
    handbookSourceUrl: "https://www.dmv.ca.gov/portal/handbook/california-driver-handbook/safe-driving/"
  },
  {
    id: "ca-218",
    officialSample: false,
    category: "Safe Driving & Sharing the Road",
    prompt: "Your 15-year-old passenger is not wearing a seat belt. Can you receive a ticket as the driver?",
    choices: [
      "Yes, even if the passenger is in the back seat.",
      "Only if the passenger sits in the front seat.",
      "No, only the passenger can receive a ticket."
    ],
    correctIndex: 0,
    explanation: "You and your passengers must wear seat belts. You can also receive a ticket if a passenger under 16 is unbelted.",
    source: "CA Driver’s Handbook (rev. 6/2025) · p. 65",
    sourceUrl: "https://www.dmv.ca.gov/portal/handbook/california-driver-handbook/safe-driving-cont1/",
    reviewedOn: "2026-12-22",
    curriculumArea: "safe-driving",
    studyTopic: "ca-218",
    handbookSourceUrl: "https://www.dmv.ca.gov/portal/handbook/california-driver-handbook/safe-driving-cont1/"
  },
  {
    id: "ca-219",
    officialSample: false,
    category: "Safe Driving & Sharing the Road",
    prompt: "Your car has air bags. How should you wear your lap and shoulder belt?",
    choices: [
      "Low across your hips and across your shoulder and chest.",
      "Across your stomach and across your shoulder and chest.",
      "Low across your hips and under your arm across your chest."
    ],
    correctIndex: 0,
    explanation: "Air bags work with seat belts. Keep the lap belt snug and low across your hips and the shoulder strap across your shoulder and chest with little or no slack. Never put it under your arm or behind your back.",
    source: "CA Driver’s Handbook (rev. 6/2025) · pp. 65, 67",
    sourceUrl: "https://www.dmv.ca.gov/portal/handbook/california-driver-handbook/safe-driving-cont1/",
    reviewedOn: "2026-12-22",
    curriculumArea: "safe-driving",
    studyTopic: "ca-219",
    handbookSourceUrl: "https://www.dmv.ca.gov/portal/handbook/california-driver-handbook/safe-driving-cont1/"
  },
  {
    id: "ca-221",
    officialSample: false,
    category: "Safe Driving & Sharing the Road",
    prompt: "What are two possible effects of drowsiness on your driving?",
    choices: [
      "It can impair your vision and slow your reactions.",
      "It can sharpen your vision but slow your reactions.",
      "It can impair your vision but speed up your reactions."
    ],
    correctIndex: 0,
    explanation: "Fatigue can make it harder to see and take longer to react to hazards, even without alcohol or drugs.",
    source: "CA Driver’s Handbook (rev. 6/2025) · p. 9",
    sourceUrl: "https://www.dmv.ca.gov/portal/handbook/california-driver-handbook/introduction-to-driving/",
    reviewedOn: "2026-12-22",
    curriculumArea: "safe-driving",
    studyTopic: "ca-221",
    handbookSourceUrl: "https://www.dmv.ca.gov/portal/handbook/california-driver-handbook/introduction-to-driving/"
  },
  {
    id: "ca-222",
    officialSample: false,
    category: "Safe Driving & Sharing the Road",
    prompt: "You plan to drive after taking an over-the-counter medicine. What should you do?",
    choices: [
      "Check how the medicine can affect your driving.",
      "Assume the recommended dose is safe for driving.",
      "Drive as usual if you took the medicine with food."
    ],
    correctIndex: 0,
    explanation: "You are responsible for knowing how your medicines affect you. Prescription and over-the-counter drugs can make you sleepy or otherwise impair your driving.",
    source: "CA Driver’s Handbook (rev. 6/2025) · p. 9",
    sourceUrl: "https://www.dmv.ca.gov/portal/handbook/california-driver-handbook/introduction-to-driving/",
    reviewedOn: "2026-12-22",
    curriculumArea: "safe-driving",
    studyTopic: "ca-222",
    handbookSourceUrl: "https://www.dmv.ca.gov/portal/handbook/california-driver-handbook/introduction-to-driving/"
  },
  {
    id: "ca-223",
    officialSample: false,
    category: "Safe Driving & Sharing the Road",
    prompt: "You are backing up while turning and looking behind you. Where should you place your steering hand?",
    choices: [
      "At 12 o’clock.",
      "At 6 o’clock.",
      "At 9 o’clock."
    ],
    correctIndex: 0,
    explanation: "Turning while backing up is one of the few times you may steer with one hand. Place it at 12 o’clock so you can look behind you.",
    source: "CA Driver’s Handbook (rev. 6/2025) · p. 10",
    sourceUrl: "https://www.dmv.ca.gov/portal/handbook/california-driver-handbook/introduction-to-driving/",
    reviewedOn: "2026-12-22",
    curriculumArea: "safe-driving",
    studyTopic: "ca-223",
    handbookSourceUrl: "https://www.dmv.ca.gov/portal/handbook/california-driver-handbook/introduction-to-driving/"
  },
  {
    id: "ca-225",
    officialSample: false,
    category: "Safe Driving & Sharing the Road",
    prompt: "How should you check for vehicles and pedestrians before backing straight out of a parking space?",
    choices: [
      "Use your rearview mirror and look over your shoulder.",
      "Check both side mirrors and the rearview mirror only.",
      "Look over your shoulder after you start moving backward."
    ],
    correctIndex: 0,
    explanation: "Check traffic and blind spots before backing. Look in the rearview mirror and over your shoulder because mirrors alone can miss vehicles and pedestrians.",
    source: "CA Driver’s Handbook (rev. 6/2025) · p. 27",
    sourceUrl: "https://www.dmv.ca.gov/portal/handbook/california-driver-handbook/navigating-the-roads-cont1/",
    reviewedOn: "2026-12-22",
    curriculumArea: "safe-driving",
    studyTopic: "ca-225",
    handbookSourceUrl: "https://www.dmv.ca.gov/portal/handbook/california-driver-handbook/navigating-the-roads-cont1/"
  },
  {
    id: "ca-227",
    officialSample: false,
    category: "Rules of the Road",
    prompt: "On a two-lane road, how close to a bridge may you use the oncoming lane to pass?",
    choices: [
      "100 feet.",
      "50 feet.",
      "25 feet."
    ],
    correctIndex: 0,
    explanation: "Do not pass within 100 feet of a bridge, intersection, tunnel, railroad crossing or other hazardous area. Avoid passing at crossroads and driveways or where a hill or curve hides traffic. Leave enough space to return to your lane.",
    source: "CA Driver’s Handbook (rev. 6/2025) · p. 24",
    sourceUrl: "https://www.dmv.ca.gov/portal/handbook/california-driver-handbook/navigating-the-roads/",
    reviewedOn: "2026-12-22",
    curriculumArea: "lanes-passing",
    studyTopic: "ca-227",
    handbookSourceUrl: "https://www.dmv.ca.gov/portal/handbook/california-driver-handbook/navigating-the-roads/"
  },
  {
    id: "ca-229",
    officialSample: false,
    category: "Rules of the Road",
    prompt: "You need to move across several lanes on a highway. How should you change lanes?",
    choices: [
      "Move one lane at a time and check blind spots each time.",
      "Check blind spots once and cross the lanes in one move.",
      "Move one lane at a time and rely on mirrors after the first move."
    ],
    correctIndex: 0,
    explanation: "For each lane change, signal, check your mirrors and nearby traffic, and look over your shoulder toward the next lane. Check blind spots for drivers, motorcyclists, bicyclists, and pedestrians each time.",
    source: "CA Driver’s Handbook (rev. 6/2025) · p. 23",
    sourceUrl: "https://www.dmv.ca.gov/portal/handbook/california-driver-handbook/navigating-the-roads/",
    reviewedOn: "2026-12-22",
    curriculumArea: "lanes-passing",
    studyTopic: "ca-229",
    handbookSourceUrl: "https://www.dmv.ca.gov/portal/handbook/california-driver-handbook/navigating-the-roads/"
  },
  {
    id: "ca-230",
    officialSample: false,
    category: "Rules of the Road",
    prompt: "A solid line now separates your lane from the freeway exit you wanted. What should you do?",
    choices: [
      "Stay on the freeway and take the next exit.",
      "Signal and cross the solid line if it is clear.",
      "Slow down and wait for a gap to cross the line."
    ],
    correctIndex: 0,
    explanation: "Plan your exit early. Do not cross a solid line to reach an exit you missed.",
    source: "CA Driver’s Handbook (rev. 6/2025) · p. 23",
    sourceUrl: "https://www.dmv.ca.gov/portal/handbook/california-driver-handbook/navigating-the-roads/",
    reviewedOn: "2026-12-22",
    curriculumArea: "lanes-passing",
    studyTopic: "ca-230",
    handbookSourceUrl: "https://www.dmv.ca.gov/portal/handbook/california-driver-handbook/navigating-the-roads/"
  },
  {
    id: "ca-233",
    officialSample: false,
    category: "Right-of-Way & Turns",
    prompt: "You are in a separate right-turn lane with a traffic light on its right curb. Which signal should you follow?",
    choices: [
      "The light on the right curb of your lane.",
      "The light for traffic going straight ahead.",
      "The light facing traffic on the cross street."
    ],
    correctIndex: 0,
    explanation: "Obey the light or sign on the right curb of a separate right-turn lane. Always yield to pedestrians in the crosswalk when turning.",
    source: "CA Driver’s Handbook (rev. 6/2025) · p. 19",
    sourceUrl: "https://www.dmv.ca.gov/portal/handbook/california-driver-handbook/navigating-the-roads/",
    reviewedOn: "2026-12-22",
    curriculumArea: "right-of-way",
    studyTopic: "ca-233",
    handbookSourceUrl: "https://www.dmv.ca.gov/portal/handbook/california-driver-handbook/navigating-the-roads/"
  },
  {
    id: "ca-235",
    officialSample: false,
    category: "Right-of-Way & Turns",
    prompt: "You turn left from a two-way street onto a three-lane one-way street. Unless signs or arrows say otherwise, where may you finish?",
    choices: [
      "In any open lane.",
      "In the left lane only.",
      "In the right lane only."
    ],
    correctIndex: 0,
    explanation: "Start from the lane nearest the center of the two-way street. When the one-way street has three or more lanes in your direction, you may finish in any open lane.",
    source: "CA Driver’s Handbook (rev. 6/2025) · p. 21",
    sourceUrl: "https://www.dmv.ca.gov/portal/handbook/california-driver-handbook/navigating-the-roads/",
    reviewedOn: "2026-12-22",
    curriculumArea: "right-of-way",
    studyTopic: "ca-235",
    handbookSourceUrl: "https://www.dmv.ca.gov/portal/handbook/california-driver-handbook/navigating-the-roads/"
  },
  {
    id: "ca-236",
    officialSample: false,
    category: "Right-of-Way & Turns",
    prompt: "You miss your exit in a roundabout. What should you do?",
    choices: [
      "Continue around to the same exit.",
      "Stop and back up when traffic clears.",
      "Stop and wait for a gap to turn back."
    ],
    correctIndex: 0,
    explanation: "Keep moving in the direction of traffic until you reach your exit again. Do not stop, reverse, or cut across traffic.",
    source: "CA Driver’s Handbook (rev. 6/2025) · p. 40",
    sourceUrl: "https://www.dmv.ca.gov/portal/handbook/california-driver-handbook/laws-and-rules-of-the-road/",
    reviewedOn: "2026-12-22",
    curriculumArea: "right-of-way",
    studyTopic: "ca-236",
    handbookSourceUrl: "https://www.dmv.ca.gov/portal/handbook/california-driver-handbook/laws-and-rules-of-the-road/"
  },
  {
    id: "ca-237",
    officialSample: false,
    category: "Right-of-Way & Turns",
    prompt: "You plan to go straight through a two-lane roundabout. No signs or markings direct you to a particular lane. Which lane should you use?",
    choices: [
      "Enter in either lane and exit in that same lane.",
      "Enter in the right lane and exit in the left lane.",
      "Enter in the left lane and exit in the right lane."
    ],
    correctIndex: 0,
    explanation: "Follow the signs and lane markings. In a two-lane roundabout like the one shown in the handbook, you may go straight from either lane and should leave in the lane you entered.",
    source: "CA Driver’s Handbook (rev. 6/2025) · p. 40",
    sourceUrl: "https://www.dmv.ca.gov/portal/handbook/california-driver-handbook/laws-and-rules-of-the-road/",
    reviewedOn: "2026-12-22",
    curriculumArea: "right-of-way",
    studyTopic: "ca-237",
    handbookSourceUrl: "https://www.dmv.ca.gov/portal/handbook/california-driver-handbook/laws-and-rules-of-the-road/"
  },
  {
    id: "ca-238",
    officialSample: false,
    category: "Signs & Signals",
    prompt: "You are at the curb. The DON’T WALK signal is flashing and there is no countdown timer. What should you do?",
    choices: [
      "Wait for the WALK signal before starting across.",
      "Start across if you can reach the other side quickly.",
      "Start across if all approaching traffic has stopped."
    ],
    correctIndex: 0,
    explanation: "With no countdown, do not start crossing while DON’T WALK flashes. People already crossing should finish, and drivers must yield to them.",
    source: "CA Driver’s Handbook (rev. 6/2025) · p. 35",
    sourceUrl: "https://www.dmv.ca.gov/portal/handbook/california-driver-handbook/laws-and-rules-of-the-road/",
    reviewedOn: "2026-12-22",
    curriculumArea: "signs-signals",
    studyTopic: "ca-238",
    handbookSourceUrl: "https://www.dmv.ca.gov/portal/handbook/california-driver-handbook/laws-and-rules-of-the-road/"
  },
  {
    id: "ca-239",
    officialSample: false,
    category: "Safe Driving & Sharing the Road",
    prompt: "What does an orange and red triangle on the rear of a vehicle mean?",
    choices: [
      "The vehicle moves slowly.",
      "The vehicle carries hazardous cargo.",
      "The vehicle makes frequent stops."
    ],
    correctIndex: 0,
    explanation: "The triangle identifies a slow-moving vehicle, such as road maintenance equipment traveling at 25 mph or less. It may accelerate slowly or lose speed on hills.",
    source: "CA Driver’s Handbook (rev. 6/2025) · p. 45",
    sourceUrl: "https://www.dmv.ca.gov/portal/handbook/california-driver-handbook/laws-and-rules-of-the-road-cont1/",
    reviewedOn: "2026-12-22",
    curriculumArea: "sharing-road",
    studyTopic: "ca-239",
    handbookSourceUrl: "https://www.dmv.ca.gov/portal/handbook/california-driver-handbook/laws-and-rules-of-the-road-cont1/"
  },
  {
    id: "ca-240",
    officialSample: false,
    category: "Safe Driving & Sharing the Road",
    prompt: "An emergency vehicle ahead has its siren or flashing lights on. How far behind it must you stay?",
    choices: [
      "At least 300 feet.",
      "At least 100 feet.",
      "At least 50 feet."
    ],
    correctIndex: 0,
    explanation: "Do not follow within 300 feet of a fire engine, police vehicle, ambulance, or other emergency vehicle using a siren or flashing lights.",
    source: "CA Driver’s Handbook (rev. 6/2025) · p. 45",
    sourceUrl: "https://www.dmv.ca.gov/portal/handbook/california-driver-handbook/laws-and-rules-of-the-road-cont1/",
    reviewedOn: "2026-12-22",
    curriculumArea: "sharing-road",
    studyTopic: "ca-240",
    handbookSourceUrl: "https://www.dmv.ca.gov/portal/handbook/california-driver-handbook/laws-and-rules-of-the-road-cont1/"
  },
  {
    id: "ca-241",
    officialSample: false,
    category: "Safe Driving & Sharing the Road",
    prompt: "What is the highest posted speed limit on a road where you may drive a neighborhood electric vehicle?",
    choices: [
      "35 mph.",
      "40 mph.",
      "45 mph."
    ],
    correctIndex: 0,
    explanation: "Neighborhood electric vehicles and low-speed vehicles have a top speed of 25 mph. They may not travel on roads with speed limits above 35 mph.",
    source: "CA Driver’s Handbook (rev. 6/2025) · p. 46",
    sourceUrl: "https://www.dmv.ca.gov/portal/handbook/california-driver-handbook/laws-and-rules-of-the-road-cont1/",
    reviewedOn: "2026-12-22",
    curriculumArea: "sharing-road",
    studyTopic: "ca-241",
    handbookSourceUrl: "https://www.dmv.ca.gov/portal/handbook/california-driver-handbook/laws-and-rules-of-the-road-cont1/"
  },
  {
    id: "ca-242",
    officialSample: false,
    category: "Safe Driving & Sharing the Road",
    prompt: "When must a 16-year-old bicyclist wear a helmet?",
    choices: [
      "On every ride, including in a bike lane.",
      "Only when riding outside a bike lane.",
      "Only when riding between sunset and sunrise."
    ],
    correctIndex: 0,
    explanation: "Bicyclists under 18 must wear a helmet, even in a bicycle lane.",
    source: "CA Driver’s Handbook (rev. 6/2025) · p. 47",
    sourceUrl: "https://www.dmv.ca.gov/portal/handbook/california-driver-handbook/laws-and-rules-of-the-road-cont1/",
    reviewedOn: "2026-12-22",
    curriculumArea: "sharing-road",
    studyTopic: "ca-242",
    handbookSourceUrl: "https://www.dmv.ca.gov/portal/handbook/california-driver-handbook/laws-and-rules-of-the-road-cont1/"
  },
  {
    id: "ca-243",
    officialSample: false,
    category: "Safe Driving & Sharing the Road",
    prompt: "What front light is required on a bicycle at night?",
    choices: [
      "A white light visible from 300 feet.",
      "A white light visible from 100 feet.",
      "A red light visible from 300 feet."
    ],
    correctIndex: 0,
    explanation: "A bicycle needs a white front light visible from 300 feet at night. Reflective clothing cannot replace the light.",
    source: "CA Driver’s Handbook (rev. 6/2025) · p. 47",
    sourceUrl: "https://www.dmv.ca.gov/portal/handbook/california-driver-handbook/laws-and-rules-of-the-road-cont1/",
    reviewedOn: "2026-12-22",
    curriculumArea: "sharing-road",
    studyTopic: "ca-243",
    handbookSourceUrl: "https://www.dmv.ca.gov/portal/handbook/california-driver-handbook/laws-and-rules-of-the-road-cont1/"
  },
  {
    id: "ca-244",
    officialSample: false,
    category: "Rules of the Road",
    prompt: "What do shared roadway bicycle markings mean?",
    choices: [
      "Bicyclists may use the traffic lane.",
      "Only bicyclists may use the lane.",
      "Bicyclists must ride on the shoulder."
    ],
    correctIndex: 0,
    explanation: "These markings remind drivers that bicyclists can occupy the lane and help riders choose a safe position. Drivers must still allow room when passing.",
    source: "CA Driver’s Handbook (rev. 6/2025) · p. 17",
    sourceUrl: "https://www.dmv.ca.gov/portal/handbook/california-driver-handbook/navigating-the-roads/",
    reviewedOn: "2026-12-22",
    curriculumArea: "lanes-passing",
    studyTopic: "ca-244",
    handbookSourceUrl: "https://www.dmv.ca.gov/portal/handbook/california-driver-handbook/navigating-the-roads/"
  },
  {
    id: "ca-245",
    officialSample: false,
    category: "Safe Driving & Sharing the Road",
    prompt: "Why should you check the traffic behind you before slowing down?",
    choices: [
      "To help prevent a rear-end collision.",
      "To see if you can skip signaling a turn.",
      "To decide who has the right-of-way."
    ],
    correctIndex: 0,
    explanation: "Knowing how closely another vehicle is following helps you plan a safe slowdown and avoid a rear-end collision.",
    source: "CA Driver’s Handbook (rev. 6/2025) · p. 59",
    sourceUrl: "https://www.dmv.ca.gov/portal/handbook/california-driver-handbook/safe-driving/",
    reviewedOn: "2026-12-22",
    curriculumArea: "safe-driving",
    studyTopic: "ca-245",
    handbookSourceUrl: "https://www.dmv.ca.gov/portal/handbook/california-driver-handbook/safe-driving/"
  },
  {
    id: "ca-246",
    officialSample: false,
    category: "Safe Driving & Sharing the Road",
    prompt: "A driver merges too closely in front of you. How should you create more following distance?",
    choices: [
      "Ease off the accelerator.",
      "Match the other vehicle’s speed.",
      "Flash your lights at the driver."
    ],
    correctIndex: 0,
    explanation: "Taking your foot off the accelerator allows a gap to open. Avoid following the merging vehicle too closely.",
    source: "CA Driver’s Handbook (rev. 6/2025) · p. 57",
    sourceUrl: "https://www.dmv.ca.gov/portal/handbook/california-driver-handbook/safe-driving/",
    reviewedOn: "2026-12-22",
    curriculumArea: "safe-driving",
    studyTopic: "ca-246",
    handbookSourceUrl: "https://www.dmv.ca.gov/portal/handbook/california-driver-handbook/safe-driving/"
  },
  {
    id: "ca-247",
    officialSample: false,
    category: "Safe Driving & Sharing the Road",
    prompt: "You leave a brightly lit parking lot for a dark road at night. What should you do?",
    choices: [
      "Drive slowly until your eyes adjust.",
      "Match the speed of traffic right away.",
      "Look toward oncoming lights to adjust."
    ],
    correctIndex: 0,
    explanation: "Your eyes need time to adjust to darkness. Drive slowly during that time.",
    source: "CA Driver’s Handbook (rev. 6/2025) · p. 59",
    sourceUrl: "https://www.dmv.ca.gov/portal/handbook/california-driver-handbook/safe-driving/",
    reviewedOn: "2026-12-22",
    curriculumArea: "safe-driving",
    studyTopic: "ca-247",
    handbookSourceUrl: "https://www.dmv.ca.gov/portal/handbook/california-driver-handbook/safe-driving/"
  },
  {
    id: "ca-248",
    officialSample: false,
    category: "Safe Driving & Sharing the Road",
    prompt: "At night or in heavy fog, how should you choose a safe speed?",
    choices: [
      "Make sure you can stop within the distance you can see.",
      "Match the speed of the vehicle whose lights you can see.",
      "Keep to the posted speed if the road appears straight."
    ],
    correctIndex: 0,
    explanation: "At night you need room to stop within the area lit by your headlights. In heavy fog, slow enough to stop within sight. Delay your trip or pull off safely if you cannot see well enough to drive.",
    source: "CA Driver’s Handbook (rev. 6/2025) · pp. 59, 64",
    sourceUrl: "https://www.dmv.ca.gov/portal/handbook/california-driver-handbook/safe-driving/",
    reviewedOn: "2026-12-22",
    curriculumArea: "safe-driving",
    studyTopic: "ca-248",
    handbookSourceUrl: "https://www.dmv.ca.gov/portal/handbook/california-driver-handbook/safe-driving/"
  },
  {
    id: "ca-249",
    officialSample: false,
    category: "Safe Driving & Sharing the Road",
    prompt: "Why should you be especially careful on bridges and overpasses in freezing weather?",
    choices: [
      "They can freeze before the rest of the road.",
      "They usually freeze after the rest of the road.",
      "They develop ice only when snow is falling."
    ],
    correctIndex: 0,
    explanation: "Bridges and overpasses tend to freeze first. You can encounter icy spots even when the road leading up to a bridge is clear.",
    source: "CA Driver’s Handbook (rev. 6/2025) · p. 61",
    sourceUrl: "https://www.dmv.ca.gov/portal/handbook/california-driver-handbook/safe-driving/",
    reviewedOn: "2026-12-22",
    curriculumArea: "safe-driving",
    studyTopic: "ca-249",
    handbookSourceUrl: "https://www.dmv.ca.gov/portal/handbook/california-driver-handbook/safe-driving/"
  },
  {
    id: "ca-250",
    officialSample: false,
    category: "Safe Driving & Sharing the Road",
    prompt: "On a slippery road, when should you shift to a low gear for a steep downhill grade?",
    choices: [
      "Before you begin the descent.",
      "Halfway down the hill.",
      "When the tires begin to skid."
    ],
    correctIndex: 0,
    explanation: "Shifting to low gear before going down a steep hill helps prevent skidding on slippery roads.",
    source: "CA Driver’s Handbook (rev. 6/2025) · p. 60",
    sourceUrl: "https://www.dmv.ca.gov/portal/handbook/california-driver-handbook/safe-driving/",
    reviewedOn: "2026-12-22",
    curriculumArea: "safe-driving",
    studyTopic: "ca-250",
    handbookSourceUrl: "https://www.dmv.ca.gov/portal/handbook/california-driver-handbook/safe-driving/"
  },
  {
    id: "ca-252",
    officialSample: false,
    category: "Safe Driving & Sharing the Road",
    prompt: "How can you reduce glare from the sun while driving?",
    choices: [
      "Clean both sides of your windshield.",
      "Use high beams when facing the sun.",
      "Drive close behind a taller vehicle."
    ],
    correctIndex: 0,
    explanation: "Keep the windshield clean inside and out to reduce glare. Leave space around your vehicle and watch carefully for pedestrians.",
    source: "CA Driver’s Handbook (rev. 6/2025) · p. 60",
    sourceUrl: "https://www.dmv.ca.gov/portal/handbook/california-driver-handbook/safe-driving/",
    reviewedOn: "2026-12-22",
    curriculumArea: "safe-driving",
    studyTopic: "ca-252",
    handbookSourceUrl: "https://www.dmv.ca.gov/portal/handbook/california-driver-handbook/safe-driving/"
  },
  {
    id: "ca-253",
    officialSample: false,
    category: "Safe Driving & Sharing the Road",
    prompt: "You see a collision ahead. How can you warn drivers behind you?",
    choices: [
      "Turn on your emergency flashers.",
      "Switch on your high beams.",
      "Turn on your left turn signal."
    ],
    correctIndex: 0,
    explanation: "Emergency flashers, light taps on the brake pedal, or a hand signal can warn drivers behind you of a collision or other hazard.",
    source: "CA Driver’s Handbook (rev. 6/2025) · p. 12",
    sourceUrl: "https://www.dmv.ca.gov/portal/handbook/california-driver-handbook/introduction-to-driving/",
    reviewedOn: "2026-12-22",
    curriculumArea: "emergencies",
    studyTopic: "ca-253",
    handbookSourceUrl: "https://www.dmv.ca.gov/portal/handbook/california-driver-handbook/introduction-to-driving/"
  },
  {
    id: "ca-254",
    officialSample: false,
    category: "Safe Driving & Sharing the Road",
    prompt: "When may you throw a lit cigarette from your vehicle?",
    choices: [
      "Under no circumstances.",
      "When the shoulder is paved.",
      "When no traffic is nearby."
    ],
    correctIndex: 0,
    explanation: "Never throw a cigarette, cigar, or any other flaming or glowing substance from your vehicle, even onto an empty paved shoulder.",
    source: "CA Driver’s Handbook (rev. 6/2025) · p. 52",
    sourceUrl: "https://www.dmv.ca.gov/portal/handbook/california-driver-handbook/laws-and-rules-of-the-road-cont2/",
    reviewedOn: "2026-12-22",
    curriculumArea: "safe-driving",
    studyTopic: "ca-254",
    handbookSourceUrl: "https://www.dmv.ca.gov/portal/handbook/california-driver-handbook/laws-and-rules-of-the-road-cont2/"
  },
  {
    id: "ca-255",
    officialSample: false,
    category: "Safe Driving & Sharing the Road",
    prompt: "You sign a traffic ticket but fail to appear in court as promised. What may DMV do?",
    choices: [
      "Suspend your driving privilege until you appear.",
      "Restrict your driving to work trips for 30 days.",
      "Remove the citation when your license expires."
    ],
    correctIndex: 0,
    explanation: "Signing a traffic ticket is a promise to appear in court. Failure to appear goes on your driving record and may lead to suspension until you appear.",
    source: "CA Driver’s Handbook (rev. 6/2025) · p. 54",
    sourceUrl: "https://www.dmv.ca.gov/portal/handbook/california-driver-handbook/laws-and-rules-of-the-road-cont2/",
    reviewedOn: "2026-12-22",
    curriculumArea: "safe-driving",
    studyTopic: "ca-255",
    handbookSourceUrl: "https://www.dmv.ca.gov/portal/handbook/california-driver-handbook/laws-and-rules-of-the-road-cont2/"
  },
  {
    id: "ca-256",
    officialSample: false,
    category: "Rules of the Road",
    prompt: "After buying a vehicle, how long do you have to transfer ownership to your name?",
    choices: [
      "10 days.",
      "5 days.",
      "30 days."
    ],
    correctIndex: 0,
    explanation: "The buyer has 10 days to transfer ownership. The seller has a separate five-day deadline to notify DMV.",
    source: "CA Driver’s Handbook (rev. 6/2025) · p. 79",
    sourceUrl: "https://www.dmv.ca.gov/portal/handbook/california-driver-handbook/vehicle-registration-requirements/",
    reviewedOn: "2026-12-22",
    curriculumArea: "insurance-collisions",
    studyTopic: "ca-256",
    handbookSourceUrl: "https://www.dmv.ca.gov/portal/handbook/california-driver-handbook/vehicle-registration-requirements/"
  },
  {
    id: "ca-257",
    officialSample: false,
    category: "Rules of the Road",
    prompt: "You become a California resident or get a job in California. How long do you have to register your out-of-state vehicle?",
    choices: [
      "20 days.",
      "30 days.",
      "60 days."
    ],
    correctIndex: 0,
    explanation: "Register your out-of-state vehicle within 20 days of becoming a California resident or getting a job in California.",
    source: "CA Driver’s Handbook (rev. 6/2025) · p. 79",
    sourceUrl: "https://www.dmv.ca.gov/portal/handbook/california-driver-handbook/vehicle-registration-requirements/",
    reviewedOn: "2026-12-22",
    curriculumArea: "insurance-collisions",
    studyTopic: "ca-257",
    handbookSourceUrl: "https://www.dmv.ca.gov/portal/handbook/california-driver-handbook/vehicle-registration-requirements/"
  },
  {
    id: "ca-258",
    officialSample: false,
    category: "Safe Driving & Sharing the Road",
    prompt: "An officer gives you a Notice of Priority Reexamination with the top box checked. How soon must you contact DMV?",
    choices: [
      "Within five working days.",
      "Within ten working days.",
      "Within 30 calendar days."
    ],
    correctIndex: 0,
    explanation: "Contact DMV within five working days to start the process. Missing that deadline automatically suspends your driving privilege.",
    source: "CA Driver’s Handbook (rev. 6/2025) · p. 81",
    sourceUrl: "https://www.dmv.ca.gov/portal/handbook/california-driver-handbook/driver-safety/",
    reviewedOn: "2026-12-22",
    curriculumArea: "safe-driving",
    studyTopic: "ca-258",
    handbookSourceUrl: "https://www.dmv.ca.gov/portal/handbook/california-driver-handbook/driver-safety/"
  },
  {
    id: "ca-259",
    officialSample: false,
    category: "Safe Driving & Sharing the Road",
    prompt: "You know someone who can no longer drive safely. Which form can you send DMV to request a review of their driving ability?",
    choices: [
      "Request for Driver Reexamination (DS 699).",
      "Report of Traffic Accident (SR 1).",
      "Notice of Transfer and Release of Liability."
    ],
    correctIndex: 0,
    explanation: "Use DS 699 to ask DMV to review a driver’s qualifications. The other forms report a collision or a transfer of vehicle ownership.",
    source: "CA Driver’s Handbook (rev. 6/2025) · p. 56",
    sourceUrl: "https://www.dmv.ca.gov/portal/handbook/california-driver-handbook/laws-and-rules-of-the-road-cont2/",
    reviewedOn: "2026-12-22",
    curriculumArea: "safe-driving",
    studyTopic: "ca-259",
    handbookSourceUrl: "https://www.dmv.ca.gov/portal/handbook/california-driver-handbook/laws-and-rules-of-the-road-cont2/"
  },
  {
    id: "ca-260",
    officialSample: false,
    category: "Teen Permit & Alcohol/Drugs",
    prompt: "If you are under 18 and fail the knowledge test, how long must you wait to try again, excluding the day you failed?",
    choices: [
      "Seven days.",
      "One day.",
      "Fourteen days."
    ],
    correctIndex: 0,
    explanation: "Minors must wait seven days to retake the knowledge test. The day of the failed attempt does not count. The behind-the-wheel test has a separate waiting period.",
    source: "CA Driver’s Handbook (rev. 6/2025) · p. 5",
    sourceUrl: "https://www.dmv.ca.gov/portal/handbook/california-driver-handbook/the-testing-process/",
    reviewedOn: "2026-12-22",
    curriculumArea: "teen-rules",
    studyTopic: "ca-260",
    studyStrand: "permit-practice",
    handbookSourceUrl: "https://www.dmv.ca.gov/portal/handbook/california-driver-handbook/the-testing-process/"
  },
  {
    id: "ca-261",
    officialSample: false,
    category: "Teen Permit & Alcohol/Drugs",
    prompt: "You are 16 and just received your instruction permit. When can you start using it?",
    choices: [
      "When an instructor starts your driving lessons and validates it.",
      "When a parent signs your practice log and agrees to supervise you.",
      "When a licensed driver age 25 or older agrees to ride with you."
    ],
    correctIndex: 0,
    explanation: "A minor must begin behind-the-wheel training with an instructor who validates the permit. Receiving a permit does not allow you to drive alone.",
    source: "CA Driver’s Handbook (rev. 6/2025) · p. 3",
    sourceUrl: "https://www.dmv.ca.gov/portal/handbook/california-driver-handbook/getting-an-instruction-permit-and-drivers-license/",
    reviewedOn: "2026-12-22",
    curriculumArea: "teen-rules",
    studyTopic: "ca-261",
    studyStrand: "permit-practice",
    handbookSourceUrl: "https://www.dmv.ca.gov/portal/handbook/california-driver-handbook/getting-an-instruction-permit-and-drivers-license/"
  },
  {
    id: "ca-262",
    officialSample: false,
    category: "Teen Permit & Alcohol/Drugs",
    prompt: "You need to drive during restricted hours for a school activity. Who must sign the note you carry with your provisional license?",
    choices: [
      "Your principal, dean, or their designee.",
      "Your parent or legal guardian.",
      "Your driving instructor acting on their own."
    ],
    correctIndex: 0,
    explanation: "The school exception covers classes and school activities. Carry a note signed by your principal, dean, or someone they designate.",
    source: "CA Driver’s Handbook (rev. 6/2025) · p. 4",
    sourceUrl: "https://www.dmv.ca.gov/portal/handbook/california-driver-handbook/getting-an-instruction-permit-and-drivers-license/",
    reviewedOn: "2026-12-22",
    curriculumArea: "teen-rules",
    studyTopic: "ca-262",
    studyStrand: "provisional-limits",
    handbookSourceUrl: "https://www.dmv.ca.gov/portal/handbook/california-driver-handbook/getting-an-instruction-permit-and-drivers-license/"
  },
  {
    id: "ca-263",
    officialSample: false,
    category: "Teen Permit & Alcohol/Drugs",
    prompt: "You have a provisional license and must drive an immediate family member during restricted hours. Who must sign your note?",
    choices: [
      "Your parent or legal guardian.",
      "Your driving instructor.",
      "A licensed driver who is at least 25."
    ],
    correctIndex: 0,
    explanation: "Your parent or legal guardian must sign a note identifying the family member, why you need to drive, and the date the need will end.",
    source: "CA Driver’s Handbook (rev. 6/2025) · p. 4",
    sourceUrl: "https://www.dmv.ca.gov/portal/handbook/california-driver-handbook/getting-an-instruction-permit-and-drivers-license/",
    reviewedOn: "2026-12-22",
    curriculumArea: "teen-rules",
    studyTopic: "ca-263",
    studyStrand: "provisional-limits",
    handbookSourceUrl: "https://www.dmv.ca.gov/portal/handbook/california-driver-handbook/getting-an-instruction-permit-and-drivers-license/"
  },
  {
    id: "ca-264",
    officialSample: false,
    category: "Teen Permit & Alcohol/Drugs",
    prompt: "Your provisional license is suspended. What happens if you turn 18 before the suspension ends?",
    choices: [
      "The suspension remains in effect.",
      "The suspension ends on your birthday.",
      "The suspension becomes a warning."
    ],
    correctIndex: 0,
    explanation: "Turning 18 ends ordinary provisional status. It does not cancel an existing restriction, suspension, or probation sentence.",
    source: "CA Driver’s Handbook (rev. 6/2025) · p. 55",
    sourceUrl: "https://www.dmv.ca.gov/portal/handbook/california-driver-handbook/laws-and-rules-of-the-road-cont2/",
    reviewedOn: "2026-12-22",
    curriculumArea: "teen-rules",
    studyTopic: "ca-264",
    studyStrand: "teen-responsibilities",
    handbookSourceUrl: "https://www.dmv.ca.gov/portal/handbook/california-driver-handbook/laws-and-rules-of-the-road-cont2/"
  },
  {
    id: "ca-265",
    officialSample: false,
    category: "Right-of-Way & Turns",
    prompt: "You want to turn right at a circular red light. No sign prohibits the turn. When may you turn?",
    choices: [
      "After stopping fully and yielding to others.",
      "After slowing down if there is no cross traffic.",
      "Only after the light changes to green."
    ],
    correctIndex: 0,
    explanation: "Stop completely and check for pedestrians, bicyclists, and other traffic. Turn only when safe. A red arrow prohibits the turn until you get a green signal.",
    source: "CA Driver’s Handbook (rev. 6/2025) · p. 18",
    sourceUrl: "https://www.dmv.ca.gov/portal/handbook/california-driver-handbook/navigating-the-roads/",
    reviewedOn: "2026-12-22",
    curriculumArea: "right-of-way",
    studyTopic: "ca-265",
    handbookSourceUrl: "https://www.dmv.ca.gov/portal/handbook/california-driver-handbook/navigating-the-roads/"
  },
  {
    id: "ca-267",
    officialSample: false,
    category: "Signs & Signals",
    prompt: "A driver extends their left arm straight out of the window. What does this signal mean?",
    choices: [
      "Left turn.",
      "Right turn.",
      "Slow or stop."
    ],
    correctIndex: 0,
    explanation: "A straight left arm signals a left turn. Bending it upward signals a right turn, and bending it downward signals slowing or stopping.",
    source: "CA Driver’s Handbook (rev. 6/2025) · p. 10",
    sourceUrl: "https://www.dmv.ca.gov/portal/handbook/california-driver-handbook/introduction-to-driving/",
    reviewedOn: "2026-12-22",
    curriculumArea: "signs-signals",
    studyTopic: "ca-267",
    handbookSourceUrl: "https://www.dmv.ca.gov/portal/handbook/california-driver-handbook/introduction-to-driving/"
  },
  {
    id: "ca-268",
    officialSample: false,
    category: "Parking & Speed Limits",
    prompt: "You are towing a trailer on a freeway posted at 65 mph. In ideal conditions, what is your maximum speed?",
    choices: [
      "55 mph.",
      "60 mph.",
      "65 mph."
    ],
    correctIndex: 0,
    explanation: "The maximum speed while towing a trailer is 55 mph. Obey any lower posted limit and slow down further when conditions require it.",
    source: "CA Driver’s Handbook (rev. 6/2025) · p. 67",
    sourceUrl: "https://www.dmv.ca.gov/portal/handbook/california-driver-handbook/safe-driving-cont2/",
    reviewedOn: "2026-12-22",
    curriculumArea: "speed-parking",
    studyTopic: "ca-268",
    handbookSourceUrl: "https://www.dmv.ca.gov/portal/handbook/california-driver-handbook/safe-driving-cont2/"
  },
  {
    id: "ca-269",
    officialSample: false,
    category: "Safe Driving & Sharing the Road",
    prompt: "How does carrying a full load affect a large truck’s stopping distance at the same speed?",
    choices: [
      "It takes more distance to stop.",
      "It takes less distance to stop.",
      "It takes the same distance to stop."
    ],
    correctIndex: 0,
    explanation: "A loaded truck needs more room to stop than an empty truck. Do not pull in front of a truck and suddenly slow down or stop.",
    source: "CA Driver’s Handbook (rev.6/2025) · pp.42–43",
    sourceUrl: "https://www.dmv.ca.gov/portal/handbook/california-driver-handbook/laws-and-rules-of-the-road-cont1/",
    reviewedOn: "2026-12-22",
    curriculumArea: "sharing-road",
    studyTopic: "ca-269",
    handbookSourceUrl: "https://www.dmv.ca.gov/portal/handbook/california-driver-handbook/laws-and-rules-of-the-road-cont1/"
  },
  {
    id: "ca-270",
    officialSample: false,
    category: "Safe Driving & Sharing the Road",
    prompt: "A railroad signal or a person warns you that a train is coming. What is the minimum stopping distance from the nearest track?",
    choices: [
      "15 feet.",
      "5 feet.",
      "10 feet."
    ],
    correctIndex: 0,
    explanation: "Stop at least 15 feet from the nearest track and wait until you can cross safely.",
    source: "CA Driver’s Handbook (rev. 6/2025) · p. 51",
    sourceUrl: "https://www.dmv.ca.gov/portal/handbook/california-driver-handbook/laws-and-rules-of-the-road-cont1/",
    reviewedOn: "2026-12-22",
    curriculumArea: "sharing-road",
    studyTopic: "ca-270",
    handbookSourceUrl: "https://www.dmv.ca.gov/portal/handbook/california-driver-handbook/laws-and-rules-of-the-road-cont1/"
  },
  {
    id: "ca-271",
    officialSample: false,
    category: "Safe Driving & Sharing the Road",
    prompt: "On a two-lane road, a bicyclist is ahead on your right. An oncoming car leaves too little room to pass safely. What should you do?",
    choices: [
      "Slow down and let the car pass before passing the bicyclist.",
      "Speed up to pass the bicyclist before the car reaches you.",
      "Sound your horn so the bicyclist moves onto the shoulder."
    ],
    correctIndex: 0,
    explanation: "Handle one hazard at a time. Let the oncoming car pass, then move left to pass the bicyclist only when you have enough room.",
    source: "CA Driver’s Handbook (rev. 6/2025) · p. 68",
    sourceUrl: "https://www.dmv.ca.gov/portal/handbook/california-driver-handbook/safe-driving-cont2/",
    reviewedOn: "2026-12-22",
    curriculumArea: "sharing-road",
    studyTopic: "ca-271",
    handbookSourceUrl: "https://www.dmv.ca.gov/portal/handbook/california-driver-handbook/safe-driving-cont2/"
  },
  {
    id: "ca-272",
    officialSample: false,
    category: "Safe Driving & Sharing the Road",
    prompt: "What should you carry for better tire traction when driving in snowy areas?",
    choices: [
      "The right number and type of chains for your vehicle.",
      "One tire chain to use on whichever wheel slips first.",
      "Chains of any size for the two front tires."
    ],
    correctIndex: 0,
    explanation: "Snow chains improve traction. Carry the correct number and type for the vehicle you are driving.",
    source: "CA Driver’s Handbook (rev. 6/2025) · p. 62",
    sourceUrl: "https://www.dmv.ca.gov/portal/handbook/california-driver-handbook/safe-driving/",
    reviewedOn: "2026-12-22",
    curriculumArea: "safe-driving",
    studyTopic: "ca-272",
    handbookSourceUrl: "https://www.dmv.ca.gov/portal/handbook/california-driver-handbook/safe-driving/"
  },
  {
    id: "ca-273",
    officialSample: false,
    category: "Safe Driving & Sharing the Road",
    prompt: "Railroad gates stay down, but you see no train approaching. What should you do?",
    choices: [
      "Stay stopped and call the posted railroad emergency number or 911.",
      "Wait one minute and go around the gates if the tracks look clear.",
      "Ask a passenger to check both directions before driving around the gates."
    ],
    correctIndex: 0,
    explanation: "Never go around lowered gates or under gates that are coming down. If they stay down with no train in sight, call the posted railroad emergency number or 911.",
    source: "CA Driver’s Handbook (rev. 6/2025) · p. 51",
    sourceUrl: "https://www.dmv.ca.gov/portal/handbook/california-driver-handbook/laws-and-rules-of-the-road-cont1/",
    reviewedOn: "2026-12-22",
    curriculumArea: "sharing-road",
    studyTopic: "ca-273",
    handbookSourceUrl: "https://www.dmv.ca.gov/portal/handbook/california-driver-handbook/laws-and-rules-of-the-road-cont1/"
  },
  {
    id: "ca-275",
    officialSample: false,
    category: "Rules of the Road",
    prompt: "Traffic in the next lane speeds up and slows down repeatedly. What is the safest way to proceed?",
    choices: [
      "Stay in your lane as much as possible.",
      "Switch lanes whenever the other lane moves faster.",
      "Change lanes each time traffic ahead slows."
    ],
    correctIndex: 0,
    explanation: "Avoid weaving in and out of traffic. Last-minute changes in lane or direction can increase your risk of a collision.",
    source: "CA Driver’s Handbook (rev. 6/2025) · p. 15",
    sourceUrl: "https://www.dmv.ca.gov/portal/handbook/california-driver-handbook/navigating-the-roads/",
    reviewedOn: "2026-12-22",
    curriculumArea: "lanes-passing",
    studyTopic: "ca-275",
    handbookSourceUrl: "https://www.dmv.ca.gov/portal/handbook/california-driver-handbook/navigating-the-roads/"
  },
  {
    id: "ca-276",
    officialSample: false,
    category: "Safe Driving & Sharing the Road",
    prompt: "An officer asks permission to search your vehicle during a traffic stop. What should you do if you do not consent?",
    choices: [
      "Clearly refuse permission without obstructing the officer.",
      "Stay silent because you cannot refuse a search request.",
      "Prevent the search until the officer shows a written warrant."
    ],
    correctIndex: 0,
    explanation: "You may clearly state that you do not consent. An officer may have legal authority to search without your permission. Do not resist or obstruct the search.",
    source: "CA Driver’s Handbook (rev. 6/2025) · p. 30",
    sourceUrl: "https://www.dmv.ca.gov/portal/handbook/california-driver-handbook/navigating-the-roads-cont1/",
    reviewedOn: "2026-12-22",
    curriculumArea: "safe-driving",
    studyTopic: "ca-276",
    handbookSourceUrl: "https://www.dmv.ca.gov/portal/handbook/california-driver-handbook/navigating-the-roads-cont1/"
  },
  {
    id: "ca-277",
    officialSample: false,
    category: "Signs & Signals",
    prompt: "The light turns solid yellow as you approach an intersection. What should you do?",
    choices: [
      "Continue at the same speed until the light turns red.",
      "Stop if you can do so safely.",
      "Slow down and enter if no one is crossing."
    ],
    correctIndex: 1,
    explanation: "A steady yellow light warns that red is next. Stop if you can do so safely. If you cannot, cross cautiously.",
    source: "CA Driver’s Handbook (rev. 6/2025) · p. 33",
    curriculumArea: "signs-signals",
    studyTopic: "ca-277",
    sourceUrl: "https://www.dmv.ca.gov/portal/handbook/california-driver-handbook/laws-and-rules-of-the-road/",
    reviewedOn: "2026-12-22",
    handbookSourceUrl: "https://www.dmv.ca.gov/portal/handbook/california-driver-handbook/laws-and-rules-of-the-road/"
  },
  {
    id: "ca-278",
    officialSample: false,
    category: "Signs & Signals",
    prompt: "Your green left arrow changes to a steady yellow arrow. What does this mean?",
    choices: [
      "Your protected turn is ending.",
      "You may turn after a full stop.",
      "Oncoming traffic now has a green light."
    ],
    correctIndex: 0,
    explanation: "The protected turn is ending. If you are already in the intersection or cannot stop safely, finish your turn cautiously. Watch for the next signal.",
    source: "CA Driver’s Handbook (rev. 6/2025) · p. 33",
    curriculumArea: "signs-signals",
    studyTopic: "ca-278",
    sourceUrl: "https://www.dmv.ca.gov/portal/handbook/california-driver-handbook/laws-and-rules-of-the-road/",
    reviewedOn: "2026-12-22",
    handbookSourceUrl: "https://www.dmv.ca.gov/portal/handbook/california-driver-handbook/laws-and-rules-of-the-road/"
  },
  {
    id: "ca-279",
    officialSample: false,
    category: "Right-of-Way & Turns",
    prompt: "You stop at a four-way stop. A car on your right stops just after you. You are both going straight. Who should go first?",
    choices: [
      "The driver on your right.",
      "The driver on the wider street.",
      "You, since you stopped first."
    ],
    correctIndex: 2,
    explanation: "After stopping, the first vehicle to arrive goes first. Yield to the driver on your right if you arrive at the same time. Proceed only when safe.",
    source: "CA Driver’s Handbook (rev. 6/2025) · p. 39",
    curriculumArea: "right-of-way",
    studyTopic: "ca-279",
    sourceUrl: "https://www.dmv.ca.gov/portal/handbook/california-driver-handbook/laws-and-rules-of-the-road/",
    reviewedOn: "2026-12-22",
    handbookSourceUrl: "https://www.dmv.ca.gov/portal/handbook/california-driver-handbook/laws-and-rules-of-the-road/"
  },
  {
    id: "ca-280",
    officialSample: false,
    category: "Safe Driving & Sharing the Road",
    prompt: "You enter a mountain tunnel on a sunny afternoon. Which lights should you use?",
    choices: [
      "Parking lights.",
      "Headlights.",
      "Emergency flashers."
    ],
    correctIndex: 1,
    explanation: "Use headlights in tunnels and on mountain roads even in daylight. Parking lights alone are insufficient.",
    source: "CA Driver’s Handbook (rev. 6/2025) · p. 11",
    curriculumArea: "safe-driving",
    studyTopic: "ca-280",
    sourceUrl: "https://www.dmv.ca.gov/portal/handbook/california-driver-handbook/introduction-to-driving/",
    reviewedOn: "2026-12-22",
    handbookSourceUrl: "https://www.dmv.ca.gov/portal/handbook/california-driver-handbook/introduction-to-driving/"
  },
  {
    id: "ca-281",
    officialSample: false,
    category: "Right-of-Way & Turns",
    prompt: "You are parked at the curb and see no other traffic. When should you signal?",
    choices: [
      "Before you pull away from the curb.",
      "After you enter the traffic lane.",
      "Only when another vehicle approaches."
    ],
    correctIndex: 0,
    explanation: "Signal before pulling up to or away from the curb, even when you see no other vehicles.",
    source: "CA Driver’s Handbook (rev. 6/2025) · p. 11",
    curriculumArea: "right-of-way",
    studyTopic: "ca-281",
    sourceUrl: "https://www.dmv.ca.gov/portal/handbook/california-driver-handbook/introduction-to-driving/",
    reviewedOn: "2026-12-22",
    handbookSourceUrl: "https://www.dmv.ca.gov/portal/handbook/california-driver-handbook/introduction-to-driving/"
  },
  {
    id: "ca-282",
    officialSample: false,
    category: "Safe Driving & Sharing the Road",
    prompt: "A collision causes $1,500 in property damage. How long do you have to file an SR 1 with DMV?",
    choices: [
      "5 days.",
      "30 days.",
      "10 days."
    ],
    correctIndex: 2,
    explanation: "Each driver must report the collision to DMV within 10 days when damage exceeds $1,000 or anyone is injured or killed. A police report does not replace the SR 1.",
    source: "CA Driver’s Handbook (rev. 6/2025) · p. 78",
    curriculumArea: "insurance-collisions",
    studyTopic: "ca-282",
    sourceUrl: "https://www.dmv.ca.gov/portal/handbook/california-driver-handbook/financial-responsibility-insurance-requirements-and-collisions/",
    reviewedOn: "2026-12-22",
    handbookSourceUrl: "https://www.dmv.ca.gov/portal/handbook/california-driver-handbook/financial-responsibility-insurance-requirements-and-collisions/"
  },
  {
    id: "ca-283",
    officialSample: false,
    category: "Teen Permit & Alcohol/Drugs",
    prompt: "In your first year as a minor driver, you have two at-fault collisions and one traffic conviction. What penalty applies?",
    choices: [
      "A 30-day restriction and a year of probation.",
      "A six-month suspension and a year of probation.",
      "A one-year suspension and six months of probation."
    ],
    correctIndex: 1,
    explanation: "Three at-fault collisions, traffic violation convictions, or a combination of three result in a six-month suspension and one year of probation.",
    source: "CA Driver’s Handbook (rev. 6/2025) · p. 55",
    curriculumArea: "teen-rules",
    studyTopic: "ca-283",
    sourceUrl: "https://www.dmv.ca.gov/portal/handbook/california-driver-handbook/laws-and-rules-of-the-road-cont2/",
    reviewedOn: "2026-12-22",
    handbookSourceUrl: "https://www.dmv.ca.gov/portal/handbook/california-driver-handbook/laws-and-rules-of-the-road-cont2/",
    studyStrand: "teen-responsibilities"
  },
  {
    id: "ca-284",
    officialSample: false,
    category: "Teen Permit & Alcohol/Drugs",
    prompt: "You are 19 and taking a sealed bottle of wine to a family dinner. Who must be with you in the car?",
    choices: [
      "Someone at least 21 years old.",
      "Someone at least 18 years old.",
      "A licensed driver of any age."
    ],
    correctIndex: 0,
    explanation: "For this personal trip, a driver under 21 needs someone 21 or older in the vehicle even if the bottle is unopened. The employment exception does not apply.",
    source: "CA Driver’s Handbook (rev. 6/2025) · p. 75",
    curriculumArea: "alcohol-drugs",
    studyTopic: "ca-284",
    sourceUrl: "https://www.dmv.ca.gov/portal/handbook/california-driver-handbook/alcohol-and-drugs/",
    reviewedOn: "2026-12-22",
    handbookSourceUrl: "https://www.dmv.ca.gov/portal/handbook/california-driver-handbook/alcohol-and-drugs/"
  },
  {
    id: "ca-285",
    officialSample: false,
    category: "Teen Permit & Alcohol/Drugs",
    prompt: "You are under 21. A preliminary breath test shows a blood alcohol concentration of 0.05%. What test may an officer require next?",
    choices: [
      "A urine test only.",
      "A saliva test only.",
      "A breath or blood test."
    ],
    correctIndex: 2,
    explanation: "A preliminary reading of 0.05% or higher can lead to a further breath or blood test. The under-21 driving limit is already reached at 0.01%.",
    source: "CA Driver’s Handbook (rev. 6/2025) · p. 75",
    curriculumArea: "alcohol-drugs",
    studyTopic: "ca-285",
    sourceUrl: "https://www.dmv.ca.gov/portal/handbook/california-driver-handbook/alcohol-and-drugs/",
    reviewedOn: "2026-12-22",
    handbookSourceUrl: "https://www.dmv.ca.gov/portal/handbook/california-driver-handbook/alcohol-and-drugs/"
  },
  {
    id: "ca-286",
    officialSample: false,
    category: "Teen Permit & Alcohol/Drugs",
    prompt: "What is the minimum age for a regular California Class C instruction permit?",
    choices: [
      "15 years old.",
      "15½ years old.",
      "16 years old."
    ],
    correctIndex: 1,
    explanation: "The minimum permit age is 15½. A minor must be at least 16 for a provisional driver’s license.",
    source: "CA Driver’s Handbook (rev. 6/2025) · p. 3",
    curriculumArea: "teen-rules",
    studyTopic: "ca-286",
    sourceUrl: "https://www.dmv.ca.gov/portal/handbook/california-driver-handbook/getting-an-instruction-permit-and-drivers-license/",
    reviewedOn: "2026-12-22",
    handbookSourceUrl: "https://www.dmv.ca.gov/portal/handbook/california-driver-handbook/getting-an-instruction-permit-and-drivers-license/",
    studyStrand: "permit-practice"
  },
  {
    id: "ca-287",
    officialSample: false,
    category: "Teen Permit & Alcohol/Drugs",
    prompt: "Your parents share joint custody of you. Who must sign your application for an instruction permit?",
    choices: [
      "Both parents.",
      "Either parent.",
      "Your driving instructor."
    ],
    correctIndex: 0,
    explanation: "When parents or guardians share joint custody, both must sign the minor’s application.",
    source: "CA Driver’s Handbook (rev. 6/2025) · p. 3",
    curriculumArea: "teen-rules",
    studyTopic: "ca-287",
    sourceUrl: "https://www.dmv.ca.gov/portal/handbook/california-driver-handbook/getting-an-instruction-permit-and-drivers-license/",
    reviewedOn: "2026-12-22",
    handbookSourceUrl: "https://www.dmv.ca.gov/portal/handbook/california-driver-handbook/getting-an-instruction-permit-and-drivers-license/",
    studyStrand: "permit-practice"
  },
  {
    id: "ca-288",
    officialSample: false,
    category: "Teen Permit & Alcohol/Drugs",
    prompt: "You are 17 and have a provisional license. Which activity is prohibited?",
    choices: [
      "Driving yourself to a daytime job.",
      "Driving to school before noon.",
      "Driving passengers for pay."
    ],
    correctIndex: 2,
    explanation: "A provisional license does not authorize driving for pay. Commuting to a job is different from being paid to drive. Ordinary provisional restrictions still apply.",
    source: "CA Driver’s Handbook (rev. 6/2025) · p. 4",
    curriculumArea: "teen-rules",
    studyTopic: "ca-288",
    sourceUrl: "https://www.dmv.ca.gov/portal/handbook/california-driver-handbook/getting-an-instruction-permit-and-drivers-license/",
    reviewedOn: "2026-12-22",
    handbookSourceUrl: "https://www.dmv.ca.gov/portal/handbook/california-driver-handbook/getting-an-instruction-permit-and-drivers-license/",
    studyStrand: "provisional-limits"
  },
  {
    id: "ca-289",
    officialSample: false,
    category: "Safe Driving & Sharing the Road",
    prompt: "How much should you normally reduce your speed when the road is wet?",
    choices: [
      "1 to 2 mph.",
      "5 to 10 mph.",
      "15 to 20 mph."
    ],
    correctIndex: 1,
    explanation: "The handbook recommends slowing by 5 to 10 mph on a wet road. Slow further when needed for safety.",
    source: "CA Driver’s Handbook (rev. 6/2025) · p. 61",
    curriculumArea: "safe-driving",
    studyTopic: "ca-289",
    sourceUrl: "https://www.dmv.ca.gov/portal/handbook/california-driver-handbook/safe-driving/",
    reviewedOn: "2026-12-22",
    handbookSourceUrl: "https://www.dmv.ca.gov/portal/handbook/california-driver-handbook/safe-driving/"
  },
  {
    id: "ca-290",
    officialSample: false,
    category: "Safe Driving & Sharing the Road",
    prompt: "How much should you reduce your normal driving speed on packed snow?",
    choices: [
      "By one-half.",
      "By one-fourth.",
      "By one-third."
    ],
    correctIndex: 0,
    explanation: "Reduce your speed by half on packed snow. If you normally drive 40 mph, slow to 20 mph or less if conditions require it.",
    source: "CA Driver’s Handbook (rev. 6/2025) · p. 61",
    curriculumArea: "safe-driving",
    studyTopic: "ca-290",
    sourceUrl: "https://www.dmv.ca.gov/portal/handbook/california-driver-handbook/safe-driving/",
    reviewedOn: "2026-12-22",
    handbookSourceUrl: "https://www.dmv.ca.gov/portal/handbook/california-driver-handbook/safe-driving/"
  },
  {
    id: "ca-291",
    officialSample: false,
    category: "Safe Driving & Sharing the Road",
    prompt: "What is the highest speed the handbook recommends on ice?",
    choices: [
      "15 mph.",
      "10 mph.",
      "5 mph."
    ],
    correctIndex: 2,
    explanation: "If you must drive on ice, slow to 5 mph or less and leave extra space ahead.",
    source: "CA Driver’s Handbook (rev. 6/2025) · p. 61",
    curriculumArea: "safe-driving",
    studyTopic: "ca-291",
    sourceUrl: "https://www.dmv.ca.gov/portal/handbook/california-driver-handbook/safe-driving/",
    reviewedOn: "2026-12-22",
    handbookSourceUrl: "https://www.dmv.ca.gov/portal/handbook/california-driver-handbook/safe-driving/"
  },
  {
    id: "ca-292",
    officialSample: false,
    category: "Rules of the Road",
    prompt: "You are entering traffic from a stop on a city street. About how much space should you allow?",
    choices: [
      "About 50 feet.",
      "About 150 feet.",
      "About 300 feet."
    ],
    correctIndex: 1,
    explanation: "Allow about half a block (150 feet) on a city street and a full block (300 feet) on a highway. You need space to reach traffic speed.",
    source: "CA Driver’s Handbook (rev. 6/2025) · p. 24",
    curriculumArea: "lanes-passing",
    studyTopic: "ca-292",
    sourceUrl: "https://www.dmv.ca.gov/portal/handbook/california-driver-handbook/navigating-the-roads/",
    reviewedOn: "2026-12-22",
    handbookSourceUrl: "https://www.dmv.ca.gov/portal/handbook/california-driver-handbook/navigating-the-roads/"
  },
  {
    id: "ca-293",
    officialSample: false,
    category: "Rules of the Road",
    prompt: "Before passing on a two-lane road, what minimum distance should you allow to the next hill or curve?",
    choices: [
      "At least one-third of a mile.",
      "At least 300 feet.",
      "At least one-tenth of a mile."
    ],
    correctIndex: 0,
    explanation: "Allow at least one-third of a mile before a hill or curve. Do not pass if you cannot see approaching traffic or lack room to return to your lane.",
    source: "CA Driver’s Handbook (rev. 6/2025) · p. 24",
    curriculumArea: "lanes-passing",
    studyTopic: "ca-293",
    sourceUrl: "https://www.dmv.ca.gov/portal/handbook/california-driver-handbook/navigating-the-roads/",
    reviewedOn: "2026-12-22",
    handbookSourceUrl: "https://www.dmv.ca.gov/portal/handbook/california-driver-handbook/navigating-the-roads/"
  },
  {
    id: "ca-294",
    officialSample: false,
    category: "Signs & Signals",
    prompt: "At night, the pavement reflectors ahead shine red in your headlights. What does this mean?",
    choices: [
      "A lane ends ahead.",
      "You are going the wrong way.",
      "You are entering a work zone."
    ],
    correctIndex: 1,
    explanation: "Red road reflectors facing you warn that you are traveling against traffic. Get out of the path of oncoming vehicles as soon as you can safely do so.",
    source: "CA Driver’s Handbook (rev. 6/2025) · p. 38",
    curriculumArea: "signs-signals",
    studyTopic: "ca-294",
    sourceUrl: "https://www.dmv.ca.gov/portal/handbook/california-driver-handbook/laws-and-rules-of-the-road/",
    reviewedOn: "2026-12-22",
    handbookSourceUrl: "https://www.dmv.ca.gov/portal/handbook/california-driver-handbook/laws-and-rules-of-the-road/"
  },
  {
    id: "ca-295",
    officialSample: false,
    category: "Safe Driving & Sharing the Road",
    prompt: "A flagger at a road construction site signals you to stop. The lane ahead looks clear. What should you do?",
    choices: [
      "Continue at the work zone speed limit.",
      "Wait for a police officer to signal.",
      "Stop as the flagger directs."
    ],
    correctIndex: 2,
    explanation: "Follow the flagger’s instructions. Workers may know about hazards you cannot see.",
    source: "CA Driver’s Handbook (rev. 6/2025) · p. 49",
    curriculumArea: "sharing-road",
    studyTopic: "ca-295",
    sourceUrl: "https://www.dmv.ca.gov/portal/handbook/california-driver-handbook/laws-and-rules-of-the-road-cont1/",
    reviewedOn: "2026-12-22",
    handbookSourceUrl: "https://www.dmv.ca.gov/portal/handbook/california-driver-handbook/laws-and-rules-of-the-road-cont1/"
  },
  {
    id: "ca-296",
    officialSample: false,
    category: "Safe Driving & Sharing the Road",
    prompt: "A pedestrian is crossing your lane where there is no crosswalk. What should you do?",
    choices: [
      "Slow down or stop to let the person cross.",
      "Sound your horn and keep your speed.",
      "Change lanes and pass in front of the person."
    ],
    correctIndex: 0,
    explanation: "Use caution and slow down or stop so the pedestrian can finish crossing safely, even where there is no crosswalk.",
    source: "CA Driver’s Handbook (rev. 6/2025) · p. 41",
    curriculumArea: "sharing-road",
    studyTopic: "ca-296",
    sourceUrl: "https://www.dmv.ca.gov/portal/handbook/california-driver-handbook/laws-and-rules-of-the-road/",
    reviewedOn: "2026-12-22",
    handbookSourceUrl: "https://www.dmv.ca.gov/portal/handbook/california-driver-handbook/laws-and-rules-of-the-road/"
  },
  {
    id: "ca-297",
    officialSample: false,
    category: "Safe Driving & Sharing the Road",
    prompt: "You approach a crosswalk with warning lights that are off. What should you do?",
    choices: [
      "Watch for pedestrians only if the lights flash.",
      "Check for pedestrians and be ready to stop.",
      "Stop and wait for the lights to flash."
    ],
    correctIndex: 1,
    explanation: "Look for pedestrians whether or not the lights are flashing. Be ready to stop and yield.",
    source: "CA Driver’s Handbook (rev. 6/2025) · p. 41",
    curriculumArea: "sharing-road",
    studyTopic: "ca-297",
    sourceUrl: "https://www.dmv.ca.gov/portal/handbook/california-driver-handbook/laws-and-rules-of-the-road/",
    reviewedOn: "2026-12-22",
    handbookSourceUrl: "https://www.dmv.ca.gov/portal/handbook/california-driver-handbook/laws-and-rules-of-the-road/"
  },
  {
    id: "ca-298",
    officialSample: false,
    category: "Teen Permit & Alcohol/Drugs",
    prompt: "Who may eat a cannabis product while traveling in an ordinary private passenger car?",
    choices: [
      "An adult passenger in the back seat.",
      "Any passenger who is at least 21.",
      "Neither the driver nor the passengers."
    ],
    correctIndex: 2,
    explanation: "Drivers and passengers in an ordinary car may not smoke or eat cannabis while traveling. Legal purchase does not permit use in the car.",
    source: "CA Driver’s Handbook (rev. 6/2025) · p. 72",
    curriculumArea: "alcohol-drugs",
    studyTopic: "ca-298",
    sourceUrl: "https://www.dmv.ca.gov/portal/handbook/california-driver-handbook/alcohol-and-drugs/",
    reviewedOn: "2026-12-22",
    handbookSourceUrl: "https://www.dmv.ca.gov/portal/handbook/california-driver-handbook/alcohol-and-drugs/"
  },
  {
    id: "ca-299",
    officialSample: false,
    category: "Safe Driving & Sharing the Road",
    prompt: "How does following another vehicle too closely affect your driving?",
    choices: [
      "It limits your view of the road ahead.",
      "It shortens the distance you need to stop.",
      "It gives you more time to react to a stop."
    ],
    correctIndex: 0,
    explanation: "The vehicle ahead blocks your view and leaves you less time to react if the driver brakes suddenly.",
    source: "CA Driver’s Handbook (rev. 6/2025) · p. 57",
    curriculumArea: "safe-driving",
    studyTopic: "ca-299",
    sourceUrl: "https://www.dmv.ca.gov/portal/handbook/california-driver-handbook/safe-driving/",
    reviewedOn: "2026-12-22",
    handbookSourceUrl: "https://www.dmv.ca.gov/portal/handbook/california-driver-handbook/safe-driving/"
  },
  {
    id: "ca-300",
    officialSample: false,
    category: "Safe Driving & Sharing the Road",
    prompt: "On a clear day with good visibility, when must you turn on your headlights at the latest?",
    choices: [
      "30 minutes before sunset.",
      "30 minutes after sunset.",
      "One hour after sunset."
    ],
    correctIndex: 1,
    explanation: "Headlights are required from 30 minutes after sunset until 30 minutes before sunrise. Turn them on sooner if darkness or weather makes it hard to see.",
    source: "CA Driver’s Handbook (rev. 6/2025) · p. 11",
    curriculumArea: "safe-driving",
    studyTopic: "ca-300",
    sourceUrl: "https://www.dmv.ca.gov/portal/handbook/california-driver-handbook/introduction-to-driving/",
    reviewedOn: "2026-12-22",
    handbookSourceUrl: "https://www.dmv.ca.gov/portal/handbook/california-driver-handbook/introduction-to-driving/"
  },
  {
    id: "ca-301",
    officialSample: false,
    category: "Teen Permit & Alcohol/Drugs",
    prompt: "You are 16 and have had your license for three months. Without a supervisor or an exception, which friend may you drive to lunch?",
    choices: [
      "A 17-year-old.",
      "A 19-year-old.",
      "A 20-year-old."
    ],
    correctIndex: 2,
    explanation: "In the first year, an unsupervised minor generally cannot carry passengers younger than 20. A 20-year-old friend is outside that restriction.",
    source: "CA Driver’s Handbook (rev. 6/2025) · p. 4",
    curriculumArea: "teen-rules",
    studyTopic: "ca-301",
    sourceUrl: "https://www.dmv.ca.gov/portal/handbook/california-driver-handbook/getting-an-instruction-permit-and-drivers-license/",
    reviewedOn: "2026-12-22",
    handbookSourceUrl: "https://www.dmv.ca.gov/portal/handbook/california-driver-handbook/getting-an-instruction-permit-and-drivers-license/",
    studyStrand: "provisional-limits"
  },
  {
    id: "ca-302",
    officialSample: false,
    category: "Safe Driving & Sharing the Road",
    prompt: "At 55 mph, about how much stopping distance can a large truck need compared with a passenger car?",
    choices: [
      "400 feet for the truck and 300 for the car.",
      "300 feet for the truck and 400 for the car.",
      "300 feet for both the truck and the car."
    ],
    correctIndex: 0,
    explanation: "At 55 mph, an average passenger vehicle can stop within 300 feet. A large truck may need up to 400 feet. Leave room when moving back into its lane.",
    source: "CA Driver’s Handbook (rev. 6/2025) · p. 42",
    curriculumArea: "sharing-road",
    studyTopic: "ca-302",
    sourceUrl: "https://www.dmv.ca.gov/portal/handbook/california-driver-handbook/laws-and-rules-of-the-road-cont1/",
    reviewedOn: "2026-12-22",
    handbookSourceUrl: "https://www.dmv.ca.gov/portal/handbook/california-driver-handbook/laws-and-rules-of-the-road-cont1/"
  },
  {
    id: "ca-303",
    officialSample: false,
    category: "Safe Driving & Sharing the Road",
    prompt: "You are already in the correct freeway lane. How long before your exit should you signal?",
    choices: [
      "Two seconds.",
      "Five seconds.",
      "Ten seconds."
    ],
    correctIndex: 1,
    explanation: "Signal five seconds before you exit, about 400 feet at typical freeway speeds. Stay within your lane markings.",
    source: "CA Driver’s Handbook (rev. 6/2025) · p. 23",
    curriculumArea: "lanes-passing",
    studyTopic: "ca-303",
    sourceUrl: "https://www.dmv.ca.gov/portal/handbook/california-driver-handbook/navigating-the-roads/",
    reviewedOn: "2026-12-22",
    handbookSourceUrl: "https://www.dmv.ca.gov/portal/handbook/california-driver-handbook/navigating-the-roads/"
  },
  {
    id: "ca-304",
    officialSample: false,
    category: "Safe Driving & Sharing the Road",
    prompt: "It is raining hard enough to require windshield wipers during the day. Which lights must you use?",
    choices: [
      "Parking lights.",
      "High beams.",
      "Low beams."
    ],
    correctIndex: 2,
    explanation: "Use low-beam headlights whenever rain, fog or snow requires your windshield wipers. This applies in daylight too.",
    source: "CA Driver’s Handbook (rev. 6/2025) · p. 11",
    curriculumArea: "safe-driving",
    studyTopic: "ca-304",
    sourceUrl: "https://www.dmv.ca.gov/portal/handbook/california-driver-handbook/introduction-to-driving/",
    reviewedOn: "2026-12-22",
    handbookSourceUrl: "https://www.dmv.ca.gov/portal/handbook/california-driver-handbook/introduction-to-driving/"
  },
  {
    id: "ca-305",
    officialSample: false,
    category: "Teen Permit & Alcohol/Drugs",
    prompt: "How old must you be to get a regular provisional Class C driver’s license in California?",
    choices: [
      "16 years old.",
      "15½ years old.",
      "16½ years old."
    ],
    correctIndex: 0,
    explanation: "The minimum age for the license is 16. You must also meet the training, permit and test requirements.",
    source: "CA Driver’s Handbook (rev. 6/2025) · p. 3",
    curriculumArea: "teen-rules",
    studyTopic: "ca-305",
    sourceUrl: "https://www.dmv.ca.gov/portal/handbook/california-driver-handbook/getting-an-instruction-permit-and-drivers-license/",
    reviewedOn: "2026-12-22",
    handbookSourceUrl: "https://www.dmv.ca.gov/portal/handbook/california-driver-handbook/getting-an-instruction-permit-and-drivers-license/",
    studyStrand: "permit-practice"
  },
  {
    id: "ca-306",
    officialSample: false,
    category: "Rules of the Road",
    prompt: "You plan to turn left into a driveway. What is the maximum distance you may drive in the center left-turn lane?",
    choices: [
      "100 feet.",
      "200 feet.",
      "300 feet."
    ],
    correctIndex: 1,
    explanation: "Use the center lane for no more than 200 feet to prepare for a left turn or legal U-turn. Do not use it to pass.",
    source: "CA Driver’s Handbook (rev. 6/2025) · p. 16",
    curriculumArea: "lanes-passing",
    studyTopic: "ca-306",
    sourceUrl: "https://www.dmv.ca.gov/portal/handbook/california-driver-handbook/navigating-the-roads/",
    reviewedOn: "2026-12-22",
    handbookSourceUrl: "https://www.dmv.ca.gov/portal/handbook/california-driver-handbook/navigating-the-roads/"
  },
  {
    id: "ca-307",
    officialSample: false,
    category: "Parking & Speed Limits",
    prompt: "You are parking before a crosswalk with a curb extension. Unless posted otherwise, what is the minimum clearance?",
    choices: [
      "5 feet.",
      "10 feet.",
      "15 feet."
    ],
    correctIndex: 2,
    explanation: "Leave at least 15 feet before a crosswalk with a curb extension. Without a curb extension the usual clearance is 20 feet.",
    source: "CA Driver’s Handbook (rev. 6/2025) · p. 28",
    curriculumArea: "speed-parking",
    studyTopic: "ca-307",
    sourceUrl: "https://www.dmv.ca.gov/portal/handbook/california-driver-handbook/navigating-the-roads-cont1/",
    reviewedOn: "2026-12-22",
    handbookSourceUrl: "https://www.dmv.ca.gov/portal/handbook/california-driver-handbook/navigating-the-roads-cont1/"
  },
  {
    id: "ca-308",
    officialSample: false,
    category: "Parking & Speed Limits",
    prompt: "Under ideal conditions, what is the usual maximum speed for a car on most California highways unless posted otherwise?",
    choices: [
      "55 mph.",
      "65 mph.",
      "70 mph."
    ],
    correctIndex: 1,
    explanation: "The usual maximum is 65 mph. A two-lane undivided highway normally has a 55 mph limit. Vehicles towing trailers are also limited to 55 mph.",
    source: "CA Driver’s Handbook (rev. 6/2025) · p. 67",
    curriculumArea: "speed-parking",
    studyTopic: "ca-308",
    sourceUrl: "https://www.dmv.ca.gov/portal/handbook/california-driver-handbook/safe-driving-cont2/",
    reviewedOn: "2026-12-22",
    handbookSourceUrl: "https://www.dmv.ca.gov/portal/handbook/california-driver-handbook/safe-driving-cont2/"
  },
  {
    id: "ca-309",
    officialSample: false,
    category: "Rules of the Road",
    prompt: "You are towing a trailer on a freeway with four lanes in your direction. No lane is marked for slow traffic. Which lanes may you use?",
    choices: [
      "Either of the two middle lanes.",
      "Only the lane farthest to the right.",
      "Either of the two right lanes."
    ],
    correctIndex: 2,
    explanation: "When there are at least four lanes in your direction and none is designated for slower traffic, use only the two farthest right. This also applies to trucks with three or more axles.",
    source: "CA Driver’s Handbook (rev. 6/2025) · p. 50",
    curriculumArea: "lanes-passing",
    studyTopic: "ca-309",
    sourceUrl: "https://www.dmv.ca.gov/portal/handbook/california-driver-handbook/laws-and-rules-of-the-road-cont1/",
    reviewedOn: "2026-12-22",
    handbookSourceUrl: "https://www.dmv.ca.gov/portal/handbook/california-driver-handbook/laws-and-rules-of-the-road-cont1/"
  },
  {
    id: "ca-310",
    officialSample: false,
    category: "Safe Driving & Sharing the Road",
    prompt: "A bicyclist is riding on a two-way street and plans to turn left. Which direction should the bicyclist ride before turning?",
    choices: [
      "With traffic on the street.",
      "Against traffic near the left curb.",
      "Either way if the street is clear."
    ],
    correctIndex: 0,
    explanation: "Ride with traffic. Check over your shoulder and signal before moving over to make a left turn.",
    source: "CA Driver’s Handbook (rev. 6/2025) · p. 47",
    curriculumArea: "sharing-road",
    studyTopic: "ca-310",
    sourceUrl: "https://www.dmv.ca.gov/portal/handbook/california-driver-handbook/laws-and-rules-of-the-road-cont1/",
    reviewedOn: "2026-12-22",
    handbookSourceUrl: "https://www.dmv.ca.gov/portal/handbook/california-driver-handbook/laws-and-rules-of-the-road-cont1/"
  },
  {
    id: "ca-311",
    officialSample: false,
    category: "Safe Driving & Sharing the Road",
    prompt: "When may a bicyclist ride on a city sidewalk?",
    choices: [
      "Whenever the street has no bicycle lane.",
      "When the city allows sidewalk riding.",
      "Whenever the speed limit exceeds 25 mph."
    ],
    correctIndex: 1,
    explanation: "Check local rules. A city can allow bicyclists to use the sidewalk. A missing bike lane alone does not give permission.",
    source: "CA Driver’s Handbook (rev. 6/2025) · p. 47",
    curriculumArea: "sharing-road",
    studyTopic: "ca-311",
    sourceUrl: "https://www.dmv.ca.gov/portal/handbook/california-driver-handbook/laws-and-rules-of-the-road-cont1/",
    reviewedOn: "2026-12-22",
    handbookSourceUrl: "https://www.dmv.ca.gov/portal/handbook/california-driver-handbook/laws-and-rules-of-the-road-cont1/"
  },
  {
    id: "ca-312",
    officialSample: false,
    category: "Safe Driving & Sharing the Road",
    prompt: "You pass a stopped school bus from behind while its red lights are flashing. What is the maximum fine?",
    choices: [
      "$250.",
      "$500.",
      "$1,000."
    ],
    correctIndex: 2,
    explanation: "Failing to stop can result in a fine of up to $1,000 and suspension of your driving privilege for one year.",
    source: "CA Driver’s Handbook (rev. 6/2025) · p. 51",
    curriculumArea: "sharing-road",
    studyTopic: "ca-312",
    sourceUrl: "https://www.dmv.ca.gov/portal/handbook/california-driver-handbook/laws-and-rules-of-the-road-cont1/",
    reviewedOn: "2026-12-22",
    handbookSourceUrl: "https://www.dmv.ca.gov/portal/handbook/california-driver-handbook/laws-and-rules-of-the-road-cont1/"
  },
  {
    id: "ca-313",
    officialSample: false,
    category: "Safe Driving & Sharing the Road",
    prompt: "What is the maximum fine for abandoning an animal on a highway?",
    choices: [
      "$1,000.",
      "$500.",
      "$250."
    ],
    correctIndex: 0,
    explanation: "Abandoning an animal on a highway can bring a fine of up to $1,000, up to six months in jail, or both.",
    source: "CA Driver’s Handbook (rev. 6/2025) · p. 52",
    curriculumArea: "sharing-road",
    studyTopic: "ca-313",
    sourceUrl: "https://www.dmv.ca.gov/portal/handbook/california-driver-handbook/laws-and-rules-of-the-road-cont2/",
    reviewedOn: "2026-12-22",
    handbookSourceUrl: "https://www.dmv.ca.gov/portal/handbook/california-driver-handbook/laws-and-rules-of-the-road-cont2/"
  },
  {
    id: "ca-314",
    officialSample: false,
    category: "Teen Permit & Alcohol/Drugs",
    prompt: "Which single event can lead to DMV action against your provisional license in the first year?",
    choices: [
      "Another driver hits your legally parked car.",
      "You are found at fault in a collision.",
      "You are a passenger in a friend’s collision."
    ],
    correctIndex: 1,
    explanation: "One at-fault collision or one traffic violation conviction can trigger DMV action. Being involved in a collision does not by itself mean you were at fault.",
    source: "CA Driver’s Handbook (rev. 6/2025) · p. 55",
    curriculumArea: "teen-rules",
    studyTopic: "ca-314",
    sourceUrl: "https://www.dmv.ca.gov/portal/handbook/california-driver-handbook/laws-and-rules-of-the-road-cont2/",
    reviewedOn: "2026-12-22",
    handbookSourceUrl: "https://www.dmv.ca.gov/portal/handbook/california-driver-handbook/laws-and-rules-of-the-road-cont2/",
    studyStrand: "teen-responsibilities"
  },
  {
    id: "ca-315",
    officialSample: false,
    category: "Safe Driving & Sharing the Road",
    prompt: "No one was hurt in a collision. You must file an SR 1 with DMV if the property damage exceeds what amount?",
    choices: [
      "$500.",
      "$750.",
      "$1,000."
    ],
    correctIndex: 2,
    explanation: "The property damage threshold is more than $1,000. Any injury or death also requires a report, regardless of the amount of damage.",
    source: "CA Driver’s Handbook (rev. 6/2025) · p. 78",
    curriculumArea: "insurance-collisions",
    studyTopic: "ca-315",
    sourceUrl: "https://www.dmv.ca.gov/portal/handbook/california-driver-handbook/financial-responsibility-insurance-requirements-and-collisions/",
    reviewedOn: "2026-12-22",
    handbookSourceUrl: "https://www.dmv.ca.gov/portal/handbook/california-driver-handbook/financial-responsibility-insurance-requirements-and-collisions/"
  },
  {
    id: "ca-316",
    officialSample: false,
    category: "Safe Driving & Sharing the Road",
    prompt: "At night, how far away must a bicycle’s rear red light or red reflector be visible?",
    choices: [
      "500 feet.",
      "300 feet.",
      "200 feet."
    ],
    correctIndex: 0,
    explanation: "The rear red light or reflector must be visible from 500 feet. The white front lamp must be visible from 300 feet.",
    source: "CA Driver’s Handbook (rev. 6/2025) · p. 47",
    curriculumArea: "sharing-road",
    studyTopic: "ca-316",
    sourceUrl: "https://www.dmv.ca.gov/portal/handbook/california-driver-handbook/laws-and-rules-of-the-road-cont1/",
    reviewedOn: "2026-12-22",
    handbookSourceUrl: "https://www.dmv.ca.gov/portal/handbook/california-driver-handbook/laws-and-rules-of-the-road-cont1/"
  },
  {
    id: "ca-317",
    officialSample: false,
    category: "Safe Driving & Sharing the Road",
    prompt: "How far away must a bicycle’s pedal, shoe or ankle reflectors be visible at night?",
    choices: [
      "100 feet.",
      "200 feet.",
      "300 feet."
    ],
    correctIndex: 1,
    explanation: "White or yellow reflectors on the pedals, shoes or ankles must be visible from 200 feet.",
    source: "CA Driver’s Handbook (rev. 6/2025) · p. 47",
    curriculumArea: "sharing-road",
    studyTopic: "ca-317",
    sourceUrl: "https://www.dmv.ca.gov/portal/handbook/california-driver-handbook/laws-and-rules-of-the-road-cont1/",
    reviewedOn: "2026-12-22",
    handbookSourceUrl: "https://www.dmv.ca.gov/portal/handbook/california-driver-handbook/laws-and-rules-of-the-road-cont1/"
  }
];

// Preserve missed-rule review when a redundant question ID is retired.
window.DMV_QUESTION_REPLACEMENTS = {
  "ca-010": "ca-023",
  "ca-012": "ca-086",
  "ca-019": "ca-006",
  "ca-026": "ca-115",
  "ca-029": "ca-005",
  "ca-035": "ca-103",
  "ca-071": "ca-070",
  "ca-083": "ca-016",
  "ca-092": "ca-039",
  "ca-096": "ca-106",
  "ca-114": "ca-115",
  "ca-116": "ca-042",
  "ca-118": "ca-007",
  "ca-149": "ca-148",
  "ca-162": "ca-161",
  "ca-164": "ca-163",
  "ca-169": "ca-102",
  "ca-172": "ca-103",
  "ca-177": "ca-109",
  "ca-189": "ca-072",
  "ca-193": "ca-227",
  "ca-195": "ca-099",
  "ca-202": "ca-134",
  "ca-206": "ca-138",
  "ca-209": "ca-135",
  "ca-214": "ca-213",
  "ca-220": "ca-219",
  "ca-224": "ca-128",
  "ca-226": "ca-001",
  "ca-228": "ca-229",
  "ca-231": "ca-104",
  "ca-232": "ca-072",
  "ca-234": "ca-147",
  "ca-251": "ca-248",
  "ca-266": "ca-098",
  "ca-274": "ca-115"
};
