import { LinkedList } from "./main";

let sl;

beforeEach(() => {
  sl = new LinkedList();
  console.log("init and reset LinkedList into sl");
});
afterEach(() => {
  sl = undefined;
});

test("test function with [1, 2, 3, 4, 5, 6] link list", () => {
  sl.append(1);
  sl.append(2);
  sl.append(3);
  sl.append(4);
  sl.append(5);
  sl.append(6);
  expect(sl.at(3)).toBe(4);
});

test("test with empty list", () => {
  expect(sl.at(1)).toBe(undefined);
});

test("test with 3 element list", () => {
  sl.append(1);
  sl.append(2);
  sl.append(3);
  expect(sl.at(1)).toBe(2);
});

test("test with out of bound", () => {
  sl.append(1);
  sl.append(0);
  expect(sl.at(10)).toBe(undefined);
});

test("with negative index", () => {
  sl.append(1);
  sl.append(0);
  expect(sl.at(-1)).toBe(undefined);
});
