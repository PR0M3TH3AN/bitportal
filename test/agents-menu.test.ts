import { expect, it } from "vitest";
import { placed, quoted, stepped } from "../src/agents/menu.js";

const page = { width: 390, height: 844 }, size = { width: 200, height: 300 };
it("stands beside the point and never leaves the page", () => {
  expect(placed({ x: 20, y: 100 }, size, page)).toEqual({ x: 20, y: 100 });
  expect(placed({ x: 380, y: 800 }, size, page)).toEqual({ x: 180, y: 500 });
  expect(placed({ x: 195, y: 100 }, size, page)).toEqual({ x: 182, y: 100 });
  expect(placed({ x: 100, y: 100 }, { width: 200, height: 900 }, page).y).toBe(8);
});
it("moves by the keyboard, round the ends and by first letter", () => {
  const rows = ["Open", "Pin", "Star", "Copy name"];
  expect(stepped("ArrowDown", -1, rows)).toBe(0);
  expect(stepped("ArrowUp", -1, rows)).toBe(3);
  expect(stepped("ArrowDown", 3, rows)).toBe(0);
  expect(stepped("Home", 2, rows)).toBe(0);
  expect(stepped("End", 0, rows)).toBe(3);
  expect(stepped("c", 0, rows)).toBe(3);
  expect(stepped("z", 0, rows)).toBe(-1);
  expect(stepped("Shift", 0, rows)).toBe(-1);
});
it("quotes each line and cuts a long message", () => {
  expect(quoted("One\n\n\n\nTwo\n")).toBe("> One\n>\n> Two");
  const long = quoted("a".repeat(2000));
  expect(long.length).toBe(603);
  expect(long.endsWith("…")).toBe(true);
});
