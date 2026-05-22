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
  getTail() {
    if (!this.tail) return undefined;
    return this.tail.data;
  }
  at(index) {
    if (!this.head || index < 0) return undefined;
    let temp = this.head;
    for (let i = 0; i < index; i++) {
      if (!temp) break;
      temp = temp.next;
    }
    return !temp ? undefined : temp.data;
  }
  pop() {
    if (!this.head) return undefined;
    this.shrinkSize();
    const value = this.head.data;
    this.head = this.head.next;
    if (!this.head) {
      this.tail = this.head;
    }
    return value;
  }
  contains(value) {
    if (!this.head) return false;
    let temp = this.head;
    while (temp) {
      if (temp.data === value) {
        return true;
      }
      temp = temp.next;
    }
    return false;
  }
  findIndex(value) {
    if (!this.head) return -1;
    let index = 0;
    let temp = this.head;
    while (temp) {
      if (temp.data === value) {
        return index;
      }
      index += 1;
      temp = temp.next;
    }
    return -1;
  }
  toString() {
    let newString = "";
    if (!this.head) return newString;
    let temp = this.head;
    while (temp) {
      const element = `( ${temp.data} ) -> `;
      newString += element;
      temp = temp.next;
    }

    newString += "null";
    return newString;
  }
  insertAt(index, ...values) {
    if (index < 0 || index > this.getSize())
      throw RangeError("index out of range");
    if (values.length === 0) return;
    let temp = new Node(0, this.head);
    for (let i = 0; i < index; i++) {
      temp = temp.next;
    }
    for (let i = values.length - 1; i >= 0; i--) {
      const newNode = new Node(values[i], temp.next);
      if (temp.next === null) {
        this.tail = newNode;
      }
      temp.next = newNode;
      this.growSize();
    }
    if (index === 0) {
      this.head = temp.next;
    }
  }
  removeAt(index) {
    if (index < 0 || index >= this.getSize())
      throw RangeError("index out of bound");
    let temp = new Node(0, this.head);
    for (let i = 0; i < index; i++) {
      temp = temp.next;
    }
    if (temp.next === this.head) {
      this.head = this.head.next;
    }
    if (temp.next === this.tail) {
      this.tail = temp;
    }
    temp.next = temp.next.next;
    this.shrinkSize();
  }
}

export { LinkedList };
