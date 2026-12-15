const assert = require("node:assert/strict");
const { describe, it } = require("node:test");

const layoutModule = import("../lib/week-layout.mjs");
const dayPeriods = [
  { startX: 0, endX: 86_400 },
  { startX: 86_400, endX: 172_800 },
  { startX: 172_800, endX: 259_200 }
];

describe("daily event counts", () => {
  it("counts events occupying each day", async () => {
    const { getDayEventCounts } = await layoutModule;

    assert.deepEqual(getDayEventCounts([0b0001, 0b0110, 0b0010], 3), [1, 2, 1]);
  });

  it("counts only events in hidden rows as overflow", async () => {
    const { getDayOverflowCounts } = await layoutModule;

    assert.deepEqual(getDayOverflowCounts({
      occupancies: [0b0001, 0b0110, 0b0010],
      rowIndexes: [0, 1, 1],
      dayCount: 3,
      visibleRowCount: 1
    }), [0, 2, 1]);
  });

  it("does not count events without a row as overflow", async () => {
    const { getDayOverflowCounts } = await layoutModule;

    assert.deepEqual(getDayOverflowCounts({
      occupancies: [0, 0b0100],
      rowIndexes: [null, 0],
      dayCount: 3,
      visibleRowCount: 0
    }), [0, 0, 1]);
  });
});

describe("getOccupyRows", () => {
  it("reuses rows without column collisions", async () => {
    const { getOccupyRows } = await layoutModule;

    assert.deepEqual(getOccupyRows([0b0011, 0b0100]), {
      rowMasks: [0b0111],
      rowIndexes: [0, 0]
    });
  });

  it("places colliding events into a later row", async () => {
    const { getOccupyRows } = await layoutModule;

    assert.deepEqual(getOccupyRows([0b0011, 0b0110, 0b0001]), {
      rowMasks: [0b0011, 0b0111],
      rowIndexes: [0, 1, 1]
    });
  });

  it("does not consume a row for empty occupancy", async () => {
    const { getOccupyRows } = await layoutModule;

    assert.deepEqual(getOccupyRows([0, 0b0100]), {
      rowMasks: [0b0100],
      rowIndexes: [null, 0]
    });
  });
});

describe("getOccupyRange", () => {
  it("returns the first occupied column and span", async () => {
    const { getOccupyRange } = await layoutModule;

    assert.deepEqual(getOccupyRange(0b0110), { startColumn: 1, span: 2 });
  });

  it("supports a single occupied column", async () => {
    const { getOccupyRange } = await layoutModule;

    assert.deepEqual(getOccupyRange(0b0100), { startColumn: 2, span: 1 });
  });

  it("returns null for an empty mask", async () => {
    const { getOccupyRange } = await layoutModule;

    assert.equal(getOccupyRange(0), null);
  });
});

describe("getOccupyBin", () => {
  it("marks the day occupied by a single event", async () => {
    const { getOccupyBin } = await layoutModule;

    assert.equal(getOccupyBin({ startDate: 3_600, endDate: 7_200 }, dayPeriods), 1);
  });

  it("marks every spanned day", async () => {
    const { getOccupyBin } = await layoutModule;

    assert.equal(getOccupyBin({ startDate: 90_000, endDate: 180_000 }, dayPeriods), 6);
  });

  it("clips events to the visible day periods", async () => {
    const { getOccupyBin } = await layoutModule;

    assert.equal(getOccupyBin({ startDate: -86_400, endDate: 345_600 }, dayPeriods), 7);
  });

  it("preserves occupancy at exact day boundaries", async () => {
    const { getOccupyBin } = await layoutModule;

    assert.equal(getOccupyBin({ startDate: 3_600, endDate: 86_400 }, dayPeriods), 3);
    assert.equal(getOccupyBin({ startDate: 86_400, endDate: 90_000 }, dayPeriods), 2);
  });

  it("returns no occupancy for events outside the visible week", async () => {
    const { getOccupyBin } = await layoutModule;

    assert.equal(getOccupyBin({ startDate: -10_000, endDate: -1 }, dayPeriods), 0);
    assert.equal(getOccupyBin({ startDate: 259_200, endDate: 300_000 }, dayPeriods), 0);
  });
});
