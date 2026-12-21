/* ==========================================================================
   California DMV Road Signs & Official Handbook Illustrations
   Copyright (c) 2026 bciuca
   SPDX-License-Identifier: CC-BY-NC-SA-4.0 OR LicenseRef-Commercial
   Dual-licensed: Non-commercial use under CC BY-NC-SA 4.0 (see LICENSE).
   Commercial/business use (including driving schools) requires a separate paid license.
   - 25 Road Signs: Official public-domain FHWA / MUTCD vector SVGs (assets/signs/)
   - 6 Driving Diagrams: Extracted directly from the official California Driver's
     Handbook PDF (assets/diagrams/) — CA DMV, CC BY-NC 4.0 (see THIRD_PARTY_LICENSES.md)
   - Zero custom hand-drawn SVGs.
   ========================================================================== */

(function () {
  "use strict";

  function signImg(path) {
    return `<img src="${path}" alt="Official California DMV diagram" data-asset-set="mutcd-dl600-v7" loading="eager" decoding="async">`;
  }

  window.DMV_SIGNS = {
    // Official Public-Domain FHWA / MUTCD Road Signs
    stop: signImg("assets/signs/stop.svg"),
    yield: signImg("assets/signs/yield.svg"),
    do_not_enter: signImg("assets/signs/do_not_enter.svg"),
    wrong_way: signImg("assets/signs/wrong_way.svg"),
    no_u_turn: signImg("assets/signs/no_u_turn.svg"),
    no_left_turn: signImg("assets/signs/no_left_turn.svg"),
    no_right_turn: signImg("assets/signs/no_right_turn.svg"),
    one_way: signImg("assets/signs/one_way.svg"),
    keep_right: signImg("assets/signs/keep_right.svg"),
    railroad_ahead: signImg("assets/signs/railroad_ahead.svg"),
    school_zone: signImg("assets/signs/school_zone.svg"),
    pedestrian_crossing: signImg("assets/signs/pedestrian_crossing.svg"),
    merge: signImg("assets/signs/merge.svg"),
    divided_highway_begins: signImg("assets/signs/divided_highway_begins.svg"),
    divided_highway_ends: signImg("assets/signs/divided_highway_ends.svg"),
    slippery_when_wet: signImg("assets/signs/slippery_when_wet.svg"),
    winding_road: signImg("assets/signs/winding_road.svg"),
    signal_ahead: signImg("assets/signs/signal_ahead.svg"),
    two_way_traffic: signImg("assets/signs/two_way_traffic.svg"),
    right_lane_ends: signImg("assets/signs/right_lane_ends.svg"),
    no_passing_zone: signImg("assets/signs/no_passing_zone.svg"),
    road_work_ahead: signImg("assets/signs/road_work_ahead.svg"),
    crossroad: signImg("assets/signs/crossroad.svg"),
    t_intersection: signImg("assets/signs/t_intersection.svg"),
    bicycle_crossing: signImg("assets/signs/bicycle_crossing.svg"),

    // Official California Driver's Handbook Illustrations (extracted from DL 600 PDF)
    hand_signal_right: signImg("assets/diagrams/hand_signal_right.png"),
    hand_signal_stop: signImg("assets/diagrams/hand_signal_stop.png"),
    center_left_turn_lane: signImg("assets/diagrams/center_left_turn_lane.png"),
    colored_curbs: signImg("assets/diagrams/colored_curbs.png"),
    disabled_parking: signImg("assets/diagrams/disabled_parking.png"),
    crosshatched_parking: signImg("assets/diagrams/crosshatched_parking.png")
  };
})();
