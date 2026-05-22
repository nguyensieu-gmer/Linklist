import { LinkedList } from "./main";

let sl;
beforeEach(() => {
  sl = new LinkedList();
  console.log("init and reset LinkedList into sl");
});
afterEach(() => {
  sl = undefined;
});

test("delete center of list", () => {
  sl.append(1);
  sl.append(2);
  sl.append(3);
  sl.removeAt(1);
  expect(sl.toString()).toBe("( 1 ) -> ( 3 ) -> null");
  expect(sl.getSize()).toBe(2);
  expect(sl.head.data).toBe(1);
  expect(sl.tail.data).toBe(3);
});

test("index out of bound", () => {
  sl.append(1);
  sl.append(2);
  sl.append(3);
  expect(() => sl.removeAt(-1)).toThrow("index out of bound");
  expect(() => sl.removeAt(3)).toThrow("index out of bound");
});

test("remove head", () => {
  sl.append(1);
  sl.append(2);
  sl.append(3);
  sl.removeAt(0);
  expect(sl.toString()).toBe("( 2 ) -> ( 3 ) -> null");
  expect(sl.getSize()).toBe(2);
  expect(sl.head.data).toBe(2);
  expect(sl.tail.data).toBe(3);
});

test("remove tail", () => {
  sl.append(1);
  sl.append(2);
  sl.append(3);
  sl.removeAt(2);
  expect(sl.toString()).toBe("( 1 ) -> ( 2 ) -> null");
  expect(sl.getSize()).toBe(2);
  expect(sl.head.data).toBe(1);
  expect(sl.tail.data).toBe(2);
});

test("empty list", () => {
  expect(() => sl.removeAt(0)).toThrow("index out of bound");
});
