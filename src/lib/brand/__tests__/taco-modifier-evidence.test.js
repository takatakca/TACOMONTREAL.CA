// Documentary checks only. Never import this evidence into pricing or checkout.
import { it } from "vitest";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";

const read = (path) => JSON.parse(readFileSync(path, "utf8"));
const register = read("docs/taco-modifier-reconciliation.json");
const catalogue = read("src/data/taco-master-v3.review.json");
const inventory = read("src/data/clover/inventory.snapshot.json");
const candidates = register.rows.filter((r) => r.status === "unresolved");
const dishes = catalogue.items.filter((x) => x.id !== "tacos-trio-familiale");
const byId = (rows, id) => {
  const selected = rows.filter((x) => x.id === id);
  assert.equal(selected.length, 1, id);
  return selected[0];
};

// October 23 catalogue rule 5, October 24 optional groups and web specification §1.1.
// Values in cents, separate from the October 5 import. See TACO-COMMERCIAL-DECISION.md.
const groups = [
  ["Trio — Frite + Breuvage", "3QY9F5VJ8QFNP", "Frites", "PETITE FRITE", 542, 500, 575, 600],
  ["Combo — Poutine classique + Breuvage", "R7GHZXQY7WSFM", "Poutine classique", "PETITE POUTINE", 758, 700, 805, 840],
];

it("keeps 306 candidates separate from 613 original price matches and excludes the family trio", () => {
  assert.equal(register.rows.length, 919);
  assert.equal(register.rows.filter((r) => r.status === "price-match").length, 613);
  assert.equal(candidates.length, 306);
  assert.equal(dishes.length, 17);
  assert.equal(new Set(dishes.map((d) => d.cloverItemId)).size, 17);
  const family = byId(catalogue.items, "tacos-trio-familiale");
  assert.ok(!candidates.some((r) => r.itemId === family.id || r.cloverItemId === family.cloverItemId));
  for (const [name, id] of groups) {
    assert.ok(!family.masterModifierGroups.includes(name));
    assert.ok(!byId(inventory.items, family.cloverItemId).modifierGroupIds.includes(id));
  }
});

for (const [name, id, imported, portion, old, base, pickup, delivery] of groups) {
  it(name + " matches nine small-portion choices on all 17 plates, without approval", () => {
    const group = byId(inventory.modifierGroups, id);
    const choices = catalogue.masterModifierGroups[name].choices;
    assert.deepEqual([group.min, group.max, group.modifiers.length, choices.length], [0, 1, 9, 9]);
    assert.equal(new Set(choices.map((x) => x.name)).size, 9);
    assert.equal(Math.round(base * 115 / 100), pickup);
    assert.equal(Math.round(base * 120 / 100), delivery);
    for (const dish of dishes) {
      const item = byId(inventory.items, dish.cloverItemId);
      assert.ok(item.available && item.modifierGroupIds.includes(id) && dish.masterModifierGroups.includes(name));
      const rows = candidates.filter((r) => r.itemId === dish.id && r.group === name);
      assert.equal(rows.length, 9, dish.id);
      assert.equal(new Set(rows.map((r) => r.candidate.choiceId)).size, 9);
      for (const choice of choices) {
        const selected = rows.filter((r) => r.choice === choice.name);
        assert.equal(selected.length, 1, dish.id + " / " + choice.name);
        const row = selected[0];
        const c = row.candidate;
        assert.equal(row.cloverItemId, item.id);
        assert.equal(c.groupId, id);
        assert.match(c.status, /^unapproved /);
        assert.deepEqual(row.matches, []);
        assert.deepEqual([choice.priceCents, row.masterPriceCents, c.deltaCents], [old, old, old - base]);
        const option = byId(group.modifiers, c.choiceId);
        assert.ok(choice.name.startsWith(imported + " + "));
        const label = portion + choice.name.slice(imported.length).toUpperCase();
        assert.deepEqual([c.snapshotLabel, option.name], [label, label]);
        assert.deepEqual([option.available, option.price, c.snapshotPriceCents], [true, base, base]);
      }
    }
  });
}

it("reports the two known base-price conflicts separately from modifier deltas", () => {
  const diffs = catalogue.items.map((x) => [x.id, x.basePriceCents, byId(inventory.items, x.cloverItemId).price])
    .filter(([, imported, pos]) => imported !== pos);
  assert.deepEqual(diffs.sort(), [
    ["quesadillas-buf", 1333, 1249],
    ["quesadillas-haricots-noirs", 1233, 1149],
  ]);
});
