/* ==========================================================================
   Minor practice coverage and fair question rotation
   Copyright (c) 2026 bciuca
   SPDX-License-Identifier: CC-BY-NC-SA-4.0 OR LicenseRef-Commercial
   The historical subject labels are editorial study targets, not a current
   DMV exam blueprint. See content-audit/SUBJECT_COVERAGE.md.
   ========================================================================== */

(function () {
  "use strict";

  // IDs mirror the handbook-verified subject crosswalk. Pools may overlap;
  // matching assigns each selected question to exactly one exam slot.
  const SUBJECTS = [
    {"code": "H01", "name": "Accident responsibility", "questionIds": ["ca-008", "ca-014", "ca-180", "ca-198", "ca-199", "ca-200", "ca-201", "ca-282", "ca-315"]},
    {"code": "H02", "name": "Driving in inclement weather", "questionIds": ["ca-015", "ca-112", "ca-113", "ca-115", "ca-120", "ca-152", "ca-153", "ca-154", "ca-156", "ca-157", "ca-158", "ca-159", "ca-160", "ca-167", "ca-248", "ca-249", "ca-250", "ca-252", "ca-272", "ca-289", "ca-290", "ca-291", "ca-304"]},
    {"code": "H03", "name": "Driving on freeways", "questionIds": ["ca-004", "ca-104", "ca-161", "ca-163", "ca-183", "ca-186", "ca-187", "ca-229", "ca-230", "ca-303", "ca-308"]},
    {"code": "H04", "name": "Driving under the influence", "questionIds": ["ca-135", "ca-136", "ca-137", "ca-138", "ca-139", "ca-142", "ca-205", "ca-207", "ca-208", "ca-284", "ca-285", "ca-298"]},
    {"code": "H05", "name": "Driving with special vehicles", "questionIds": ["ca-028", "ca-145", "ca-173", "ca-174", "ca-175", "ca-176", "ca-183", "ca-184", "ca-215", "ca-216", "ca-239", "ca-240", "ca-241", "ca-268", "ca-269", "ca-302", "ca-309", "ca-312"]},
    {"code": "H06", "name": "Improving traffic flow", "questionIds": ["ca-032", "ca-101", "ca-188", "ca-194", "ca-197", "ca-275"]},
    {"code": "H07", "name": "Lane markings", "questionIds": ["ca-018", "ca-036", "ca-072", "ca-098", "ca-105", "ca-148", "ca-186", "ca-187", "ca-244", "ca-294", "ca-306"]},
    {"code": "H08", "name": "Lane usage", "questionIds": ["ca-001", "ca-013", "ca-027", "ca-028", "ca-106", "ca-108", "ca-147", "ca-176", "ca-182", "ca-183", "ca-190", "ca-229", "ca-230", "ca-235", "ca-275", "ca-292", "ca-293", "ca-309"]},
    {"code": "H09", "name": "Mandatory questions (BAC & vehicle sale)", "questionIds": ["ca-017", "ca-135", "ca-136"]},
    {"code": "H10", "name": "Parking (general)", "questionIds": ["ca-003", "ca-016", "ca-021", "ca-043", "ca-044", "ca-066", "ca-080", "ca-081", "ca-082", "ca-084", "ca-085", "ca-307"]},
    {"code": "H11", "name": "Parking on hills", "questionIds": ["ca-011", "ca-086", "ca-087"]},
    {"code": "H12", "name": "Railroad crossings", "questionIds": ["ca-002", "ca-030", "ca-055", "ca-145", "ca-165", "ca-166", "ca-184", "ca-196", "ca-270", "ca-273"]},
    {"code": "H13", "name": "Right-of-way", "questionIds": ["ca-023", "ca-025", "ca-034", "ca-048", "ca-093", "ca-094", "ca-095", "ca-097", "ca-100", "ca-102", "ca-103", "ca-109", "ca-110", "ca-150", "ca-170", "ca-171", "ca-178", "ca-181", "ca-185", "ca-233", "ca-279", "ca-295", "ca-296"]},
    {"code": "H14", "name": "Road hazards", "questionIds": ["ca-061", "ca-112", "ca-120", "ca-121", "ca-151", "ca-152", "ca-153", "ca-154", "ca-155", "ca-156", "ca-157", "ca-158", "ca-159", "ca-160", "ca-161", "ca-163", "ca-165", "ca-166", "ca-167", "ca-168", "ca-197", "ca-211", "ca-212", "ca-213", "ca-215", "ca-216", "ca-227", "ca-249", "ca-250", "ca-254", "ca-269", "ca-271", "ca-272", "ca-293", "ca-294"]},
    {"code": "H15", "name": "Safe driving practices", "questionIds": ["ca-006", "ca-022", "ca-031", "ca-037", "ca-040", "ca-042", "ca-111", "ca-115", "ca-117", "ca-122", "ca-125", "ca-126", "ca-128", "ca-168", "ca-188", "ca-191", "ca-192", "ca-194", "ca-211", "ca-212", "ca-213", "ca-215", "ca-216", "ca-221", "ca-222", "ca-223", "ca-247", "ca-248", "ca-252", "ca-253", "ca-254", "ca-272", "ca-280", "ca-281", "ca-300", "ca-304"]},
    {"code": "H16", "name": "Seat belts and child restraints", "questionIds": ["ca-123", "ca-124", "ca-127", "ca-216", "ca-218", "ca-219"]},
    {"code": "H17", "name": "Sharing the roadway with others", "questionIds": ["ca-007", "ca-025", "ca-028", "ca-033", "ca-038", "ca-041", "ca-102", "ca-103", "ca-107", "ca-108", "ca-109", "ca-110", "ca-119", "ca-145", "ca-150", "ca-170", "ca-171", "ca-173", "ca-174", "ca-175", "ca-176", "ca-178", "ca-179", "ca-180", "ca-181", "ca-182", "ca-183", "ca-184", "ca-185", "ca-190", "ca-197", "ca-215", "ca-216", "ca-239", "ca-240", "ca-241", "ca-242", "ca-243", "ca-244", "ca-269", "ca-270", "ca-271", "ca-295", "ca-296", "ca-297", "ca-310", "ca-311", "ca-312", "ca-313", "ca-316", "ca-317"]},
    {"code": "H18", "name": "Space cushion (around vehicle)", "questionIds": ["ca-007", "ca-033", "ca-038", "ca-111", "ca-119", "ca-182", "ca-240", "ca-246", "ca-269", "ca-271", "ca-292", "ca-299", "ca-302"]},
    {"code": "H19", "name": "Speed and speed limits", "questionIds": ["ca-002", "ca-009", "ca-020", "ca-032", "ca-039", "ca-088", "ca-089", "ca-090", "ca-091", "ca-174", "ca-239", "ca-241", "ca-268", "ca-289", "ca-290", "ca-291", "ca-308"]},
    {"code": "H20", "name": "Traffic lights and signals", "questionIds": ["ca-073", "ca-074", "ca-075", "ca-076", "ca-077", "ca-078", "ca-079", "ca-097", "ca-103", "ca-196", "ca-233", "ca-238", "ca-265", "ca-267", "ca-277", "ca-278", "ca-281"]},
    {"code": "H21", "name": "Traffic signs", "questionIds": ["ca-047", "ca-048", "ca-049", "ca-050", "ca-051", "ca-052", "ca-053", "ca-054", "ca-055", "ca-056", "ca-057", "ca-058", "ca-059", "ca-060", "ca-061", "ca-062", "ca-063", "ca-064", "ca-065", "ca-067", "ca-068", "ca-069", "ca-070", "ca-072", "ca-239"]},
    {"code": "H22", "name": "Turns", "questionIds": ["ca-006", "ca-013", "ca-024", "ca-034", "ca-072", "ca-095", "ca-097", "ca-098", "ca-099", "ca-106", "ca-147", "ca-150", "ca-188", "ca-190", "ca-191", "ca-192", "ca-233", "ca-235", "ca-236", "ca-237", "ca-265", "ca-267", "ca-278", "ca-303", "ca-306", "ca-310"]},
    {"code": "H23", "name": "Visual scanning", "questionIds": ["ca-005", "ca-007", "ca-217", "ca-225", "ca-229", "ca-245", "ca-247", "ca-248", "ca-297", "ca-299", "ca-300"]},
    {"code": "C01", "name": "Minor permits, training, provisional limits and phone rules", "questionIds": ["ca-045", "ca-130", "ca-131", "ca-132", "ca-133", "ca-134", "ca-141", "ca-201", "ca-203", "ca-204", "ca-210", "ca-260", "ca-261", "ca-262", "ca-263", "ca-264", "ca-283", "ca-286", "ca-287", "ca-288", "ca-301", "ca-305", "ca-314"]},
    {"code": "C02", "name": "Address, vehicle ownership and registration duties", "questionIds": ["ca-017", "ca-129", "ca-256", "ca-257"]},
    {"code": "C03", "name": "Enforcement, traffic-stop rights and driver reexamination", "questionIds": ["ca-046", "ca-140", "ca-142", "ca-143", "ca-144", "ca-146", "ca-255", "ca-258", "ca-259", "ca-276"]}
  ];
  const MINOR_STRANDS = ["minor-phone", "permit-practice", "provisional-limits", "teen-responsibilities"];
  const EXTRA_HISTORICAL_SLOTS = 16;

  function shuffle(values) {
    const result = values.slice();
    for (let i = result.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [result[i], result[j]] = [result[j], result[i]];
    }
    return result;
  }

  function normalizeRotation(bank, stored) {
    const knownIds = bank.map((q) => q.id);
    const valid = new Set(knownIds);
    const replacements = window.DMV_QUESTION_REPLACEMENTS || {};
    const clean = (ids) => Array.from(new Set(ids
      .filter((id) => typeof id === "string")
      .map((id) => replacements[id] || id)
      .filter((id) => valid.has(id))));
    if (!stored || !Array.isArray(stored.knownIds) || !Array.isArray(stored.remainingIds)) {
      return { knownIds, remainingIds: shuffle(knownIds), extraOffset: Math.floor(Math.random() * 22) };
    }
    const previousIds = new Set(clean(stored.knownIds));
    const remainingIds = clean(stored.remainingIds);
    const due = new Set(remainingIds);
    const added = knownIds.filter((id) => !previousIds.has(id) && !due.has(id));
    remainingIds.push(...shuffle(added));
    return {
      knownIds,
      remainingIds,
      extraOffset: Number.isSafeInteger(stored.extraOffset) && stored.extraOffset >= 0
        ? stored.extraOffset % 22 : 0
    };
  }

  function makeSlots(bank, extraOffset) {
    const valid = new Set(bank.map((q) => q.id));
    const slotFor = (subject, ids = subject.questionIds) => ({
      code: subject.code,
      name: subject.name,
      candidates: ids.filter((id) => valid.has(id))
    });
    const historical = SUBJECTS.filter((subject) => subject.code.startsWith("H"));
    const slots = historical.map((subject) => slotFor(subject,
      subject.code === "H09" ? ["ca-017"] : subject.questionIds));
    // Preserve both components of the historical BAC / vehicle-sale category.
    slots.push(slotFor(historical.find((subject) => subject.code === "H09"), ["ca-135", "ca-136"]));
    const rotating = historical.filter((subject) => subject.code !== "H09");
    for (let i = 0; i < EXTRA_HISTORICAL_SLOTS; i++) {
      slots.push(slotFor(rotating[(extraOffset + i) % rotating.length]));
    }
    // These current-handbook requirements supplement the 23 historical labels.
    for (const strand of MINOR_STRANDS) {
      slots.push({ code: strand, name: strand, candidates: bank
        .filter((q) => q.studyStrand === strand).map((q) => q.id) });
    }
    for (const code of ["C02", "C03"]) {
      slots.push(slotFor(SUBJECTS.find((subject) => subject.code === code)));
    }
    if (historical.length !== 23 || slots.length !== 46 || slots.some((slot) => !slot.candidates.length)) {
      throw new Error("Minor practice coverage has missing subjects or question pools.");
    }
    return slots;
  }

  function matchSlots(slots, anchorId, priority) {
    const pools = slots.map((slot) => slot.candidates.slice()
      .sort((a, b) => priority.get(a) - priority.get(b)));
    const anchorSlots = shuffle(slots.map((slot, index) => index)
      .filter((index) => pools[index].includes(anchorId)));
    for (const anchorSlot of anchorSlots) {
      const owner = new Map([[anchorId, anchorSlot]]);
      const selected = new Array(slots.length);
      selected[anchorSlot] = anchorId;
      const assign = (slotIndex, visited) => {
        for (const id of pools[slotIndex]) {
          if (id === anchorId || visited.has(id)) continue;
          visited.add(id);
          const previous = owner.get(id);
          if (previous === undefined || assign(previous, visited)) {
            owner.set(id, slotIndex);
            selected[slotIndex] = id;
            return true;
          }
        }
        return false;
      };
      const order = shuffle(slots.map((slot, index) => index)
        .filter((index) => index !== anchorSlot))
        .sort((a, b) => pools[a].length - pools[b].length);
      if (order.every((index) => assign(index, new Set()))) return selected;
    }
    throw new Error("Cannot include the next due question while covering all minor-practice subjects.");
  }

  function select(bank, stored) {
    const rotation = normalizeRotation(bank, stored);
    if (!rotation.remainingIds.length) rotation.remainingIds = shuffle(rotation.knownIds);
    const due = new Set(rotation.remainingIds);
    const priorityIds = rotation.remainingIds.concat(shuffle(rotation.knownIds.filter((id) => !due.has(id))));
    const priority = new Map(priorityIds.map((id, index) => [id, index]));
    const anchorId = rotation.remainingIds[0];
    const slots = makeSlots(bank, rotation.extraOffset);
    const selected = matchSlots(slots, anchorId, priority);
    const byId = new Map(bank.map((q) => [q.id, q]));
    const questions = selected.map((id, index) => ({
      ...byId.get(id),
      coverageSubjectCode: slots[index].code,
      coverageSubjectName: slots[index].name
    }));
    const anchor = questions.find((q) => q.id === anchorId);
    const firstPass = new Map([[anchor.coverageSubjectCode, anchor]]);
    for (const q of questions.slice().sort((a, b) => priority.get(a.id) - priority.get(b.id))) {
      if (!firstPass.has(q.coverageSubjectCode)) firstPass.set(q.coverageSubjectCode, q);
    }
    const firstPassIds = new Set(Array.from(firstPass.values(), (q) => q.id));
    return {
      // The next due question is first, even if the student stops immediately.
      // A shuffled first pass covers all 23 areas plus six current-rule slots
      // before the earliest passing cutoff. The remaining 17 slots shuffle too.
      questions: [anchor,
        ...shuffle(Array.from(firstPass.values()).filter((q) => q.id !== anchorId)),
        ...shuffle(questions.filter((q) => !firstPassIds.has(q.id)))],
      rotation: { ...rotation, extraOffset: (rotation.extraOffset + EXTRA_HISTORICAL_SLOTS) % 22 }
    };
  }

  function markPresented(bank, stored, ids) {
    const rotation = normalizeRotation(bank, stored);
    const presented = new Set(ids);
    return { ...rotation, remainingIds: rotation.remainingIds.filter((id) => !presented.has(id)) };
  }

  window.DMV_MINOR_SELECTION = { select, markPresented, normalizeRotation, subjects: SUBJECTS };
})();
