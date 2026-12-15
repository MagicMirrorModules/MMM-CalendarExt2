/**
 * Returns a bit mask of occupied day periods.
 * Bit `n` represents `dayPeriods[n]`; end timestamps are exclusive.
 *
 * @param {{startDate: number, endDate: number}} event Event to place.
 * @param {{startX: number, endX: number}[]} dayPeriods Visible calendar cells.
 * @returns {number} Occupancy mask.
 */
// eslint-disable-next-line max-statements
export const getOccupyBin = (event, dayPeriods) => {

  const dayEnd = dayPeriods.at(-1).endX;
  const dayStart = dayPeriods[0].startX;
  if (event.endDate <= dayStart || event.startDate >= dayEnd) {

    return 0;

  }

  const eventStart = Math.max(event.startDate, dayStart);
  const eventEnd = Math.min(event.endDate, dayEnd);
  let occupancy = 0;

  for (let index = 0; index < dayPeriods.length; index += 1) {

    const { startX, endX } = dayPeriods[index];
    if (
      eventStart >= startX && eventStart < endX ||
      eventEnd >= startX && eventEnd < endX ||
      eventStart <= startX && eventEnd >= endX
    ) {

      occupancy += 2 ** index;

    }

  }

  return occupancy;

};

/**
 * Converts an occupancy mask into its first column and inclusive span.
 *
 * @param {number} occupancy Occupancy mask.
 * @returns {{startColumn: number, span: number}|null} Occupied columns, or null for an empty mask.
 */
export const getOccupyRange = (occupancy) => {

  if (occupancy === 0) {

    return null;

  }

  const bits = occupancy.toString(2).split("")
    .reverse();
  const startColumn = bits.indexOf("1");
  const endColumn = bits.lastIndexOf("1");

  return {
    startColumn,
    "span": endColumn - startColumn + 1
  };

};

/**
 * Assigns occupancy masks to the first collision-free rows.
 *
 * @param {number[]} occupancies Occupancy masks in display order.
 * @returns {{rowMasks: number[], rowIndexes: (number|null)[]}} Row data.
 */
export const getOccupyRows = (occupancies) => {

  const rowMasks = [];
  const rowIndexes = occupancies.map((occupancy) => {

    if (occupancy === 0) {

      return null;

    }

    let rowIndex = rowMasks.findIndex((mask) => (mask & occupancy) === 0); // eslint-disable-line no-bitwise
    if (rowIndex === -1) {

      rowIndex = rowMasks.length;
      rowMasks.push(occupancy);

    } else {

      // eslint-disable-next-line no-bitwise
      rowMasks[rowIndex] |= occupancy;

    }

    return rowIndex;

  });

  return { rowMasks, rowIndexes };

};
