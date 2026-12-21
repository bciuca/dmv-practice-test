/* ==========================================================================
   California DMV Class C Knowledge Test — Question Bank
   Copyright (c) 2026 bciuca
   SPDX-License-Identifier: CC-BY-NC-SA-4.0 OR LicenseRef-Commercial
   Dual-licensed: Non-commercial use under CC BY-NC-SA 4.0 (see LICENSE).
   Commercial/business use (including driving schools) requires a separate paid license.
   Grounded in:
   - Official California DMV Sample Class C Written Tests (Tests 1-5, dmv.ca.gov)
   - California Driver's Handbook, DL 600 (rev 6.2025)
   Note: Non-commercial educational study use; see NOTICE and THIRD_PARTY_LICENSES.md.
   Format: Strictly 3 choices (A, B, C) per question, matching the real CA DMV exam.
   ========================================================================== */

window.DMV_QUESTIONS = [
  // =========================================================================
  // PART 1: OFFICIAL CA DMV SAMPLE TEST QUESTIONS (Tests 1-5, dmv.ca.gov)
  // =========================================================================
  {
    id: "ca-001",
    officialSample: true,
    category: "Rules of the Road",
    prompt: "You may drive off of the paved roadway to pass another vehicle:",
    choices: [
      "If the shoulder is wide enough to accommodate your vehicle.",
      "If the vehicle ahead of you is turning left.",
      "Under no circumstances."
    ],
    correctIndex: 2,
    explanation: "It is never legal to drive off the paved or main-traveled portion of the roadway (such as onto the shoulder) to pass another vehicle.",
    source: "Official CA DMV Sample Test 1 · Handbook Section 6"
  },
  {
    id: "ca-002",
    officialSample: true,
    category: "Parking & Speed Limits",
    prompt: "You are approaching a railroad crossing with no warning devices and are unable to see 400 feet down the tracks in one direction. The speed limit is:",
    choices: [
      "15 mph.",
      "20 mph.",
      "25 mph."
    ],
    correctIndex: 0,
    explanation: "The speed limit is 15 mph within 100 feet of an uncontrolled railroad crossing where you cannot see the tracks for 400 feet in both directions.",
    source: "Official CA DMV Sample Test 1 · Handbook Section 7"
  },
  {
    id: "ca-003",
    officialSample: true,
    category: "Parking & Speed Limits",
    prompt: "When parking your vehicle parallel to the curb on a level street:",
    choices: [
      "Your front wheels must be turned toward the street.",
      "Your wheels must be within 18 inches of the curb.",
      "One of your rear wheels must touch the curb."
    ],
    correctIndex: 1,
    explanation: "When parallel parking, stop next to the vehicle ahead, back into the space, and finish with your tires parallel to and within 18 inches of the curb.",
    source: "Official CA DMV Sample Test 1 · Handbook Section 6"
  },
  {
    id: "ca-004",
    officialSample: true,
    category: "Safe Driving & Sharing the Road",
    prompt: "When you are merging onto the freeway, you should be driving:",
    choices: [
      "At or near the same speed as the traffic on the freeway.",
      "5 to 10 mph slower than the traffic on the freeway.",
      "The posted speed limit for traffic on the freeway."
    ],
    correctIndex: 0,
    explanation: "Use the acceleration lane to reach a speed at or near the flow of freeway traffic so you can merge smoothly and safely.",
    source: "Official CA DMV Sample Test 1 · Handbook Section 6"
  },
  {
    id: "ca-005",
    officialSample: true,
    category: "Safe Driving & Sharing the Road",
    prompt: "To give yourself time to react and avoid last-minute moves, you should scan the road ahead of your vehicle by at least:",
    choices: [
      "2 seconds.",
      "5 seconds.",
      "10 seconds."
    ],
    correctIndex: 2,
    explanation: "The California Driver's Handbook instructs drivers to keep their eyes moving and scan the road at least 10 seconds ahead to spot hazards early and avoid last-minute moves.",
    source: "CA Driver's Handbook · Section 8 (Scan Your Surroundings)"
  },
  {
    id: "ca-006",
    officialSample: true,
    category: "Right-of-Way & Turns",
    prompt: "You are about to make a left turn. You must signal continuously during the last ____ feet before the turn.",
    choices: [
      "50",
      "75",
      "100"
    ],
    correctIndex: 2,
    explanation: "California law requires signaling continuously for at least 100 feet before turning left or right.",
    source: "Official CA DMV Sample Test 1 · Handbook Section 6"
  },
  {
    id: "ca-007",
    officialSample: true,
    category: "Safe Driving & Sharing the Road",
    prompt: "Which of the following statements about blind spots is true?",
    choices: [
      "They are eliminated if you have one outside mirror on each side of the vehicle.",
      "Large trucks have bigger blind spots than most passenger vehicles.",
      "Blind spots can be checked by looking in your rearview mirrors."
    ],
    correctIndex: 1,
    explanation: "Large trucks have huge blind spots (No-Zones) in front, behind, and along both sides. Mirrors alone cannot eliminate blind spots — always look over your shoulder.",
    source: "Official CA DMV Sample Test 2 · Handbook Section 7"
  },
  {
    id: "ca-008",
    officialSample: true,
    category: "Rules of the Road",
    prompt: "You have been involved in a minor traffic collision with a parked vehicle and you cannot find the owner. You must:",
    choices: [
      "Leave a note on the vehicle.",
      "Report the collision without delay to the city police or, in unincorporated areas, to the CHP.",
      "Leave a note on the vehicle AND report the collision without delay to the police or CHP."
    ],
    correctIndex: 2,
    explanation: "If you hit a parked vehicle or other property and cannot locate the owner, leave a note with your name, address, and explanation, AND report the collision promptly to city police or CHP.",
    source: "Official CA DMV Sample Test 1 · Handbook Section 10"
  },
  {
    id: "ca-009",
    officialSample: true,
    category: "Rules of the Road",
    prompt: "Unless otherwise posted, the speed limit in a residential area is:",
    choices: [
      "20 mph.",
      "25 mph.",
      "30 mph."
    ],
    correctIndex: 1,
    explanation: "The prima facie speed limit in California business and residential districts is 25 mph unless otherwise posted.",
    source: "Official CA DMV Sample Test 1 · Handbook Section 7"
  },
  {
    id: "ca-010",
    officialSample: true,
    category: "Rules of the Road",
    prompt: "You may legally block an intersection:",
    choices: [
      "When you entered the intersection on the green light.",
      "During rush hour traffic.",
      "Under no circumstances."
    ],
    correctIndex: 2,
    explanation: "Even if the signal is green, never enter an intersection unless you can get completely across without blocking cross traffic or crosswalks.",
    source: "Official CA DMV Sample Test 3 · Handbook Section 7"
  },
  {
    id: "ca-011",
    officialSample: true,
    category: "Parking & Speed Limits",
    prompt: "When parking uphill on a two-way street with no curb, your front wheels should be:",
    choices: [
      "Turned to the left (toward the street).",
      "Turned to the right (away from the street).",
      "Parallel with the pavement."
    ],
    correctIndex: 1,
    explanation: "When parking uphill or downhill with NO curb, always turn your front wheels to the right (toward the side of the road) so the car rolls away from traffic if brakes fail.",
    source: "Official CA DMV Sample Test 1 · Handbook Section 6"
  },
  {
    id: "ca-012",
    officialSample: true,
    category: "Rules of the Road",
    prompt: "With a Class C driver's license, a person may drive:",
    choices: [
      "A 3-axle vehicle if the Gross Vehicle Weight is less than 6,000 pounds.",
      "Any 3-axle vehicle regardless of the weight.",
      "A vehicle pulling two trailers."
    ],
    correctIndex: 0,
    explanation: "A regular Class C license lets you drive a 2-axle vehicle with GVWR of 26,000 lbs or less, or a 3-axle vehicle weighing 6,000 lbs or less gross.",
    source: "Official CA DMV Sample Test 1 · Handbook Section 1"
  },
  {
    id: "ca-013",
    officialSample: true,
    category: "Right-of-Way & Turns",
    prompt: "To turn left from a multilane one-way street onto a one-way street, you should start your turn from:",
    choices: [
      "Any lane (as long as it is safe).",
      "The lane closest to the left curb.",
      "The lane in the center of the road."
    ],
    correctIndex: 1,
    explanation: "When turning left from a one-way street, always begin from the far left lane (closest to the left curb) and you may end in any legally open lane.",
    source: "Official CA DMV Sample Test 1 · Handbook Section 6"
  },
  {
    id: "ca-014",
    officialSample: true,
    category: "Safe Driving & Sharing the Road",
    prompt: "If you are involved in a traffic collision, you are required to complete and submit a written report (SR 1) to the DMV:",
    choices: [
      "Only if you or the other driver is injured.",
      "If there is property damage in excess of $1,000 or if there are any injuries or deaths.",
      "Only if you are at fault."
    ],
    correctIndex: 1,
    explanation: "Every driver involved must file an SR 1 with the DMV within 10 days if property damage exceeds $1,000 or anyone is injured (even slightly) or killed, regardless of fault.",
    source: "Official CA DMV Sample Test 2 · Handbook Section 10"
  },
  {
    id: "ca-015",
    officialSample: true,
    category: "Safe Driving & Sharing the Road",
    prompt: "Roadways are the most slippery:",
    choices: [
      "During a heavy downpour.",
      "After it has been raining for awhile.",
      "The first rain after a dry spell."
    ],
    correctIndex: 2,
    explanation: "Oil, grease, and dust accumulate on dry roads and float to the surface during the first several minutes of rainfall, making roads extremely slick.",
    source: "Official CA DMV Sample Test 2 · Handbook Section 8"
  },
  {
    id: "ca-016",
    officialSample: true,
    category: "Rules of the Road",
    prompt: "You may not park your vehicle:",
    choices: [
      "On the side of the freeway in an emergency.",
      "Next to a red painted curb.",
      "Within 100 feet of an elementary school."
    ],
    correctIndex: 1,
    explanation: "A red painted curb means no stopping, standing, or parking at any time (except a bus in a posted bus zone).",
    source: "Official CA DMV Sample Test 1 · Handbook Section 6"
  },
  {
    id: "ca-017",
    officialSample: true,
    bankRef: "CV-26-017",
    category: "Rules of the Road",
    prompt: "You must notify the DMV within 5 days if you:",
    choices: [
      "Sell or transfer your vehicle.",
      "Fail a smog test for your vehicle.",
      "Get a new prescription for lenses or contacts."
    ],
    correctIndex: 0,
    explanation: "When you sell or transfer a vehicle, you must submit a Notice of Transfer and Release of Liability (NRL) to the DMV within 5 days.",
    source: "Official CA DMV Sample Test 1 · Handbook Section 11"
  },
  {
    id: "ca-018",
    officialSample: true,
    category: "Signs & Signals",
    prompt: "Two sets of solid, double, yellow lines that are two or more feet apart:",
    choices: [
      "May be crossed to enter or exit a private driveway.",
      "Represent a barrier and may not be crossed except at designated openings.",
      "Should be treated as a separate traffic lane."
    ],
    correctIndex: 1,
    explanation: "Two sets of solid double yellow lines spaced 2 or more feet apart represent a barrier. Do not drive on or over them, make a left turn, or make a U-turn across them except at designated openings.",
    source: "Official CA DMV Sample Test 3 · Handbook Section 6"
  },
  {
    id: "ca-019",
    officialSample: true,
    category: "Right-of-Way & Turns",
    prompt: "You want to make a right turn at an upcoming intersection. You should slow down and:",
    choices: [
      "Move toward the left side of your lane.",
      "Avoid driving in the bicycle lane.",
      "Signal for 100 feet before turning."
    ],
    correctIndex: 2,
    explanation: "Signal at least 100 feet before turning right, check for bicyclists, and merge into the bicycle lane within 200 feet of the corner when safe (do not turn across a bike lane from outside it).",
    source: "Official CA DMV Sample Test 1 · Handbook Section 6"
  },
  {
    id: "ca-020",
    officialSample: true,
    category: "Parking & Speed Limits",
    prompt: "You are driving on a freeway posted for 65 mph. The traffic is traveling at 70 mph. You may legally drive:",
    choices: [
      "70 mph or faster to keep up with the speed of traffic.",
      "Between 65 mph and 70 mph.",
      "No faster than 65 mph."
    ],
    correctIndex: 2,
    explanation: "The posted speed limit is the maximum legal speed under ideal conditions. You may never legally exceed the posted speed limit, even if surrounding traffic is speeding.",
    source: "Official CA DMV Sample Test 3 · Handbook Section 7"
  },
  {
    id: "ca-021",
    officialSample: true,
    category: "Parking & Speed Limits",
    prompt: "It is illegal to park your vehicle:",
    choices: [
      "In an unmarked crosswalk.",
      "Next to a green painted curb within the posted time limit.",
      "Parallel and within 18 inches of the curb on a level residential street."
    ],
    correctIndex: 0,
    explanation: "Never park on a marked or unmarked crosswalk (and under AB 413, you cannot park within 20 feet of a crosswalk, or 15 feet where a curb extension is present).",
    source: "CA Driver's Handbook · Section 6 (Illegal Parking)"
  },
  {
    id: "ca-022",
    officialSample: true,
    category: "Safe Driving & Sharing the Road",
    prompt: "The safest precaution that you can take regarding the use of cellular phones and driving is:",
    choices: [
      "Use hands-free devices so you can keep both hands on the steering wheel.",
      "Keep your phone within easy reach so you won't need to take your eyes off the road.",
      "Review the number before answering a call."
    ],
    correctIndex: 0,
    explanation: "If you are 18 or older, using a mounted hands-free device minimizes distraction; if you are under 18, all cell phone use (even hands-free) is strictly illegal except for emergencies.",
    source: "Official CA DMV Sample Test 3 · Handbook Section 8"
  },
  {
    id: "ca-023",
    officialSample: true,
    category: "Safe Driving & Sharing the Road",
    prompt: "If you have a green light, but traffic is blocking the intersection, you should:",
    choices: [
      "Stay out of the intersection until traffic clears.",
      "Enter the intersection and wait until traffic clears.",
      "Merge into another lane and try to go around the traffic."
    ],
    correctIndex: 0,
    explanation: "Wait behind the limit line until there is enough space on the other side of the intersection for your vehicle to clear it completely.",
    source: "Official CA DMV Sample Test 3 · Handbook Section 7"
  },
  {
    id: "ca-024",
    officialSample: true,
    category: "Right-of-Way & Turns",
    prompt: "You are getting ready to make a right turn. You should:",
    choices: [
      "Signal and turn immediately.",
      "Stop before entering the right lane and let all other traffic go first.",
      "Slow down or stop, if necessary, and then make the turn."
    ],
    correctIndex: 2,
    explanation: "Check for pedestrians and bicyclists, slow down or stop if necessary to yield, and complete your turn into the lane closest to the right edge of the road.",
    source: "Official CA DMV Sample Test 3 · Handbook Section 6"
  },
  {
    id: "ca-025",
    officialSample: true,
    category: "Rules of the Road",
    prompt: "You must obey instructions from school crossing guards:",
    choices: [
      "At all times.",
      "Only during school hours.",
      "Unless you do not see any children present."
    ],
    correctIndex: 0,
    explanation: "You are required by law to obey traffic directions from school crossing guards at all times.",
    source: "Official CA DMV Sample Test 3 · Handbook Section 7"
  },
  {
    id: "ca-026",
    officialSample: true,
    category: "Safe Driving & Sharing the Road",
    prompt: "It is a very windy day. You are driving and a dust storm blows across the freeway reducing your visibility. You should drive slower and turn on your:",
    choices: [
      "Interior lights.",
      "Parking lights.",
      "Headlights."
    ],
    correctIndex: 2,
    explanation: "Turn on your low-beam headlights whenever dust, smoke, fog, or rain reduces visibility so other drivers can see you. Never drive using only parking lights.",
    source: "Official CA DMV Sample Test 4 · Handbook Section 8"
  },
  {
    id: "ca-027",
    officialSample: true,
    category: "Safe Driving & Sharing the Road",
    prompt: "If you plan to pass another vehicle, you should:",
    choices: [
      "Not assume the other driver will make space for you to return to your lane.",
      "Assume the other driver will let you pass if you use your turn signal.",
      "Assume the other driver will maintain a constant speed."
    ],
    correctIndex: 0,
    explanation: "Never assume another driver will slow down or make room for you. Only pass when you have a clear view and plenty of space to return safely.",
    source: "Official CA DMV Sample Test 4 · Handbook Section 6"
  },
  {
    id: "ca-028",
    officialSample: true,
    category: "Safe Driving & Sharing the Road",
    prompt: "A large truck is ahead of you and is turning right onto a street with two lanes in each direction. The truck:",
    choices: [
      "May complete its turn in either of the two lanes.",
      "May have to swing wide to complete the right turn.",
      "Must stay in the right lane at all times while turning."
    ],
    correctIndex: 1,
    explanation: "Large trucks often swing left before turning right so the trailer clears the curb. Never try to squeeze between a turning truck and the curb.",
    source: "Official CA DMV Sample Test 4 · Handbook Section 7"
  },
  {
    id: "ca-029",
    officialSample: true,
    category: "Signs & Signals",
    prompt: "You drive defensively when you:",
    choices: [
      "Always put one car length between you and the car ahead.",
      "Look only at the car in front of you while driving.",
      "Keep your eyes moving to look for possible hazards."
    ],
    correctIndex: 2,
    explanation: "Defensive driving means continually scanning the road ahead, to the sides, and in your mirrors so you spot hazards early.",
    source: "Official CA DMV Sample Test 4 · Handbook Section 8"
  },
  {
    id: "ca-030",
    officialSample: true,
    category: "Safe Driving & Sharing the Road",
    prompt: "Always stop before you cross railroad tracks when:",
    choices: [
      "You don't have room on the other side to completely cross the tracks.",
      "The railroad crossing is located in a city or town that has frequent train traffic.",
      "You transport two or more young children in a passenger vehicle."
    ],
    correctIndex: 0,
    explanation: "Never drive onto railroad tracks unless there is enough space on the far side for your entire vehicle to clear the tracks completely.",
    source: "Official CA DMV Sample Test 5 · Handbook Section 7"
  },
  {
    id: "ca-031",
    officialSample: true,
    category: "Safe Driving & Sharing the Road",
    prompt: "You should use your horn when:",
    choices: [
      "Another vehicle is in your way.",
      "It may help prevent a collision.",
      "Another driver makes a mistake."
    ],
    correctIndex: 1,
    explanation: "Use your horn only when necessary to avoid a collision or warn someone who doesn't see you — never out of anger or to hurry another driver.",
    source: "Official CA DMV Sample Test 4 · Handbook Section 5"
  },
  {
    id: "ca-032",
    officialSample: true,
    category: "Safe Driving & Sharing the Road",
    prompt: "If you drive more slowly than the flow of traffic, you will most likely:",
    choices: [
      "Interfere with traffic and receive a ticket.",
      "Improve traffic flow.",
      "Demonstrate defensive driving techniques."
    ],
    correctIndex: 0,
    explanation: "Driving too slowly and blocking the normal, reasonable movement of traffic is dangerous and illegal. Use the right lane or turnouts if driving slower.",
    source: "Official CA DMV Sample Test 5 · Handbook Section 7"
  },
  {
    id: "ca-033",
    officialSample: true,
    category: "Rules of the Road",
    prompt: "Allow extra space in front of your vehicle when following a:",
    choices: [
      "Station wagon.",
      "Passenger vehicle.",
      "Motorcycle."
    ],
    correctIndex: 2,
    explanation: "Motorcycles can stop faster than cars and may swerve suddenly to avoid road hazards or downshift without activating brake lights. Allow extra following distance.",
    source: "Official CA DMV Sample Test 5 · Handbook Section 7"
  },
  {
    id: "ca-034",
    officialSample: true,
    category: "Safe Driving & Sharing the Road",
    prompt: "What should a driver do who is stopped at an intersection and wants to make a left turn?",
    choices: [
      "Turn immediately if there are no pedestrians.",
      "Take the right-of-way turn before oncoming traffic.",
      "Give the right-of-way to any approaching vehicle that is close enough to be dangerous."
    ],
    correctIndex: 2,
    explanation: "When turning left, you must yield the right-of-way to any approaching vehicle close enough to be dangerous, as well as pedestrians and bicyclists.",
    source: "Official CA DMV Sample Test 2 · Handbook Section 7"
  },
  {
    id: "ca-035",
    officialSample: true,
    category: "Rules of the Road",
    prompt: "There is no crosswalk and you see a pedestrian crossing your lane ahead. You should:",
    choices: [
      "Make eye contact and then pass him/her.",
      "Slow down as you pass him/her.",
      "Stop and let him/her finish crossing the street."
    ],
    correctIndex: 2,
    explanation: "Always stop and yield the right-of-way to pedestrians crossing the roadway, whether in a marked crosswalk, an unmarked crosswalk, or mid-block.",
    source: "Official CA DMV Sample Test 5 · Handbook Section 7"
  },
  {
    id: "ca-036",
    officialSample: true,
    category: "Safe Driving & Sharing the Road",
    prompt: "A solid yellow line next to a broken yellow line means that vehicles:",
    choices: [
      "In both directions may pass.",
      "Next to the broken line may pass.",
      "Next to the solid line may pass."
    ],
    correctIndex: 1,
    explanation: "When a solid yellow line and a broken yellow line appear together, vehicles on the side next to the broken yellow line may pass when safe.",
    source: "Official CA DMV Sample Test 5 · Handbook Section 6"
  },
  {
    id: "ca-037",
    officialSample: true,
    category: "Safe Driving & Sharing the Road",
    prompt: "Which of the following is illegal while driving?",
    choices: [
      "Wearing a headset or ear plugs that covers both ears.",
      "Wearing a headset or ear plugs that covers one ear.",
      "Using cruise control on residential streets."
    ],
    correctIndex: 0,
    explanation: "California law prohibits wearing a headset, headphones, or earplugs covering both ears while driving (hearing aids and specialized hearing protection are exceptions).",
    source: "Official CA DMV Sample Test 4 · Handbook Section 5"
  },
  {
    id: "ca-038",
    officialSample: true,
    category: "Safe Driving & Sharing the Road",
    prompt: "Which of the following should you do if you are being followed by a tailgater?",
    choices: [
      "Change lanes and allow the tailgater to pass.",
      "Tap the brakes to signal you are moving at a slower pace.",
      "Increase your speed to match the speed of the vehicle."
    ],
    correctIndex: 0,
    explanation: "If someone is tailgating you, do not brake-check or speed up. Change lanes when safe or gently slow down to let them pass.",
    source: "Official CA DMV Sample Test 4 · Handbook Section 8"
  },
  {
    id: "ca-039",
    officialSample: true,
    category: "Rules of the Road",
    prompt: "Which of the following is a requirement of California's Basic Speed Law?",
    choices: [
      "Always drive the speed limit, regardless of conditions.",
      "Match your speed to that of your surrounding traffic.",
      "Never drive faster than is safe for current conditions."
    ],
    correctIndex: 2,
    explanation: "Under California's Basic Speed Law, you may never drive faster than is safe for current weather, traffic, visibility, and road conditions, regardless of the posted limit.",
    source: "Official CA DMV Sample Test 1 · Handbook Section 7"
  },
  {
    id: "ca-040",
    officialSample: true,
    category: "Safe Driving & Sharing the Road",
    prompt: "What is one of the most common causes of traffic collisions?",
    choices: [
      "Paying attention to your surroundings.",
      "Better traffic flow.",
      "Driver distractions."
    ],
    correctIndex: 2,
    explanation: "Driver distraction — such as texting, adjusting controls, or looking away from the road — is one of the leading causes of collisions.",
    source: "Official CA DMV Sample Test 2 · Handbook Section 8"
  },
  {
    id: "ca-041",
    officialSample: true,
    category: "Rules of the Road",
    prompt: "What should you do when there is a school bus ahead that starts flashing yellow warning lights?",
    choices: [
      "Slow down and prepare to stop.",
      "Stop immediately and remain stopped.",
      "Cautiously pass the school bus on the left."
    ],
    correctIndex: 0,
    explanation: "Flashing yellow lights on a school bus warn that the bus is preparing to stop to load or unload children. Slow down and prepare to stop.",
    source: "Official CA DMV Sample Test 1 · Handbook Section 7"
  },
  {
    id: "ca-042",
    officialSample: true,
    category: "Safe Driving & Sharing the Road",
    prompt: "How many feet away should you switch from high beam to low beam headlights when approaching a vehicle coming towards you?",
    choices: [
      "900 feet.",
      "700 feet.",
      "500 feet."
    ],
    correctIndex: 2,
    explanation: "Dim your high beams to low beams within 500 feet of an oncoming vehicle, and within 300 feet when following behind another vehicle.",
    source: "Official CA DMV Sample Test 1 · Handbook Section 8"
  },
  {
    id: "ca-043",
    officialSample: true,
    category: "Parking & Speed Limits",
    signId: "disabled_parking",
    prompt: "Who can legally park next to a curb painted blue?",
    choices: [
      "Someone who is either picking up or dropping off passengers at this location.",
      "A person who is disabled and has a special placard or vehicle license plate for disabled persons.",
      "A person who will only be parked at the curb for less than 15 minutes."
    ],
    correctIndex: 1,
    explanation: "Blue curbs are reserved exclusively for vehicles displaying a valid disabled person placard or special disabled license plates.",
    source: "Official CA DMV Sample Test 1 · Handbook Section 6"
  },
  {
    id: "ca-044",
    officialSample: true,
    category: "Parking & Speed Limits",
    signId: "crosshatched_parking",
    prompt: "When is parking in a crosshatched (diagonal lines) area allowed?",
    choices: [
      "It is never allowed to park in a crosshatched (diagonal lines) area.",
      "If the area is at least twenty feet away from a railroad track.",
      "If the area is labeled as a bicycle lane, unless otherwise posted."
    ],
    correctIndex: 0,
    explanation: "Crosshatched spaces provide wheelchair and lift access. Nobody — not even vehicles with disabled placards — may park in crosshatched areas.",
    source: "Official CA DMV Sample Test 3 · Handbook Section 6"
  },
  {
    id: "ca-045",
    officialSample: true,
    category: "Teen Permit & Alcohol/Drugs",
    prompt: "You are under 18 years old and have held your provisional license for eight months. Without a qualifying adult or written exception, during which hours are you PROHIBITED from driving?",
    choices: [
      "Between 9 p.m. and 6 a.m.",
      "Between 11 p.m. and 5 a.m.",
      "Between midnight and 4 a.m."
    ],
    correctIndex: 1,
    explanation: "During the first 12 months of a provisional license (or until turning 18), you may not drive between 11:00 p.m. and 5:00 a.m. without a qualifying adult or valid written exception.",
    source: "CA Driver's Handbook · Section 2 (Minor's Restrictions)"
  },
  {
    id: "ca-046",
    officialSample: true,
    category: "Rules of the Road",
    prompt: "Any driver who willfully flees or attempts to evade law enforcement, during which a person is seriously injured, is subject to:",
    choices: [
      "Imprisonment in a state prison for up to seven years.",
      "A fine of less than $1,000.",
      "Attending an anger-management class."
    ],
    correctIndex: 0,
    explanation: "Willfully fleeing a peace officer and causing serious injury is a felony punishable by up to 7 years in state prison (or up to 10 years if death occurs), plus steep fines.",
    source: "Official CA DMV Sample Test 2 · Handbook Section 12"
  },

  // =========================================================================
  // PART 2: VISUAL ROAD SIGNS, SIGNALS & MARKINGS (MUTCD / Handbook Sec. 6-7)
  // =========================================================================
  {
    id: "ca-047",
    officialSample: false,
    category: "Signs & Signals",
    signId: "stop",
    prompt: "What does this eight-sided red sign require you to do?",
    choices: [
      "Slow down and yield only if cross traffic is approaching.",
      "Make a full stop before the limit line or crosswalk and proceed only when safe.",
      "Stop only if pedestrians are inside the crosswalk."
    ],
    correctIndex: 1,
    explanation: "An octagonal red STOP sign always requires a complete stop behind the limit line, crosswalk, or before entering the intersection.",
    source: "CA Driver's Handbook · Section 6 (Traffic Signs)"
  },
  {
    id: "ca-048",
    officialSample: false,
    category: "Signs & Signals",
    signId: "yield",
    prompt: "What does this triangular sign mean?",
    choices: [
      "Slow down and be ready to stop to let any vehicle, bicyclist, or pedestrian pass before you proceed.",
      "You always have the right-of-way over merging vehicles.",
      "Road construction begins 500 feet ahead."
    ],
    correctIndex: 0,
    explanation: "A red-and-white inverted triangle is a YIELD sign. Slow down, check for traffic, and stop if needed to give right-of-way.",
    source: "CA Driver's Handbook · Section 6 (Traffic Signs)"
  },
  {
    id: "ca-049",
    officialSample: false,
    category: "Signs & Signals",
    signId: "do_not_enter",
    prompt: "What does this sign mean?",
    choices: [
      "Slow down; one-lane bridge ahead.",
      "Do not enter this road or ramp from your direction.",
      "No parking allowed along this curb."
    ],
    correctIndex: 1,
    explanation: "DO NOT ENTER signs mark one-way streets, freeway off-ramps, and divided roadways that you may not enter from your direction.",
    source: "CA Driver's Handbook · Section 6 (Traffic Signs)"
  },
  {
    id: "ca-050",
    officialSample: false,
    category: "Signs & Signals",
    signId: "wrong_way",
    prompt: "You see this red rectangular sign while entering a ramp. What should you do?",
    choices: [
      "Continue to the next exit and turn around.",
      "Pull over immediately and safely back out or turn around — you are going against traffic.",
      "Move into the left lane and turn on your hazard lights."
    ],
    correctIndex: 1,
    explanation: "WRONG WAY warns that you are traveling against oncoming traffic. Stop immediately at the side of the road and safely turn around when clear.",
    source: "CA Driver's Handbook · Section 6 (Traffic Signs)"
  },
  {
    id: "ca-051",
    officialSample: false,
    category: "Signs & Signals",
    signId: "no_u_turn",
    prompt: "What does this regulatory sign indicate?",
    choices: [
      "Sharp curve ahead to the left.",
      "U-turns are prohibited at this location.",
      "Left turns are allowed from both lanes."
    ],
    correctIndex: 1,
    explanation: "A red circle with a diagonal slash over a U-turn arrow means you are prohibited from making a U-turn.",
    source: "CA Driver's Handbook · Section 6 (Traffic Signs)"
  },
  {
    id: "ca-052",
    officialSample: false,
    category: "Signs & Signals",
    signId: "no_left_turn",
    prompt: "What does this sign tell you?",
    choices: [
      "No left turn is allowed.",
      "Left turn only from this lane.",
      "One-way street to the left."
    ],
    correctIndex: 0,
    explanation: "A red circle with a slash over a left-pointing arrow prohibits making a left turn at that intersection.",
    source: "CA Driver's Handbook · Section 6 (Traffic Signs)"
  },
  {
    id: "ca-053",
    officialSample: false,
    category: "Signs & Signals",
    signId: "no_right_turn",
    prompt: "What restriction is shown by this regulatory sign?",
    choices: [
      "Right lane ends ahead.",
      "No right turn is allowed.",
      "Right turn permitted only on a green arrow."
    ],
    correctIndex: 1,
    explanation: "A red circle and slash over a right-pointing arrow means right turns are prohibited.",
    source: "CA Driver's Handbook · Section 6 (Traffic Signs)"
  },
  {
    id: "ca-054",
    officialSample: false,
    category: "Signs & Signals",
    signId: "one_way",
    prompt: "This black-and-white sign indicates:",
    choices: [
      "Traffic flows only in the direction of the arrow.",
      "You must turn right at the next corner.",
      "Freeway entrance is to the right."
    ],
    correctIndex: 0,
    explanation: "A ONE WAY sign shows that traffic moves only in the direction the arrow points. Never turn against the arrow.",
    source: "CA Driver's Handbook · Section 6 (Traffic Signs)"
  },
  {
    id: "ca-055",
    officialSample: false,
    category: "Signs & Signals",
    signId: "railroad_ahead",
    prompt: "What does this round yellow sign warn you of?",
    choices: [
      "A roundabout or traffic circle is ahead.",
      "You are approaching a railroad crossing; look, listen, and prepare to stop.",
      "A four-way crossroad intersection is ahead."
    ],
    correctIndex: 1,
    explanation: "A round yellow sign with a black X and 'R R' is the advance warning sign for a railroad crossing ahead.",
    source: "CA Driver's Handbook · Section 6 (Traffic Signs)"
  },
  {
    id: "ca-056",
    officialSample: false,
    category: "Signs & Signals",
    signId: "school_zone",
    prompt: "What does this five-sided (pentagon) sign indicate?",
    choices: [
      "A pedestrian-only shopping mall ahead.",
      "You are near a school zone or school crossing; slow down and watch for children.",
      "A county park or recreation area is ahead."
    ],
    correctIndex: 1,
    explanation: "Five-sided (pentagon) signs always indicate a school zone or school crossing. Slow down and be alert for children crossing.",
    source: "CA Driver's Handbook · Section 6 (Traffic Signs)"
  },
  {
    id: "ca-057",
    officialSample: false,
    category: "Signs & Signals",
    signId: "pedestrian_crossing",
    prompt: "What does this yellow diamond sign warn you about?",
    choices: [
      "School zone speed limit of 15 mph.",
      "Pedestrian crossing ahead; watch for people crossing the street.",
      "Jogging path closed to vehicles."
    ],
    correctIndex: 1,
    explanation: "Yellow diamond signs are warning signs. This symbol warns of a pedestrian crosswalk ahead — slow down and be prepared to yield.",
    source: "CA Driver's Handbook · Section 6 (Traffic Signs)"
  },
  {
    id: "ca-058",
    officialSample: false,
    category: "Signs & Signals",
    signId: "merge",
    prompt: "What does this yellow warning sign mean?",
    choices: [
      "Another lane of traffic is merging into your lane from the right.",
      "The highway splits into two separate roads ahead.",
      "You must exit to the right immediately."
    ],
    correctIndex: 0,
    explanation: "This sign warns that traffic is merging from the right. Watch for entering vehicles and adjust speed or lane position safely.",
    source: "CA Driver's Handbook · Section 6 (Traffic Signs)"
  },
  {
    id: "ca-059",
    officialSample: false,
    category: "Signs & Signals",
    signId: "divided_highway_begins",
    prompt: "What does this sign warn you about?",
    choices: [
      "A divided highway ends ahead.",
      "A divided highway begins ahead; keep to the right of the divider.",
      "Two-way traffic is merging into a single lane."
    ],
    correctIndex: 1,
    explanation: "The divider symbol at the top of the sign means a divided highway is beginning ahead. Keep to the right of the center median.",
    source: "CA Driver's Handbook · Section 6 (Traffic Signs)"
  },
  {
    id: "ca-060",
    officialSample: false,
    category: "Signs & Signals",
    signId: "divided_highway_ends",
    prompt: "What does this warning sign mean?",
    choices: [
      "A divided highway ends ahead; prepare for two-way traffic.",
      "A divided highway begins ahead.",
      "Narrow bridge ahead; one lane only."
    ],
    correctIndex: 0,
    explanation: "When the median divider appears at the bottom of the sign, the divided highway is ending ahead and oncoming traffic will no longer be separated by a barrier.",
    source: "CA Driver's Handbook · Section 6 (Traffic Signs)"
  },
  {
    id: "ca-061",
    officialSample: false,
    category: "Signs & Signals",
    signId: "slippery_when_wet",
    prompt: "What does this sign warn drivers about?",
    choices: [
      "Winding road ahead for the next 2 miles.",
      "The road surface becomes slippery when wet; slow down and avoid sudden turns or braking.",
      "Loose gravel or construction equipment ahead."
    ],
    correctIndex: 1,
    explanation: "The skidding car symbol warns that the pavement becomes extra slippery when wet. Slow down, increase following distance, and avoid abrupt braking.",
    source: "CA Driver's Handbook · Section 6 (Traffic Signs)"
  },
  {
    id: "ca-062",
    officialSample: false,
    category: "Signs & Signals",
    signId: "winding_road",
    prompt: "This yellow warning sign indicates:",
    choices: [
      "Slippery road surface when wet.",
      "A series of curves (winding road) ahead.",
      "Traffic must detour to the left."
    ],
    correctIndex: 1,
    explanation: "A winding arrow warns of three or more curves ahead. Reduce your speed before entering the curves and stay in your lane.",
    source: "CA Driver's Handbook · Section 6 (Traffic Signs)"
  },
  {
    id: "ca-063",
    officialSample: false,
    category: "Signs & Signals",
    signId: "signal_ahead",
    prompt: "What does this sign warn you of?",
    choices: [
      "A traffic signal is ahead; be ready to slow down or stop.",
      "Railroad crossing gates ahead.",
      "Four-way stop intersection ahead."
    ],
    correctIndex: 0,
    explanation: "This sign warns that you are approaching a traffic signal, often around a curve or over a hill where the light may not yet be visible.",
    source: "CA Driver's Handbook · Section 6 (Traffic Signs)"
  },
  {
    id: "ca-064",
    officialSample: false,
    category: "Signs & Signals",
    signId: "two_way_traffic",
    prompt: "What does this sign indicate?",
    choices: [
      "Passing is permitted in both directions.",
      "Two-way traffic ahead; oncoming vehicles will be traveling in the adjacent lane.",
      "Divided highway ahead."
    ],
    correctIndex: 1,
    explanation: "Opposing vertical arrows warn that you are leaving a one-way or divided roadway and entering a two-way street with oncoming traffic.",
    source: "CA Driver's Handbook · Section 6 (Traffic Signs)"
  },
  {
    id: "ca-065",
    officialSample: false,
    category: "Signs & Signals",
    signId: "right_lane_ends",
    prompt: "What lane change does this yellow warning sign indicate?",
    choices: [
      "The right lane ends ahead; merge smoothly to the left.",
      "Freeway off-ramp to the right.",
      "Divided highway begins ahead."
    ],
    correctIndex: 0,
    explanation: "The tapering right line indicates that the right lane is ending. Drivers in the right lane must yield and merge safely into the left lane.",
    source: "CA Driver's Handbook · Section 6 (Traffic Signs)"
  },
  {
    id: "ca-066",
    officialSample: false,
    category: "Signs & Signals",
    signId: "no_passing_zone",
    prompt: "Where is this pennant-shaped sign posted, and what does it mean?",
    choices: [
      "On the left side of a two-way road, marking the beginning of a no-passing zone.",
      "On freeway exit ramps to warn of sharp curves.",
      "At school zones to mark a 25 mph speed limit."
    ],
    correctIndex: 0,
    explanation: "A yellow pennant-shaped sign is placed on the left side of a two-lane, two-way road to mark the start of a no-passing zone.",
    source: "CA Driver's Handbook · Section 6 (Traffic Signs)"
  },
  {
    id: "ca-067",
    officialSample: false,
    category: "Signs & Signals",
    signId: "road_work_ahead",
    prompt: "Orange diamond-shaped signs like this one always indicate:",
    choices: [
      "Recreational parks and campgrounds ahead.",
      "Construction, maintenance, or work zones ahead — slow down and watch for workers.",
      "Temporary detour routes for trucks only."
    ],
    correctIndex: 1,
    explanation: "Orange signs indicate highway work zones. Traffic fines in California work zones can be doubled when workers are present.",
    source: "CA Driver's Handbook · Section 6 (Work Zones)"
  },
  {
    id: "ca-068",
    officialSample: false,
    category: "Signs & Signals",
    signId: "keep_right",
    prompt: "What does this white regulatory sign instruct you to do?",
    choices: [
      "Keep to the right of the traffic island or divider ahead.",
      "Right turns are required at the next intersection.",
      "Slower traffic must use the shoulder."
    ],
    correctIndex: 0,
    explanation: "This regulatory sign instructs drivers to stay to the right of a median, divider, or traffic island ahead.",
    source: "CA Driver's Handbook · Section 6 (Traffic Signs)"
  },
  {
    id: "ca-069",
    officialSample: false,
    category: "Signs & Signals",
    signId: "crossroad",
    prompt: "What intersection hazard does this yellow diamond sign warn of?",
    choices: [
      "Hospital or first-aid station ahead.",
      "Another road crosses your highway ahead; watch carefully for cross traffic.",
      "Railroad crossing ahead."
    ],
    correctIndex: 1,
    explanation: "A yellow diamond with a black '+' warns of a crossroad intersection ahead. Slow down and watch for vehicles entering from the left or right.",
    source: "CA Driver's Handbook · Section 6 (Traffic Signs)"
  },
  {
    id: "ca-070",
    officialSample: false,
    category: "Signs & Signals",
    signId: "t_intersection",
    prompt: "What roadway layout ahead is shown by this warning sign?",
    choices: [
      "The road you are traveling on ends ahead; you must turn left or right.",
      "A freeway interchange is ahead.",
      "A two-way bridge is ahead."
    ],
    correctIndex: 0,
    explanation: "A 'T' symbol warns that the roadway ends at a T-intersection ahead. Slow down, yield to cross traffic, and turn either left or right.",
    source: "CA Driver's Handbook · Section 6 (Traffic Signs)"
  },
  {
    id: "ca-071",
    officialSample: false,
    category: "Signs & Signals",
    signId: "bicycle_crossing",
    prompt: "When you see this warning sign, you should:",
    choices: [
      "Sound your horn to alert bicyclists.",
      "Slow down and watch for bicyclists crossing or sharing the roadway.",
      "Stay in the left lane because bicycles are prohibited from the right lane."
    ],
    correctIndex: 1,
    explanation: "This warning sign alerts you to a bicycle crossing or heavily used bicycle route ahead. Slow down and yield to crossing cyclists.",
    source: "CA Driver's Handbook · Section 6 (Traffic Signs)"
  },
  {
    id: "ca-072",
    officialSample: false,
    category: "Signs & Signals",
    signId: "center_left_turn_lane",
    prompt: "What is the maximum distance you may drive inside a center two-way left turn lane?",
    choices: [
      "100 feet.",
      "200 feet.",
      "300 feet."
    ],
    correctIndex: 1,
    explanation: "A center left turn lane (solid yellow outer lines, broken yellow inner lines) is only for starting or finishing left turns and U-turns where permitted. You may drive in it for no more than 200 feet.",
    source: "CA Driver's Handbook · Section 6 (Lane Control)"
  },
  {
    id: "ca-073",
    officialSample: false,
    category: "Signs & Signals",
    signId: "hand_signal_right",
    prompt: "A driver ahead of you extends their left arm out the window and bends it upward at a 90-degree angle. What are they signaling?",
    choices: [
      "A left turn.",
      "A right turn.",
      "Slowing down or stopping."
    ],
    correctIndex: 1,
    explanation: "California hand signals (all using the left arm): straight out = left turn; bent upward = right turn; bent downward = slowing or stopping.",
    source: "CA Driver's Handbook · Section 5 (Signaling)"
  },
  {
    id: "ca-074",
    officialSample: false,
    category: "Signs & Signals",
    signId: "hand_signal_stop",
    prompt: "A bicyclist or driver extends their left arm out and bends it downward toward the road. What does this signal mean?",
    choices: [
      "They are slowing down or stopping.",
      "They are making a right turn.",
      "They are waving you to pass them."
    ],
    correctIndex: 0,
    explanation: "Left arm extended and bent downward signals that the driver or bicyclist is slowing down or coming to a stop.",
    source: "CA Driver's Handbook · Section 5 (Signaling)"
  },
  {
    id: "ca-075",
    officialSample: false,
    category: "Signs & Signals",
    prompt: "A flashing red traffic signal light at an intersection means:",
    choices: [
      "Slow down before entering the intersection.",
      "Stop completely, then proceed only when it is safe (same as a STOP sign).",
      "Wait until the flashing red light turns green."
    ],
    correctIndex: 1,
    explanation: "A flashing red traffic signal means STOP. Yield to traffic and pedestrians, and proceed only when safe.",
    source: "CA Driver's Handbook · Section 6 (Traffic Signals)"
  },
  {
    id: "ca-076",
    officialSample: true,
    category: "Signs & Signals",
    prompt: "You see a flashing yellow traffic signal at an upcoming intersection. The flashing yellow light means:",
    choices: [
      "Stop before entering the intersection as long as you can do so safely.",
      "Stop. Yield to all cross traffic before crossing the intersection.",
      "Slow down and cross the intersection carefully."
    ],
    correctIndex: 2,
    explanation: "A flashing yellow light means PROCEED WITH CAUTION. Slow down and watch for cross traffic or hazards; you do not need to stop unless necessary.",
    source: "Official CA DMV Sample Test 5 · Handbook Section 6"
  },
  {
    id: "ca-077",
    officialSample: false,
    bankRef: "CV-26-077",
    category: "Signs & Signals",
    prompt: "A flashing yellow left-turn arrow at an intersection means:",
    choices: [
      "Left turns are strictly prohibited.",
      "You may turn left only after yielding to oncoming traffic and pedestrians.",
      "Oncoming traffic has a red light and must stop for you."
    ],
    correctIndex: 1,
    explanation: "A flashing yellow arrow allows a left turn, but your turn is NOT protected — you must yield to oncoming vehicles and pedestrians first.",
    source: "CA Driver's Handbook · Section 6 (Traffic Signals)"
  },
  {
    id: "ca-078",
    officialSample: false,
    category: "Signs & Signals",
    prompt: "A solid red arrow on a traffic signal means:",
    choices: [
      "Stop; you may not turn in the direction of the arrow until a green signal or green arrow appears.",
      "Stop, then turn in the direction of the arrow if traffic is clear.",
      "Slow down and yield before turning."
    ],
    correctIndex: 0,
    explanation: "Unlike a circular red light (where right turns after stopping are allowed unless posted), you may NEVER turn against a solid red arrow.",
    source: "CA Driver's Handbook · Section 6 (Traffic Signals)"
  },
  {
    id: "ca-079",
    officialSample: false,
    category: "Signs & Signals",
    prompt: "If traffic signals at an intersection are completely out (blacked out) due to a power outage, you must:",
    choices: [
      "Treat the intersection as an all-way stop and proceed when it is your turn.",
      "Continue through without stopping if you are on the wider street.",
      "Flash your headlights and proceed slowly."
    ],
    correctIndex: 0,
    explanation: "When traffic lights are not working, come to a complete stop and treat the intersection like a four-way (all-way) STOP sign.",
    source: "CA Driver's Handbook · Section 6 (Traffic Signals)"
  },

  // =========================================================================
  // PART 3: CURB COLORS, PARKING, AB 413 DAYLIGHTING & SPEED LIMITS
  // =========================================================================
  {
    id: "ca-080",
    officialSample: false,
    category: "Parking & Speed Limits",
    signId: "colored_curbs",
    prompt: "What does a curb painted WHITE mean?",
    choices: [
      "Park for a limited time, usually 15 to 30 minutes.",
      "Stop only long enough to pick up or drop off passengers (or mail).",
      "Reserved for commercial freight loading only."
    ],
    correctIndex: 1,
    explanation: "A white curb is for stopping only long enough to pick up or drop off passengers or deposit mail in an adjacent mailbox.",
    source: "CA Driver's Handbook · Section 6 (Colored Curbs)"
  },
  {
    id: "ca-081",
    officialSample: false,
    category: "Parking & Speed Limits",
    signId: "colored_curbs",
    prompt: "What does a curb painted GREEN indicate?",
    choices: [
      "Park for a limited time, as shown on the curb or posted sign.",
      "No parking at any time.",
      "Electric vehicle charging only."
    ],
    correctIndex: 0,
    explanation: "A green curb allows parking for a limited time. Check the painted time limit on the curb or the sign next to the green zone.",
    source: "CA Driver's Handbook · Section 6 (Colored Curbs)"
  },
  {
    id: "ca-082",
    officialSample: false,
    category: "Parking & Speed Limits",
    signId: "colored_curbs",
    prompt: "What does a curb painted YELLOW mean?",
    choices: [
      "School bus loading zone only.",
      "Stop no longer than the posted time to load or unload passengers or freight; noncommercial drivers must usually stay with the vehicle.",
      "Free parking allowed after 12:00 p.m."
    ],
    correctIndex: 1,
    explanation: "Yellow curbs are loading zones for passengers and freight. Noncommercial drivers are usually required to remain with their vehicle.",
    source: "CA Driver's Handbook · Section 6 (Colored Curbs)"
  },
  {
    id: "ca-083",
    officialSample: false,
    category: "Parking & Speed Limits",
    signId: "colored_curbs",
    prompt: "Which vehicle may legally stop next to a RED painted curb?",
    choices: [
      "Any passenger vehicle with its hazard lights flashing.",
      "A bus stopping in a posted bus zone.",
      "A vehicle whose driver stays behind the steering wheel."
    ],
    correctIndex: 1,
    explanation: "A red curb means no stopping, standing, or parking at any time, even with hazard lights on. Only a bus may stop at a red zone marked for buses.",
    source: "CA Driver's Handbook · Section 6 (Colored Curbs)"
  },
  {
    id: "ca-084",
    officialSample: false,
    category: "Parking & Speed Limits",
    prompt: "Under California's 'Daylighting' law (AB 413), how far from the approach side of any marked or unmarked crosswalk is parking prohibited?",
    choices: [
      "Within 10 feet, only if the curb is painted red.",
      "Within 20 feet (or 15 feet if there is a curb extension), even if the curb is not painted red or signed.",
      "Within 5 feet of painted crosswalks only."
    ],
    correctIndex: 1,
    explanation: "California's AB 413 Daylighting Law prohibits stopping, standing, or parking within 20 feet of the approach side of any marked or unmarked crosswalk (15 feet with a curb extension), whether or not a red curb or sign is present.",
    source: "CA Driver's Handbook · Section 6 & Current CA Law (AB 413)"
  },
  {
    id: "ca-085",
    officialSample: false,
    category: "Parking & Speed Limits",
    prompt: "You must not park within ____ feet of a fire hydrant or fire station driveway.",
    choices: [
      "10",
      "15",
      "25"
    ],
    correctIndex: 1,
    explanation: "California law prohibits parking within 15 feet of a fire hydrant or a fire station driveway.",
    source: "CA Driver's Handbook · Section 6 (Illegal Parking)"
  },
  {
    id: "ca-086",
    officialSample: false,
    category: "Parking & Speed Limits",
    prompt: "When parking headed UPHILL next to a curb, which way should you turn your front wheels?",
    choices: [
      "Away from the curb (to the left) and let the back of the front wheel gently touch the curb.",
      "Toward the curb (to the right).",
      "Straight ahead with the parking brake set."
    ],
    correctIndex: 0,
    explanation: "Remember 'Up, Up, and Away': when parking uphill WITH a curb, turn your front wheels away from the curb (left) so the curb blocks the wheel if the vehicle rolls backward.",
    source: "CA Driver's Handbook · Section 6 (Parking on a Hill)"
  },
  {
    id: "ca-087",
    officialSample: false,
    category: "Parking & Speed Limits",
    prompt: "When parking headed DOWNHILL on a street (with or without a curb), which way should you turn your front wheels?",
    choices: [
      "To the left (toward the center of the road).",
      "To the right (toward the curb or side of the road).",
      "Straight ahead."
    ],
    correctIndex: 1,
    explanation: "Whenever parked facing downhill — with or without a curb — turn your front wheels toward the curb or side of the road (right), set the parking brake, and leave the vehicle in Park or gear.",
    source: "CA Driver's Handbook · Section 6 (Parking on a Hill)"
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
    explanation: "The maximum speed limit in any California alley is 15 mph.",
    source: "CA Driver's Handbook · Section 7 (Speed Limits)"
  },
  {
    id: "ca-089",
    officialSample: false,
    category: "Parking & Speed Limits",
    prompt: "What is the speed limit at a 'blind intersection' (where you cannot see 100 feet in either direction during the last 100 feet before crossing)?",
    choices: [
      "15 mph.",
      "20 mph.",
      "25 mph."
    ],
    correctIndex: 0,
    explanation: "The speed limit for a blind intersection is 15 mph unless controlled by yield or stop signs.",
    source: "CA Driver's Handbook · Section 7 (Speed Limits)"
  },
  {
    id: "ca-090",
    officialSample: false,
    category: "Parking & Speed Limits",
    prompt: "What is the maximum speed limit on most California two-lane undivided highways unless otherwise posted?",
    choices: [
      "50 mph.",
      "55 mph.",
      "65 mph."
    ],
    correctIndex: 1,
    explanation: "Unless posted otherwise, the maximum speed limit on two-lane undivided highways — and for any vehicle towing a trailer — is 55 mph.",
    source: "CA Driver's Handbook · Section 7 (Speed Limits)"
  },
  {
    id: "ca-091",
    officialSample: false,
    category: "Parking & Speed Limits",
    prompt: "When driving within 500 feet of a school while children are outside or crossing the street, the speed limit is:",
    choices: [
      "15 mph at all times.",
      "25 mph (or slower if posted or needed for safety).",
      "35 mph if the school is on a four-lane road."
    ],
    correctIndex: 1,
    explanation: "In California school zones, the prima facie speed limit is 25 mph when children are present (some zones are posted as low as 15 mph).",
    source: "CA Driver's Handbook · Section 7 (Near Schools)"
  },
  {
    id: "ca-092",
    officialSample: true,
    category: "Parking & Speed Limits",
    prompt: "When you are driving the speed limit, you can be given a speeding ticket:",
    choices: [
      "If road or weather conditions require a slower speed.",
      "Under no circumstances because it is always legal.",
      "Only if you are approaching a sharp curve in the road."
    ],
    correctIndex: 0,
    explanation: "Under California's Basic Speed Law, driving at the posted speed limit during heavy rain, fog, or congestion can still be cited as driving too fast for conditions.",
    source: "Official CA DMV Sample Test 4 · Handbook Section 7"
  },

  // =========================================================================
  // PART 4: RIGHT-OF-WAY, INTERSECTIONS, TURNS & LANE RULES
  // =========================================================================
  {
    id: "ca-093",
    officialSample: false,
    category: "Right-of-Way & Turns",
    prompt: "Two vehicles arrive at an uncontrolled four-way intersection (or all-way stop) at the exact same time. Which driver has the right-of-way?",
    choices: [
      "The vehicle on the left.",
      "The vehicle on the right.",
      "The larger vehicle."
    ],
    correctIndex: 1,
    explanation: "When two vehicles reach an all-way stop or uncontrolled intersection at the same time, the driver on the left must yield to the driver on the right.",
    source: "CA Driver's Handbook · Section 7 (Right-of-Way)"
  },
  {
    id: "ca-094",
    officialSample: false,
    category: "Right-of-Way & Turns",
    prompt: "At a 'T' intersection without STOP or YIELD signs, who must yield the right-of-way?",
    choices: [
      "Vehicles on the terminating (ending) road must yield to vehicles and pedestrians on the through road.",
      "Vehicles on the through road must yield to vehicles turning from the ending road.",
      "Whoever is traveling faster has the right-of-way."
    ],
    correctIndex: 0,
    explanation: "At an uncontrolled T-intersection, vehicles on the road that ends must yield to cross traffic and pedestrians on the through street.",
    source: "CA Driver's Handbook · Section 7 (Right-of-Way)"
  },
  {
    id: "ca-095",
    officialSample: false,
    category: "Right-of-Way & Turns",
    prompt: "When entering a roundabout (traffic circle), you must:",
    choices: [
      "Always come to a full stop before entering, even if no vehicles are approaching.",
      "Yield to traffic already inside the roundabout and travel counterclockwise.",
      "Drive clockwise and yield to vehicles entering from the right."
    ],
    correctIndex: 1,
    explanation: "Traffic in a roundabout always moves counterclockwise (to the right). Slow down, yield to pedestrians and vehicles already in the circle, and signal when exiting.",
    source: "CA Driver's Handbook · Section 6 (Roundabouts)"
  },
  {
    id: "ca-096",
    officialSample: true,
    category: "Right-of-Way & Turns",
    prompt: "When can you drive in a bike lane?",
    choices: [
      "During rush hour traffic if there are no bicyclists in the bike lane.",
      "When you are within 200 feet of a cross street where you plan to turn right.",
      "When you want to pass a driver ahead of you who is turning right."
    ],
    correctIndex: 1,
    explanation: "In California, you should merge safely into the bicycle lane within 200 feet before turning right (after checking mirrors and blind spots for cyclists) so a cyclist isn't trapped on your right.",
    source: "Official CA DMV Sample Test 5 · Handbook Section 6"
  },
  {
    id: "ca-097",
    officialSample: false,
    category: "Right-of-Way & Turns",
    prompt: "May you make a left turn on a red light in California?",
    choices: [
      "Never under any circumstances.",
      "Only from a one-way street onto another one-way street, after coming to a complete stop and yielding (unless a sign prohibits it).",
      "From any two-way street onto a one-way street after stopping."
    ],
    correctIndex: 1,
    explanation: "A left turn on a circular red light is legal ONLY from a one-way street onto a one-way street going left, after stopping and yielding (and only if no sign or red arrow prohibits it).",
    source: "CA Driver's Handbook · Section 6 (Turns)"
  },
  {
    id: "ca-098",
    officialSample: false,
    category: "Right-of-Way & Turns",
    prompt: "When is it legal to make a U-turn across a double yellow line in California?",
    choices: [
      "Never — you may never cross a double yellow line.",
      "When it is safe and no sign prohibits it (for example, at an intersection or in a residential district when no approaching car is within 200 feet).",
      "Only in a business district between intersections."
    ],
    correctIndex: 1,
    explanation: "You may legally cross a single set of double yellow lines to make a left turn or U-turn when safe and not prohibited by signs (unlike two sets of double yellow lines 2+ feet apart, which are a barrier).",
    source: "CA Driver's Handbook · Section 6 (U-Turns)"
  },
  {
    id: "ca-099",
    officialSample: false,
    category: "Right-of-Way & Turns",
    prompt: "Which of the following is an ILLEGAL place to make a U-turn?",
    choices: [
      "At an intersection with a green traffic signal and no 'No U-Turn' sign.",
      "In front of a fire station or using a fire station driveway to turn around.",
      "In a residential district when no vehicles are approaching within 200 feet."
    ],
    correctIndex: 1,
    explanation: "Never make a U-turn in front of a fire station, on a one-way street, across a barrier, in a business district except at intersections/openings, or where you cannot see 200 feet in both directions.",
    source: "CA Driver's Handbook · Section 6 (U-Turns)"
  },
  {
    id: "ca-100",
    officialSample: false,
    category: "Right-of-Way & Turns",
    prompt: "When two vehicles meet on a steep, narrow mountain road where neither can pass, which vehicle must yield (back up)?",
    choices: [
      "The vehicle facing downhill.",
      "The vehicle facing uphill.",
      "The vehicle carrying fewer passengers."
    ],
    correctIndex: 0,
    explanation: "The vehicle facing downhill has better control when backing up and must yield the right-of-way by backing up until the vehicle going uphill can pass.",
    source: "CA Driver's Handbook · Section 7 (Mountain Roads)"
  },
  {
    id: "ca-101",
    officialSample: false,
    category: "Right-of-Way & Turns",
    prompt: "If you are driving slowly on a two-lane road where passing is unsafe and ____ or more vehicles are lined up behind you, you must pull off at a turnout to let them pass.",
    choices: [
      "3",
      "5",
      "10"
    ],
    correctIndex: 1,
    explanation: "California's turnout law requires slower vehicles on a two-lane highway to pull over at the nearest safe turnout whenever 5 or more vehicles are lined up behind them.",
    source: "CA Driver's Handbook · Section 6 (Turnout Areas)"
  },
  {
    id: "ca-102",
    officialSample: false,
    category: "Right-of-Way & Turns",
    prompt: "You see a pedestrian using a white cane or a guide dog waiting at a corner to cross the street. You should:",
    choices: [
      "Honk your horn gently to let them know you have stopped.",
      "Always yield the right-of-way, stop well back from the crosswalk, and do not honk or shout instructions.",
      "Wave them across once cross traffic clears."
    ],
    correctIndex: 1,
    explanation: "Blind or visually impaired pedestrians using guide dogs or white canes always have the right-of-way. Do not stop in the middle of a crosswalk, never honk your horn at a blind pedestrian, and wait until they finish crossing.",
    source: "CA Driver's Handbook · Section 7 (Pedestrians Who Are Blind)"
  },
  {
    id: "ca-103",
    officialSample: true,
    category: "Right-of-Way & Turns",
    prompt: "What should you do when reaching an intersection where a person operating a motorized wheelchair has entered the crosswalk?",
    choices: [
      "Remain stopped behind the crosswalk line until the motorized wheelchair has safely finished crossing.",
      "Remain stopped behind the nearest crosswalk line until the motorized wheelchair is beyond the range of your vehicle.",
      "Assume right-of-way if the motorized wheelchair stops in the crosswalk."
    ],
    correctIndex: 0,
    explanation: "A person using a wheelchair, motorized wheelchair, or mobility device is legally a pedestrian and has full right-of-way in crosswalks.",
    source: "Official CA DMV Sample Test 2 · Handbook Section 7"
  },
  {
    id: "ca-104",
    officialSample: false,
    category: "Right-of-Way & Turns",
    prompt: "On a freeway, when you plan to change lanes, you should signal for at least:",
    choices: [
      "2 seconds.",
      "5 seconds.",
      "10 seconds."
    ],
    correctIndex: 1,
    explanation: "The California Driver's Handbook advises signaling for at least 5 seconds before changing lanes on a freeway (and 100 feet before turning on city streets).",
    source: "CA Driver's Handbook · Section 6 (Changing Lanes)"
  },
  {
    id: "ca-105",
    officialSample: false,
    category: "Right-of-Way & Turns",
    prompt: "What does a white diamond symbol painted on a freeway lane indicate?",
    choices: [
      "A lane reserved for large commercial trucks.",
      "A carpool / High-Occupancy Vehicle (HOV) lane with special occupancy or decal requirements.",
      "A passing-only lane open to all solo drivers."
    ],
    correctIndex: 1,
    explanation: "A painted white diamond designates a carpool (HOV) lane or special-use lane. Check posted signs for required minimum passengers and hours of operation.",
    source: "CA Driver's Handbook · Section 6 (Carpool/HOV Lanes)"
  },
  {
    id: "ca-106",
    officialSample: false,
    category: "Right-of-Way & Turns",
    prompt: "When passing another vehicle on a two-lane road, when is it safe to return to the right lane?",
    choices: [
      "As soon as your front bumper passes their front bumper.",
      "When you can see both headlights of the passed vehicle in your inside rearview mirror.",
      "After flashing your hazard lights twice."
    ],
    correctIndex: 1,
    explanation: "Wait until you can see both headlights of the vehicle you passed in your inside rearview mirror before signaling and returning to the right lane.",
    source: "CA Driver's Handbook · Section 6 (Passing)"
  },

  // =========================================================================
  // PART 5: SAFE DRIVING, NEW CA LAWS (AB 390, AB 1909), WEATHER & EMERGENCIES
  // =========================================================================
  {
    id: "ca-107",
    officialSample: false,
    category: "Safe Driving & Sharing the Road",
    prompt: "Under California's expanded 'Slow Down, Move Over' law (AB 390), what must you do when approaching a stationary emergency vehicle, tow truck, Caltrans vehicle, OR any stationary vehicle with flashing hazard lights or flares on a freeway?",
    choices: [
      "Maintain your speed and stay in your current lane.",
      "Change into an adjacent lane away from the vehicle if safe, or slow down to a safe speed if you cannot move over.",
      "Come to a complete stop in the middle of the freeway."
    ],
    correctIndex: 1,
    explanation: "California's Slow Down, Move Over law (expanded by AB 390) requires drivers to safely move over a lane — or slow down prudently — for stationary emergency vehicles, tow trucks, highway maintenance vehicles, and any stationary vehicle displaying flashing hazard lights, cones, or flares.",
    source: "CA Driver's Handbook · Section 7 & Current CA Law (AB 390)"
  },
  {
    id: "ca-108",
    officialSample: false,
    category: "Safe Driving & Sharing the Road",
    prompt: "Under California law (AB 1909), what must you do when passing a bicyclist traveling in the same direction?",
    choices: [
      "Honk your horn so the cyclist moves onto the sidewalk.",
      "Move into an adjacent lane if one is available; if not, leave at least 3 feet of clearance (or slow down until safe).",
      "Pass within 1 foot as long as you stay under 25 mph."
    ],
    correctIndex: 1,
    explanation: "California requires drivers passing a bicyclist to change into another lane if possible; otherwise, maintain at least 3 feet of clearance and slow down until passing is safe.",
    source: "CA Driver's Handbook · Section 7 (Sharing the Road with Bicyclists)"
  },
  {
    id: "ca-109",
    officialSample: false,
    category: "Safe Driving & Sharing the Road",
    prompt: "You hear a siren or see flashing red lights of an approaching emergency vehicle behind you. You must:",
    choices: [
      "Stop immediately right where you are, even inside an intersection.",
      "Drive to the right edge of the road and stop until the emergency vehicle has passed (never stop in an intersection).",
      "Speed up to clear the lane ahead of the emergency vehicle."
    ],
    correctIndex: 1,
    explanation: "Yield the right-of-way by pulling immediately to the right edge of the road and stopping. If you are inside an intersection, drive through it first before pulling over.",
    source: "CA Driver's Handbook · Section 7 (Emergency Vehicles)"
  },
  {
    id: "ca-110",
    officialSample: false,
    category: "Safe Driving & Sharing the Road",
    prompt: "A school bus ahead of you stops and activates its flashing RED lights and stop arm. When are you NOT required to stop?",
    choices: [
      "When you are traveling in the opposite direction on a divided highway or a multilane highway (two or more lanes in each direction).",
      "When you do not see any children stepping off the bus.",
      "When you are late and pass slowly at 15 mph."
    ],
    correctIndex: 0,
    explanation: "You must stop from both directions for a school bus flashing red lights, EXCEPT when you are on the opposite side of a divided highway or a highway with two or more lanes in each direction.",
    source: "CA Driver's Handbook · Section 7 (School Buses)"
  },
  {
    id: "ca-111",
    officialSample: false,
    category: "Safe Driving & Sharing the Road",
    prompt: "Under normal dry driving conditions, what minimum following distance does the California Driver's Handbook recommend?",
    choices: [
      "At least 1 second.",
      "At least 3 seconds.",
      "At least 8 seconds."
    ],
    correctIndex: 1,
    explanation: "Use the 3-second rule under normal conditions, and increase to 4 or more seconds in bad weather, behind motorcycles or large trucks, or when being tailgated.",
    source: "CA Driver's Handbook · Section 8 (Space Cushion)"
  },
  {
    id: "ca-112",
    officialSample: false,
    category: "Safe Driving & Sharing the Road",
    prompt: "If your vehicle begins to hydroplane on wet pavement, you should:",
    choices: [
      "Brake hard immediately and steer sharply toward the shoulder.",
      "Gradually take your foot off the accelerator, keep the steering wheel straight, and avoid braking until traction returns.",
      "Shift into reverse and pump the gas pedal."
    ],
    correctIndex: 1,
    explanation: "Hydroplaning happens when tires ride on a layer of water. Ease off the gas, do not brake or turn sharply, and let the car slow gradually until your tires regain grip.",
    source: "CA Driver's Handbook · Section 8 (Wet Roads & Hydroplaning)"
  },
  {
    id: "ca-113",
    officialSample: false,
    category: "Safe Driving & Sharing the Road",
    prompt: "When driving in dense fog, you should use your:",
    choices: [
      "High-beam headlights.",
      "Low-beam headlights.",
      "Parking lights only."
    ],
    correctIndex: 1,
    explanation: "Always use low-beam headlights in fog, rain, or snow. High beams reflect off moisture droplets back into your eyes and reduce visibility.",
    source: "CA Driver's Handbook · Section 8 (Fog & Low Visibility)"
  },
  {
    id: "ca-114",
    officialSample: false,
    category: "Safe Driving & Sharing the Road",
    prompt: "In California, when weather requires you to use your windshield wipers continuously, you are legally required to:",
    choices: [
      "Turn on your hazard flashers.",
      "Turn on your headlights.",
      "Drive only in the far left lane."
    ],
    correctIndex: 1,
    explanation: "California's 'Wipers On, Lights On' law requires headlights whenever windshield wipers are in continuous use due to rain, mist, snow, or fog.",
    source: "CA Driver's Handbook · Section 8 (Headlights)"
  },
  {
    id: "ca-115",
    officialSample: false,
    category: "Safe Driving & Sharing the Road",
    prompt: "You must turn on your headlights from:",
    choices: [
      "30 minutes after sunset until 30 minutes before sunrise (and whenever you cannot clearly see 1,000 feet ahead).",
      "1 hour after sunset until 1 hour before sunrise.",
      "Midnight until 5:00 a.m. only."
    ],
    correctIndex: 0,
    explanation: "Turn on your headlights 30 minutes after sunset until 30 minutes before sunrise, whenever visibility is less than 1,000 feet, or when wipers are in continuous use.",
    source: "CA Driver's Handbook · Section 8 (Using Headlights)"
  },
  {
    id: "ca-116",
    officialSample: false,
    category: "Safe Driving & Sharing the Road",
    prompt: "When following behind another vehicle at night, you must dim your high-beam headlights within ____ feet.",
    choices: [
      "100",
      "300",
      "600"
    ],
    correctIndex: 1,
    explanation: "Switch from high beams to low beams within 300 feet when following another vehicle (and within 500 feet of an oncoming vehicle).",
    source: "CA Driver's Handbook · Section 8 (Using Headlights)"
  },
  {
    id: "ca-117",
    officialSample: false,
    category: "Safe Driving & Sharing the Road",
    prompt: "If an oncoming vehicle at night has its bright high-beam headlights on and blinds you, you should:",
    choices: [
      "Look straight into the oncoming headlights to judge their lane.",
      "Flash your high beams continuously until they dim theirs.",
      "Look toward the right edge of your lane until the vehicle passes."
    ],
    correctIndex: 2,
    explanation: "Avoid staring into bright oncoming lights. Glance toward the white line along the right edge of your lane to keep your vehicle on track until the glare passes.",
    source: "CA Driver's Handbook · Section 8 (Night Driving)"
  },
  {
    id: "ca-118",
    officialSample: true,
    category: "Safe Driving & Sharing the Road",
    prompt: "You are driving on the freeway. The vehicle in front of you is a large truck. You should drive:",
    choices: [
      "Closely behind the truck in bad weather because the driver can see farther ahead.",
      "Farther behind the truck than you would for a passenger vehicle.",
      "No more than one car length behind the truck so the driver can see you."
    ],
    correctIndex: 1,
    explanation: "Following too closely behind a large truck blocks your view of traffic ahead and puts you directly in the truck driver's rear blind spot.",
    source: "Official CA DMV Sample Test 5 · Handbook Section 7"
  },
  {
    id: "ca-119",
    officialSample: false,
    category: "Safe Driving & Sharing the Road",
    prompt: "When driving in a traffic lane next to a row of parked cars, you should watch especially for:",
    choices: [
      "Car doors opening suddenly and vehicles pulling out without warning.",
      "Parking meters expiring.",
      "Cars parked facing uphill."
    ],
    correctIndex: 0,
    explanation: "Leave extra space next to parked vehicles and scan for brake lights, exhaust, front wheels turning, and people opening doors into traffic.",
    source: "CA Driver's Handbook · Section 8 (City Driving)"
  },
  {
    id: "ca-120",
    officialSample: false,
    category: "Safe Driving & Sharing the Road",
    prompt: "If your rear wheels begin to skid on a slippery surface, you should:",
    choices: [
      "Steer in the direction you want the front of the vehicle to go (into the skid) and ease off the gas.",
      "Slam on the brakes and turn the wheel away from the skid.",
      "Accelerate quickly to straighten the car."
    ],
    correctIndex: 0,
    explanation: "If you begin to skid, ease off the accelerator, stop braking, and steer smoothly in the direction you want the vehicle to travel.",
    source: "CA Driver's Handbook · Section 8 (Skids)"
  },
  {
    id: "ca-121",
    officialSample: false,
    category: "Safe Driving & Sharing the Road",
    prompt: "If a tire suddenly blows out while you are driving, you should:",
    choices: [
      "Slam on the brakes immediately to stop as quickly as possible.",
      "Hold the steering wheel tightly, keep the vehicle straight, gradually ease off the gas, and pull safely off the road.",
      "Turn sharply toward the nearest lane."
    ],
    correctIndex: 1,
    explanation: "Grip the steering wheel firmly, do NOT brake hard, slowly release the accelerator to let the vehicle decelerate, and brake gently once you have control to pull off safely.",
    source: "CA Driver's Handbook · Section 8 (Tire Blowout)"
  },
  {
    id: "ca-122",
    officialSample: false,
    category: "Safe Driving & Sharing the Road",
    prompt: "When you are driving on a narrow mountain road and cannot see at least 200 feet ahead around a blind curve, you should:",
    choices: [
      "Sound your horn to warn oncoming vehicles.",
      "Move toward the center line for a better view.",
      "Turn on your hazard lights and speed up."
    ],
    correctIndex: 0,
    explanation: "On narrow mountain roads where your view is blocked for less than 200 feet ahead, sound your horn to alert oncoming drivers.",
    source: "CA Driver's Handbook · Section 8 (Mountain Driving)"
  },
  {
    id: "ca-123",
    officialSample: false,
    category: "Rules of the Road",
    prompt: "What is California's child safety seat law for children under 2 years of age?",
    choices: [
      "They must ride in a rear-facing car seat unless they weigh 40 or more pounds OR are at least 3 feet 4 inches (40 inches) tall.",
      "They may ride forward-facing in the front seat as long as the airbag is on.",
      "They may use a regular lap belt if held by an adult."
    ],
    correctIndex: 0,
    explanation: "Children under 2 years old must ride in a rear-facing child safety seat unless they weigh 40+ lbs or are 40+ inches tall — and never place a rear-facing seat in front of an active passenger airbag.",
    source: "CA Driver's Handbook · Section 5 (Child Restraint Systems)"
  },
  {
    id: "ca-124",
    officialSample: false,
    category: "Rules of the Road",
    prompt: "In California, children under what age (or under what height) must be secured in a car seat or booster seat in the back seat?",
    choices: [
      "Under age 5 or under 4 feet tall.",
      "Under age 8 or under 4 feet 9 inches tall.",
      "Under age 10 or under 5 feet tall."
    ],
    correctIndex: 1,
    explanation: "Children under 8 years old (or less than 4 feet 9 inches tall) must be properly secured in a car seat or booster seat in the back seat.",
    source: "CA Driver's Handbook · Section 5 (Child Restraint Systems)"
  },
  {
    id: "ca-125",
    officialSample: false,
    category: "Rules of the Road",
    prompt: "When is it legal to leave a child age 6 or younger unattended inside a motor vehicle?",
    choices: [
      "For up to 10 minutes if the windows are cracked open.",
      "Only if the child is under the supervision of a person who is at least 12 years old.",
      "Whenever the engine is turned off and the doors are locked."
    ],
    correctIndex: 1,
    explanation: "California law makes it illegal to leave a child age 6 or younger unattended in a vehicle unless supervised by someone age 12 or older, especially if conditions present a significant health/safety risk or keys are in the ignition.",
    source: "CA Driver's Handbook · Section 8 (Child Safety in Vehicles)"
  },
  {
    id: "ca-126",
    officialSample: false,
    category: "Rules of the Road",
    prompt: "Is it legal to smoke a cigarette, pipe, or cigar inside a vehicle when a minor under age 18 is present?",
    choices: [
      "Yes, if the windows are rolled down.",
      "No, it is always illegal even if the vehicle is parked or the windows are open.",
      "Yes, if the driver is the minor's parent."
    ],
    correctIndex: 1,
    explanation: "It is strictly illegal in California to smoke in any vehicle whenever a minor under 18 is present, whether the vehicle is moving or stopped.",
    source: "CA Driver's Handbook · Section 8 (Smoking in Vehicles)"
  },
  {
    id: "ca-127",
    officialSample: false,
    category: "Rules of the Road",
    prompt: "For your safety, how much space should be between your chest and the steering wheel airbag?",
    choices: [
      "At least 10 inches.",
      "No more than 4 inches.",
      "About 2 inches."
    ],
    correctIndex: 0,
    explanation: "Sit with at least 10 inches between your breastbone and the center of the steering wheel to reduce injury risk if the airbag deploys.",
    source: "CA Driver's Handbook · Section 5 (Airbags & Seating)"
  },
  {
    id: "ca-128",
    officialSample: false,
    category: "Rules of the Road",
    prompt: "Where is the recommended hand placement on the steering wheel according to the California Driver's Handbook?",
    choices: [
      "9 and 3 o'clock (or 8 and 4 o'clock).",
      "12 and 6 o'clock.",
      "One hand resting on top at 12 o'clock."
    ],
    correctIndex: 0,
    explanation: "Place your hands at 9 and 3 o'clock (or 8 and 4 o'clock) on the outside of the wheel to maintain control and keep your arms clear if the airbag deploys.",
    source: "CA Driver's Handbook · Section 5 (Steering Wheel Control)"
  },
  {
    id: "ca-129",
    officialSample: false,
    category: "Rules of the Road",
    prompt: "If you move to a new home address, you must notify the California DMV within:",
    choices: [
      "5 days.",
      "10 days.",
      "30 days."
    ],
    correctIndex: 1,
    explanation: "California law requires notifying the DMV within 10 days of changing your residential or mailing address.",
    source: "CA Driver's Handbook · Section 4 (Change of Address)"
  },

  // =========================================================================
  // PART 6: TEEN PROVISIONAL PERMIT, ALCOHOL/DRUGS & DMV PENALTIES
  // =========================================================================
  {
    id: "ca-130",
    officialSample: false,
    category: "Teen Permit & Alcohol/Drugs",
    prompt: "How long must a minor under 18 hold a California instruction permit before taking the behind-the-wheel driving test?",
    choices: [
      "At least 3 months.",
      "At least 6 months.",
      "At least 12 months."
    ],
    correctIndex: 1,
    explanation: "Minors under 18 must hold their instruction permit for at least 6 months (and complete driver training and 50 hours of supervised practice) before taking the road test.",
    source: "CA Driver's Handbook · Section 2 (Provisional Permit)"
  },
  {
    id: "ca-131",
    officialSample: false,
    category: "Teen Permit & Alcohol/Drugs",
    prompt: "How many hours of supervised driving practice must a minor under 18 complete before applying for a provisional driver's license?",
    choices: [
      "25 hours, including 5 hours at night.",
      "50 hours, including at least 10 hours at night.",
      "100 hours, including 20 hours on freeways."
    ],
    correctIndex: 1,
    explanation: "Teens under 18 must complete 50 hours of supervised driving practice (at least 10 hours at night) with a CA-licensed parent, guardian, driving instructor, or adult age 25+.",
    source: "CA Driver's Handbook · Section 2 (Provisional Permit)"
  },
  {
    id: "ca-132",
    officialSample: false,
    category: "Teen Permit & Alcohol/Drugs",
    prompt: "Who may legally supervise a minor practicing with a California instruction permit?",
    choices: [
      "Any licensed driver age 18 or older.",
      "A California-licensed parent, guardian, spouse, driving instructor, or licensed adult age 25 or older seated close enough to take control.",
      "Any friend with a provisional license."
    ],
    correctIndex: 1,
    explanation: "While holding a minor instruction permit, you must be accompanied by a CA-licensed parent, guardian, spouse, certified driving instructor, or adult age 25+ seated next to you.",
    source: "CA Driver's Handbook · Section 2 (Instruction Permit Rules)"
  },
  {
    id: "ca-133",
    officialSample: false,
    category: "Teen Permit & Alcohol/Drugs",
    prompt: "During the first 12 months of holding a provisional driver's license (under age 18), you may NOT transport passengers under age 20 unless:",
    choices: [
      "The passengers are wearing seat belts.",
      "A CA-licensed parent, guardian, driving instructor, or adult age 25 or older is riding with you (or you have a valid written exception).",
      "You are driving during daylight hours."
    ],
    correctIndex: 1,
    explanation: "For the first 12 months (or until age 18), provisional drivers cannot carry passengers under 20 years old unless accompanied by a licensed parent, guardian, instructor, or adult 25+.",
    source: "CA Driver's Handbook · Section 2 (Provisional Restrictions)"
  },
  {
    id: "ca-134",
    officialSample: false,
    category: "Teen Permit & Alcohol/Drugs",
    prompt: "What is California's cell phone law for drivers UNDER 18 years old?",
    choices: [
      "They may use a cell phone only in hands-free mode.",
      "They may not use a cell phone or wireless device at all while driving — not even hands-free — except to call for an emergency.",
      "They may text only while stopped at a red traffic light."
    ],
    correctIndex: 1,
    explanation: "Drivers under 18 are strictly prohibited from using any cell phone or electronic wireless device while driving, even with hands-free technology, except for emergency calls.",
    source: "CA Driver's Handbook · Section 8 (Cell Phones & Texting)"
  },
  {
    id: "ca-135",
    officialSample: false,
    category: "Teen Permit & Alcohol/Drugs",
    prompt: "Under California's Zero Tolerance law, what is the Blood Alcohol Concentration (BAC) threshold at or above which it is illegal for a driver UNDER 21 years old to drive?",
    choices: [
      "0.01% or higher.",
      "0.04% or higher.",
      "0.08% or higher."
    ],
    correctIndex: 0,
    explanation: "California's Zero Tolerance law makes it illegal for anyone under 21 (or anyone of any age on DUI probation) to drive with a BAC of 0.01% or higher.",
    source: "CA Driver's Handbook · Section 9 (Alcohol & Drugs)"
  },
  {
    id: "ca-136",
    officialSample: false,
    category: "Teen Permit & Alcohol/Drugs",
    prompt: "For a regular Class C driver age 21 or older (not on DUI probation), what is the legal Blood Alcohol Concentration (BAC) limit at or above which it is illegal to drive?",
    choices: [
      "0.05% or higher.",
      "0.08% or higher.",
      "0.10% or higher."
    ],
    correctIndex: 1,
    explanation: "It is illegal for drivers 21 and older to drive with a BAC of 0.08% or higher (0.04% for commercial drivers or drivers carrying passengers for hire). You can also be arrested below 0.08% if impaired.",
    source: "CA Driver's Handbook · Section 9 (Alcohol & Drugs)"
  },
  {
    id: "ca-137",
    officialSample: false,
    category: "Teen Permit & Alcohol/Drugs",
    prompt: "When you drive in California, you automatically agree to take a breath or blood test if lawfully arrested for DUI. This is known as the:",
    choices: [
      "Basic Speed Law.",
      "Implied Consent Law.",
      "Financial Responsibility Law."
    ],
    correctIndex: 1,
    explanation: "Under California's Implied Consent Law, driving in California means you agree to a chemical test for alcohol/drugs if arrested for DUI. Refusing results in automatic license suspension.",
    source: "CA Driver's Handbook · Section 9 (Admin Per Se / Implied Consent)"
  },
  {
    id: "ca-138",
    officialSample: false,
    category: "Teen Permit & Alcohol/Drugs",
    prompt: "Which of the following is true about driving after using cannabis (marijuana) or prescription medications?",
    choices: [
      "Legal cannabis is exempt from California DUI laws.",
      "It is illegal to drive while impaired by any drug — including cannabis, prescription drugs, or over-the-counter medications.",
      "Only illegal street drugs can result in a DUI arrest."
    ],
    correctIndex: 1,
    explanation: "Driving under the influence of ANY substance that impairs your ability to drive safely — including alcohol, cannabis, prescription medicines, or cold medicine — is illegal in California.",
    source: "CA Driver's Handbook · Section 9 (Alcohol & Drugs)"
  },
  {
    id: "ca-139",
    officialSample: false,
    category: "Teen Permit & Alcohol/Drugs",
    prompt: "Where must an opened container of alcohol (or unsealed cannabis container) be kept in a passenger vehicle if it is transported at all?",
    choices: [
      "In the glove compartment.",
      "In the trunk, or in an area not normally occupied by the driver or passengers.",
      "Under the front passenger seat."
    ],
    correctIndex: 1,
    explanation: "Keeping an open container of alcohol or unsealed cannabis inside the passenger area (including the glove box) is illegal. It must be in the trunk or an area inaccessible to occupants. (Drivers under 21 may not carry alcohol at all unless accompanied by a parent/guardian or for authorized employment.)",
    source: "CA Driver's Handbook · Section 9 (Open Container Laws)"
  },
  {
    id: "ca-140",
    officialSample: false,
    category: "Teen Permit & Alcohol/Drugs",
    prompt: "Under California's Negligent Operator Treatment System (NOTS), the DMV may suspend or place your license on probation if you accumulate:",
    choices: [
      "4 points in 12 months (or 6 in 24 months, or 8 in 36 months).",
      "10 points in 12 months.",
      "2 points in 36 months."
    ],
    correctIndex: 0,
    explanation: "Accumulating 4 points in 12 months, 6 points in 24 months, or 8 points in 36 months classifies a driver as a negligent operator and triggers DMV probation or suspension.",
    source: "CA Driver's Handbook · Section 12 (Driver Safety & Points)"
  },
  {
    id: "ca-141",
    officialSample: false,
    category: "Teen Permit & Alcohol/Drugs",
    prompt: "For a minor holding a provisional license (under 18), what happens if you receive 2 negligent operator points within 12 months?",
    choices: [
      "Nothing happens until you reach 4 points.",
      "Your driving privilege is restricted for 30 days (you must drive with a parent or licensed adult 25+).",
      "Your license is automatically revoked until age 21."
    ],
    correctIndex: 1,
    explanation: "Provisional drivers face stricter penalties: 2 points in 12 months triggers a 30-day restriction; 3 points in 12 months triggers a 6-month suspension and 1-year probation.",
    source: "CA Driver's Handbook · Section 2 (Provisional Sanctions)"
  },
  {
    id: "ca-142",
    officialSample: false,
    category: "Teen Permit & Alcohol/Drugs",
    prompt: "If you are convicted of a DUI, how long does the conviction stay on your California driving record for DMV point and repeat-offense purposes?",
    choices: [
      "3 years.",
      "5 years.",
      "10 years."
    ],
    correctIndex: 2,
    explanation: "A DUI conviction remains on your driving record for 10 years, and repeat offenses within that 10-year period carry much harsher penalties.",
    source: "CA Driver's Handbook · Section 9 (DUI Convictions)"
  },
  {
    id: "ca-143",
    officialSample: false,
    category: "Rules of the Road",
    prompt: "If you are pulled over by a law enforcement officer, what should you do?",
    choices: [
      "Exit your vehicle immediately and walk back to the patrol car.",
      "Signal, pull safely to the right shoulder, turn off your radio, roll down your window, keep your hands in clear view, and stay inside unless directed otherwise.",
      "Reach quickly into the glove box before the officer approaches."
    ],
    correctIndex: 1,
    explanation: "Signal right, pull completely onto the right shoulder, turn off your radio, roll down your window, keep your hands in clear view, and remain inside your vehicle unless directed to get out by the officer.",
    source: "CA Driver's Handbook · Section 8 (Traffic Stops)"
  },
  {
    id: "ca-144",
    officialSample: false,
    category: "Rules of the Road",
    prompt: "Which documents must you carry in your vehicle whenever you drive in California?",
    choices: [
      "Your driver's license (or permit), vehicle registration card, and proof of financial responsibility (insurance).",
      "Your birth certificate and vehicle title (pink slip).",
      "Only your driver's license."
    ],
    correctIndex: 0,
    explanation: "California drivers must carry their valid license/permit, current vehicle registration, and proof of auto liability insurance whenever driving.",
    source: "CA Driver's Handbook · Section 10 (Financial Responsibility)"
  },
  {
    id: "ca-145",
    officialSample: false,
    category: "Safe Driving & Sharing the Road",
    prompt: "When driving near a light rail vehicle (trolley/train) sharing city streets, you should remember that:",
    choices: [
      "Light rail trains can stop quickly like passenger cars.",
      "Light rail trains are very quiet, move faster than they appear, and take a long distance to stop — always yield to them.",
      "You may legally turn left in front of an approaching light rail train if you signal."
    ],
    correctIndex: 1,
    explanation: "Light rail trains cannot swerve and require long stopping distances. Never turn in front of an approaching train or stop on the tracks.",
    source: "CA Driver's Handbook · Section 7 (Light Rail Vehicles)"
  },
  {
    id: "ca-146",
    officialSample: false,
    category: "Safe Driving & Sharing the Road",
    prompt: "If you are convicted of driving at an excessive speed or participating in a street race / exhibition of speed (sideshow), the court or law enforcement may:",
    choices: [
      "Only issue a written warning for a first offense.",
      "Impound your vehicle, suspend your license, and impose heavy fines and jail time.",
      "Add zero points to your driving record."
    ],
    correctIndex: 1,
    explanation: "Street racing, exhibitions of speed, and sideshows are serious offenses in California carrying 2 NOTS points, vehicle impoundment, license suspension, steep fines, and potential jail time.",
    source: "CA Driver's Handbook · Section 12 & Current CA Law"
  },
  {
    id: "ca-147",
    officialSample: false,
    category: "Right-of-Way & Turns",
    prompt: "When making a left turn from a two-way street onto a multilane two-way street, into which lane should you complete your turn?",
    choices: [
      "The left lane closest to the middle of the street going in your direction.",
      "Only the far right lane closest to the curb.",
      "The center two-way left turn lane."
    ],
    correctIndex: 0,
    explanation: "When turning left from a two-way street onto a two-way street, start in the left lane closest to the middle of the street and end the turn in the left lane closest to the middle of the street going in your direction to reduce collision risk.",
    source: "CA Driver's Handbook · Section 6 (Left Turns)"
  },
  {
    id: "ca-148",
    officialSample: false,
    category: "Parking & Speed Limits",
    prompt: "What does a single broken WHITE line between lanes of traffic mean?",
    choices: [
      "Traffic on both sides moves in opposite directions.",
      "Traffic moves in the same direction, and you may change lanes when safe.",
      "Changing lanes is strictly prohibited."
    ],
    correctIndex: 1,
    explanation: "White lines separate traffic moving in the same direction. Broken white lines mean you may cross them to change lanes when safe.",
    source: "CA Driver's Handbook · Section 6 (Lane Markings)"
  },
  {
    id: "ca-149",
    officialSample: false,
    bankRef: "CV-26-149",
    category: "Signs & Signals",
    prompt: "What does a solid WHITE line between lanes of traffic mean?",
    choices: [
      "Stay in your lane unless a special situation requires you to change lanes.",
      "Two-way traffic is separated by this line.",
      "Passing on the shoulder is permitted."
    ],
    correctIndex: 0,
    explanation: "Solid white lines mark traffic lanes moving in the same direction and discourage lane changes (for example, near intersections or freeway merges). Double solid white lines prohibit lane changes altogether.",
    source: "CA Driver's Handbook · Section 6 (Lane Markings)"
  },
  {
    id: "ca-150",
    officialSample: false,
    category: "Safe Driving & Sharing the Road",
    prompt: "If you see a pedestrian or bicyclist crossing at an intersection while you are making a right turn on a green light, you must:",
    choices: [
      "Sound your horn and turn before they reach the center of the street.",
      "Yield the right-of-way and wait until the pedestrian or bicyclist is safely out of your path.",
      "Turn into the far left lane to get around them."
    ],
    correctIndex: 1,
    explanation: "Even on a green light, turning drivers must always yield to pedestrians in crosswalks and bicyclists riding straight through the intersection.",
    source: "CA Driver's Handbook · Section 7 (Right-of-Way)"
  }
];
