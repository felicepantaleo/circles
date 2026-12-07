const test = require("node:test");
const assert = require("node:assert");
const { hasRings, parseRingOrder, ringPath, formatValue, shareLine, sourceLine } = require("../web/rings.js");

test("ringPath follows the selected order", () => {
  const m = { dims: { subsystem: "HGCAL", step: "RECO", package: "RecoTICL/TICL" } };
  assert.deepStrictEqual(ringPath(m, ["subsystem", "step"]), ["HGCAL", "RECO"]);
  assert.deepStrictEqual(ringPath(m, ["step", "subsystem", "package"]), ["RECO", "HGCAL", "RecoTICL/TICL"]);
  assert.deepStrictEqual(ringPath(m, ["era_tag"]), ["not set"]);
});

test("parseRingOrder drops unknown and repeated names", () => {
  const ds = { dimensions: ["step", "subsystem"], ring_order: ["subsystem", "step"] };
  assert.deepStrictEqual(parseRingOrder("step,user,step", ds), ["step"]);
  assert.deepStrictEqual(parseRingOrder("", ds), ["subsystem", "step"]);
  assert.deepStrictEqual(parseRingOrder(null, ds), ["subsystem", "step"]);
});

test("a FastTimerService file has no rings", () => {
  assert.strictEqual(hasRings({ modules: [], total: {} }), false);
});

test("formatValue keeps three significant digits", () => {
  assert.strictEqual(formatValue(1234567, "kHS23*y"), "1,230,000 kHS23*y");
  assert.strictEqual(formatValue(0.000123, "kHS23*y"), "0.000123 kHS23*y");
  assert.strictEqual(shareLine(123, 1000), "12.3% of the total");
});

test("sourceLine separates estimated from measured", () => {
  assert.match(sourceLine({ source: "estimated" }), /estimated/);
  assert.match(sourceLine({ source: "measured" }), /measured/);
  assert.strictEqual(sourceLine({ label: "HGCAL" }), "");
});
