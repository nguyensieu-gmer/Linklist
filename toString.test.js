import { LinkedList } from "./main";

let sl;

beforeEach(() => {
  sl = new LinkedList();
  console.log("init and reset LinkedList into sl");
});
afterEach(() => {
  sl = undefined;
});

test("test with 3 item list", () => {
  sl.append(1);
  sl.append(2);
  sl.append(3);
  expect(sl.toString()).toMatch("( 1 ) -> ( 2 ) -> ( 3 ) -> null");
});

test("test with empty string", () => {
  expect(sl.toString()).toMatch("");
});

test("with 1 item list", () => {
  sl.append(1);
  expect(sl.toString()).toMatch("( 1 ) -> null");
});
