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
  expect(sl.pop()).toBe(undefined);
});

test("with [1, 2, 3]", () => {
  sl.append(1);
  sl.append(2);
  sl.append(3);
  expect(sl.pop()).toBe(1);
  expect(sl.getSize()).toBe(2);
});

test("with one item list", () => {
  sl.append(1);
  expect(sl.pop()).toBe(1);
  expect(sl.getSize()).toBe(0);
  expect(sl.head).toBe(null);
  expect(sl.tail).toBe(null);
});
