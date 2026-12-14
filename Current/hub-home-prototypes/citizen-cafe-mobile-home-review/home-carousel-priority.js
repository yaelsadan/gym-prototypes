/* Shared decision logic for the mobile home carousel. Times are ISO strings or Dates. */
(function (root, factory) {
  const api = factory();
  if (typeof module === "object" && module.exports) module.exports = api;
  else root.HomeCarouselPriority = api;
})(typeof globalThis !== "undefined" ? globalThis : this, function () {
  "use strict";

  const ORDER = ["gym", "cafe", "circles"];
  const MINUTE = 60 * 1000;

  function timestamp(value) {
    return value instanceof Date ? value.getTime() : new Date(value).getTime();
  }

  function starts(event) { return timestamp(event.start); }
  function ends(event) {
    if (event.end != null) return timestamp(event.end);
    return starts(event) + (event.durationMinutes || 0) * MINUTE;
  }

  function nearest(events, predicate, time) {
    return events.filter(predicate).sort((a, b) =>
      time == null ? starts(a) - starts(b) :
        Math.abs(starts(a) - time) - Math.abs(starts(b) - time) || starts(a) - starts(b))[0] || null;
  }

  function sameLocalDay(a, b) {
    return a.getFullYear() === b.getFullYear() &&
      a.getMonth() === b.getMonth() && a.getDate() === b.getDate();
  }

  function decide({ now = new Date(), gym = [], cafe = [], circles = [] } = {}) {
    const current = now instanceof Date ? now : new Date(now);
    const time = current.getTime();
    const upcoming = event => starts(event) > time;
    const live = event => starts(event) <= time && time < ends(event);
    const gymLive = gym.some(live);
    const gymSoon = gym.some(event => upcoming(event) && starts(event) - time <= 10 * MINUTE);
    const cafeLive = cafe.some(live);
    // Circles remain imminent for 30 minutes after their start even if the event itself is shorter.
    const imminentCircle = nearest(circles, event =>
      starts(event) - 15 * MINUTE <= time && time <= starts(event) + 30 * MINUTE, time);
    const circleToday = nearest(circles, event =>
      upcoming(event) && starts(event) - time > 15 * MINUTE &&
      sameLocalDay(new Date(starts(event)), current));
    const nextCircle = nearest(circles, upcoming);

    let focus, reason;
    if (imminentCircle) { focus = "circles"; reason = "circle-imminent"; }
    else if (gymLive || gymSoon) { focus = "gym"; reason = gymLive ? "gym-live" : "gym-soon"; }
    else if (cafeLive) { focus = "cafe"; reason = "cafe-live"; }
    else {
      const schedule = [
        ...gym.filter(upcoming).map(event => ({ type: "gym", event })),
        ...cafe.filter(upcoming).map(event => ({ type: "cafe", event })),
        ...circles.filter(upcoming).map(event => ({ type: "circles", event }))
      ].sort((a, b) => starts(a.event) - starts(b.event) ||
        ORDER.indexOf(a.type) - ORDER.indexOf(b.type));
      focus = schedule[0]?.type || "gym";
      reason = schedule.length ? "nearest-upcoming" : "no-sessions";
    }

    let nudge = null;
    if (!imminentCircle && circleToday && focus === "gym" && (gymLive || gymSoon)) nudge = "circles";
    else if (!imminentCircle && circleToday && focus === "cafe" && cafeLive) nudge = "circles";
    else if (focus === "gym" && (gymLive || gymSoon) && cafeLive) nudge = "cafe";

    // In a three-card loop either neighbor is a single swipe away.
    const direction = nudge ?
      (ORDER[(ORDER.indexOf(focus) + 1) % ORDER.length] === nudge ? "right" : "left") : null;
    return { focus, reason, nudge, direction,
      circle: imminentCircle || nextCircle || null,
      order: ORDER.map((_, i) => ORDER[(ORDER.indexOf(focus) + i) % ORDER.length]) };
  }

  return { decide, ORDER };
});
