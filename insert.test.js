import { LinkedList } from "./main";

let sl;
beforeEach(() => {
  sl = new LinkedList();
  console.log("init and reset LinkedList into sl");
});
afterEach(() => {
  sl = undefined;
});

test("out of bound test", () => {
  sl.append(1);
  sl.append(2);
  sl.append(3);
  expect(() => sl.insertAt(-1, 100)).toThrow("index out of range");
  expect(() => sl.insertAt(4, 1)).toThrow("index out of range");
});

test("with normal list [1, 2, 3]", () => {
  sl.append(1);
  sl.append(2);
  sl.append(3);
  sl.insertAt(1, 100, 200);
  expect(sl.toString()).toMatch(
    "( 1 ) -> ( 100 ) -> ( 200 ) -> ( 2 ) -> ( 3 ) -> null",
  );
  expect(sl.getSize()).toBe(5);
  expect(sl.head.data).toBe(1);
  expect(sl.tail.data).toBe(3);
});

test("first null list", () => {
  sl.insertAt(0, 1, 2);
  expect(sl.toString()).toMatch("( 1 ) -> ( 2 ) -> null");
  expect(sl.getSize()).toBe(2);
  expect(sl.head.data).toBe(1);
  expect(sl.tail.data).toBe(2);
});

test("push first", () => {
  sl.append(1);
  sl.append(2);
  sl.insertAt(0, 2, 3);
  expect(sl.toString()).toMatch("( 2 ) -> ( 3 ) -> ( 1 ) -> ( 2 ) -> null");
  expect(sl.head.data).toBe(2);
  expect(sl.tail.data).toBe(2);
  expect(sl.getSize()).toBe(4);
});

test("push last", () => {
  sl.append(1);
  sl.append(2);
  sl.insertAt(2, 2, 3);
  expect(sl.toString()).toMatch("( 1 ) -> ( 2 ) -> ( 2 ) -> ( 3 ) -> null");
  expect(sl.head.data).toBe(1);
  expect(sl.tail.data).toBe(3);
  expect(sl.getSize()).toBe(4);
});
