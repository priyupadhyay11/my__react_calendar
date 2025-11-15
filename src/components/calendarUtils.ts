export interface CalendarCell {
  day: number | null;
  isSelected: boolean;
}

export function getMonthMetadata(date: Date) {
  const year = date.getFullYear();
  const month = date.getMonth();
  const selectedDay = date.getDate();
  const firstDay = new Date(year, month, 1);
  const startingWeekday = firstDay.getDay();
  const daysInMonth = new Date(year, month + 1, 0).getDate();
  const cells: CalendarCell[] = [];
  for (let i = 0; i < startingWeekday; i++) {
    cells.push({ day: null, isSelected: false });
  }
  for (let d = 1; d <= daysInMonth; d++) {
    cells.push({
      day: d,
      isSelected: d === selectedDay,
    });
  }
  return {
    year,
    monthName: date.toLocaleString("default", { month: "long" }),
    daysOfWeek: ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"],
    cells,
  };
}
