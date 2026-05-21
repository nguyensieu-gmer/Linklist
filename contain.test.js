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
  expect(sl.contains(100)).toBe(false);
});

test("will be return 2", () => {
  sl.append(1);
  sl.append(2);
  sl.append(2);
  sl.append(3);
  sl.append(3);
  sl.append(111);
  sl.append(123);
  sl.append(143);
  expect(sl.contains(111)).toBe(true);
});

test("not exist result", () => {
  sl.append(1);
  sl.append(2);
  sl.append(2);
  sl.append(3);
  sl.append(3);
  sl.append(111);
  sl.append(123);
  sl.append(143);
  expect(sl.contains(11111)).toBe(false);
});
