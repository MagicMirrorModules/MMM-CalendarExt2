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
