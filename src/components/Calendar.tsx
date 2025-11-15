import React from "react";
import   "./Calendar.css"
import { getMonthMetadata } from "./calendarUtils";
export interface CalendarProps {
  date: Date;
}
export const Calendar: React.FC<CalendarProps> = ({ date }) => {
  const { year, monthName, daysOfWeek, cells } = getMonthMetadata(date);
  return (
    <div className="calendar" data-testid="calendar">
      <div className="header" data-testid="header">
        {monthName} {year}
      </div>

      <div className="grid">
        {daysOfWeek.map((dw) => (
          <div
            key={dw}
            className="dayOfWeek"
            data-testid={`dow-${dw}`}
          >
            {dw}
          </div>
        ))}
        {cells.map((cell, idx) => (
          <div
            key={idx}
            className={`${cell} ${cell.isSelected ? "selected" : ""}`}
            data-testid={
              cell.day
                ? `cell-${cell.day}${cell.isSelected ? "-selected" : ""}`
                : "cell-empty"
            }
          >
            {cell.day ?? ""}
          </div>
        ))}
      </div>
    </div>
  );
};