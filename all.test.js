import { LinkedList } from "./main";

let list;
beforeEach(() => {
  list = new LinkedList();
  list.append("dog");
  list.append("cat");
  list.append("parrot");
  list.append("hamster");
  list.append("snake");
  list.append("turtle");
});

afterEach(() => {
  list = undefined;
});

test("will return the list of animal", () => {
  expect(list.toString()).toMatch(
    "( dog ) -> ( cat ) -> ( parrot ) -> ( hamster ) -> ( snake ) -> ( turtle ) -> null",
  );
});
