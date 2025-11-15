/* eslint-disable testing-library/no-node-access */
import React from "react";
import { render, screen } from "@testing-library/react";
import "@testing-library/jest-dom";
import { Calendar } from "./Calendar";

describe("<Calendar />", () => {
  const getAllCells = () =>
    screen.getAllByRole("cell").map((cell) => cell.textContent?.trim() || "");

  test("renders month and year from date prop", () => {
    const date = new Date("2022-10-03");
    render(<Calendar date={date} />);
    expect(screen.getByText("October 2022")).toBeInTheDocument();
  });

  test("renders correct number of day cells including empty ones", () => {
    const date = new Date("2022-10-03"); 
    render(<Calendar date={date} />);

    const cells = getAllCells();
   
    expect(cells.filter((c) => c === "")).toHaveLength(5);
    expect(cells.filter((c) => /^\d+$/.test(c))).toHaveLength(31);
  });

  test("highlights the correct day", () => {
    const date = new Date("2022-10-03");
    render(<Calendar date={date} />);

    const highlightedDay = screen.getByText("3");
    expect(highlightedDay).toHaveClass("calendar-today");
  });

  test("renders different month correctly and highlights the day", () => {
    const date = new Date("2020-03-23"); 
    render(<Calendar date={date} />);

    expect(screen.getByText("March 2020")).toBeInTheDocument();

    const highlightedDay = screen.getByText("23");
    expect(highlightedDay).toHaveClass("calendar-today");

    const cells = getAllCells();
  
    expect(cells.filter((c) => c === "")).toHaveLength(0);
    expect(cells.filter((c) => /^\d+$/.test(c))).toHaveLength(31);
  });

  test("first day is correctly aligned with the weekday", () => {
    const date = new Date("2022-10-03"); 
    render(<Calendar date={date} />);

    const allRows = screen.getAllByRole("row");
    const firstWeekCells = allRows[2].children; 
    for (let i = 0; i < 5; i++) {
      expect(firstWeekCells[i].textContent).toBe("");
    }
 
    expect(firstWeekCells[5].textContent).toBe("1");

    expect(firstWeekCells[6].textContent).toBe("2");
  });

  test("all rows have exactly 7 columns", () => {
    const date = new Date("2022-10-03");
    render(<Calendar date={date} />);

    const allRows = screen.getAllByRole("row");
  
    allRows.slice(2).forEach((row) => {
      expect(row.children).toHaveLength(7);
    });
  });
});