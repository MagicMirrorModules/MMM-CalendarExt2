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

/**
 * Counts events occupying each day.
 *
 * @param {number[]} occupancies Occupancy masks in display order.
 * @param {number} dayCount Number of visible days.
 * @returns {number[]} Event count per day.
 */
export const getDayEventCounts = (occupancies, dayCount) => {

  const counts = Array.from({ "length": dayCount }, () => 0);
  for (const occupancy of occupancies) {

    for (let dayIndex = 0; dayIndex < dayCount; dayIndex += 1) {

      // eslint-disable-next-line no-bitwise
      if (occupancy & 2 ** dayIndex) {

        counts[dayIndex] += 1;

      }

    }

  }

  return counts;

};

/**
 * Counts events hidden below the visible timeline rows for each day.
 *
 * @param {object} options Overflow inputs.
 * @param {number[]} options.occupancies Occupancy masks in display order.
 * @param {(number|null)[]} options.rowIndexes Row assigned to each occupancy.
 * @param {number} options.dayCount Number of visible days.
 * @param {number} options.visibleRowCount Number of displayed rows.
 * @returns {number[]} Hidden event count per day.
 */
export const getDayOverflowCounts = ({ occupancies, rowIndexes, dayCount, visibleRowCount }) => {

  const counts = Array.from({ "length": dayCount }, () => 0);
  for (let eventIndex = 0; eventIndex < occupancies.length; eventIndex += 1) {

    const rowIndex = rowIndexes[eventIndex];
    if (rowIndex !== null && rowIndex >= visibleRowCount) {

      const occupancy = occupancies[eventIndex];
      for (let dayIndex = 0; dayIndex < dayCount; dayIndex += 1) {

        // eslint-disable-next-line no-bitwise
        if (occupancy & 2 ** dayIndex) {

          counts[dayIndex] += 1;

        }

      }

    }

  }

  return counts;

};
