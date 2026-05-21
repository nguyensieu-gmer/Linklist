class Node {
  constructor(data = 0, next = null) {
    this.data = data;
    this.next = next;
  }
  setData(data) {
    this.data = data;
  }
  setNext(next) {
    this.next = next;
  }
}

class LinkedList {
  constructor() {
    this.head = null;
    this.tail = null;
    this.size = 0;
  }
  growSize() {
    this.size += 1;
  }
  shrinkSize() {
    this.size -= 1;
  }
  append(value) {
    this.growSize();
    const newNode = new Node(value);
    if (!this.tail) {
      this.tail = newNode;
      this.head = newNode;
      return;
    }
    this.tail.next = newNode;
    this.tail = newNode;
  }
  prepend(value) {
    this.growSize();
    const newNode = new Node(value, this.head);
    this.head = newNode;
    if (!this.tail) {
      this.tail = newNode;
    }
  }
  getSize() {
    return this.size;
  }
  getHead() {
    if (!this.head) return undefined;
    return this.head.data;
  }
  //   getTail(){
  //     if (!this.tail) return undefined;
  //     return this.head.
  //   }
}

export { LinkedList };
