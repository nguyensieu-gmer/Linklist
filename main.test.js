import { LinkedList } from "./main";

let sl;

beforeEach(() => {
  sl = new LinkedList();
  console.log("init and reset LinkedList into sl");
});
afterEach(() => {
  sl = undefined;
});

test("init", () => {
  expect(sl.getSize()).toBe(0);
  expect(sl.head).toBe(null);
  expect(sl.tail).toBe(null);
});

test("prepend", () => {
  sl.prepend(2);
  expect(sl.getSize()).toBe(1);
  expect(sl.head.data).toBe(2);
  expect(sl.tail.data).toBe(2);
});

test("append", () => {
  sl.append(1);
  sl.append(0);
  expect(sl.getSize()).toBe(2);
  expect(sl.head.data).toBe(1);
  expect(sl.tail.data).toBe(0);
});

describe("test get head function", () => {
  test("get head", () => {
    sl.append(1);
    sl.prepend(0);
    expect(sl.getHead()).toBe(0);
  });
  test("get head with empty list", () => {
    expect(sl.getHead()).toBe(undefined);
  });
});

describe("test get tail function", () => {
  test("test with 2 item list", () => {
    sl.append(0);
    sl.prepend(10);
    expect(sl.getTail()).toBe(0);
  });
  test("test with empty list", () => {
    expect(sl.getTail()).toBe(undefined);
  });
});
