import { LinkedList } from "./main";

let sl;

beforeEach(() => {
  sl = new LinkedList();
  console.log("init and reset LinkedList into sl");
});
afterEach(() => {
  sl = undefined;
});

test("with empty list", () => {
  expect(sl.findIndex(100)).toBe(-1);
});

test("with found value", () => {
  sl.append(1);
  sl.append(2);
  sl.append(3);
  sl.append(4);
  sl.append(5);
  expect(sl.findIndex(3)).toBe(2);
});

test("with multiple element", () => {
  sl.append(1);
  sl.append(2);
  sl.append(2);
  sl.append(2);
  sl.append(2);
  sl.append(100);
  expect(sl.findIndex(2)).toBe(1);
});

test("with not found", () => {
  sl.append(1);
  sl.append(-1);
  sl.append(2);
  sl.append(-5);
  expect(sl.findIndex(10)).toBe(-1);
});
