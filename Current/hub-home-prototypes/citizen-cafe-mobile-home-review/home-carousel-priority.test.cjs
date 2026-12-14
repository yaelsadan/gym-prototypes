const assert = require("node:assert/strict");
const { decide } = require("./home-carousel-priority.js");

const now = new Date("2026-12-14T12:00:00+02:00");
const minutes = n => new Date(now.getTime() + n * 60000);
const event = (offset, duration = 60) => ({ start: minutes(offset), end: minutes(offset + duration) });
const choose = schedule => decide({ now, ...schedule });

assert.equal(choose({ circles: [event(15)], gym: [event(-5)] }).focus, "circles");
assert.equal(choose({ circles: [event(-30)], gym: [event(-5)] }).focus, "circles");
assert.equal(choose({ circles: [event(-31)], gym: [event(-5)] }).focus, "gym");
assert.equal(choose({ circles: [event(-20), event(10)] }).circle.start.getTime(), minutes(10).getTime());
assert.deepEqual(choose({ gym: [event(10)], cafe: [event(-5)] }), {
  focus: "gym", reason: "gym-soon", nudge: "cafe", direction: "right",
  circle: null, order: ["gym", "cafe", "circles"]
});
assert.equal(choose({ gym: [event(11)], cafe: [event(-5)] }).focus, "cafe");
assert.deepEqual(choose({ gym: [event(-5)], cafe: [event(-5)], circles: [event(120)] }).nudge, "circles");
assert.equal(choose({ gym: [event(-5)], circles: [event(120)] }).direction, "left");
assert.equal(choose({ cafe: [event(-5)], circles: [event(120)] }).direction, "right");
assert.equal(choose({ circles: [event(6 * 24 * 60)] }).focus, "circles");
assert.equal(choose({ cafe: [event(60)], circles: [event(120)] }).focus, "cafe");
assert.equal(choose({ gym: [event(120)], circles: [event(60)] }).focus, "circles");
assert.equal(choose({ cafe: [event(60)], circles: [event(7 * 24 * 60 + 1)] }).focus, "cafe");
assert.equal(choose({ gym: [event(60)], cafe: [event(60)] }).focus, "gym");
assert.equal(choose({}).reason, "no-sessions");
console.log("home carousel priorities: passed");
