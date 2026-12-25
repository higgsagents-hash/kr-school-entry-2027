const assert = require("assert");
const core = require("../app.js");

// 1. D-Day calculations
const dec25 = new Date(2026, 11, 25); // 2026-12-25
assert.deepStrictEqual(core.calcDDay("2026-12-31", dec25), { diff: 6, label: "D-6", status: "urgent" });
assert.deepStrictEqual(core.calcDDay("2026-12-25", dec25), { diff: 0, label: "D-Day", status: "urgent" });
assert.deepStrictEqual(core.calcDDay("2026-12-20", dec25), { diff: -5, label: "D+5", status: "passed" });
assert.deepStrictEqual(core.calcDDay("2027-01-05", dec25), { diff: 11, label: "D-11", status: "upcoming" });
assert.strictEqual(core.calcDDay("", dec25), null);

// 2. Filtering visibility by admissionType / schoolType / needCare
const regPubNoCare = core.getVisibleItems(core.BASE_ITEMS, { admissionType: "regular", schoolType: "public", needCare: false });
assert.ok(!regPubNoCare.some((i) => i.id === "adm-defer"));
assert.ok(!regPubNoCare.some((i) => i.id === "adm-private-check"));
assert.ok(!regPubNoCare.some((i) => i.id === "care-neulbom"));

const deferPrivCare = core.getVisibleItems(core.BASE_ITEMS, { admissionType: "defer", schoolType: "private", needCare: true });
assert.ok(deferPrivCare.some((i) => i.id === "adm-defer"));
assert.ok(deferPrivCare.some((i) => i.id === "adm-private-check"));
assert.ok(deferPrivCare.some((i) => i.id === "care-neulbom"));

// 3. Progress calculation
const prog = core.calcProgress(regPubNoCare, { "adm-notice": true, "vac-dtap": true, "non-existent": true });
assert.strictEqual(prog.done, 2);
assert.strictEqual(prog.total, regPubNoCare.length);
assert.strictEqual(prog.pct, Math.round((2 / regPubNoCare.length) * 100));

// 4. Budget sum handles invalid/negative values
assert.strictEqual(core.calcBudgetTotal({ a: 150000, b: -500, c: "25000", d: NaN }), 175000);

// 5. All phases exist and vaccine 4 items present
assert.strictEqual(core.PHASES.length, 5);
for (const vid of ["vac-dtap", "vac-ipv", "vac-mmr", "vac-je"]) {
  assert.ok(core.BASE_ITEMS.some((i) => i.id === vid), "Missing " + vid);
}

console.log("PASS: kr-school-entry-2027 logic tests (5/5 groups)");
