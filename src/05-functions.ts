/**
 * - Типізація функцій
 * - Типізація аргументів
 * - Тип значення, яке повертає функція
 * - Опціональні параметри
 */

function sum(a: number, b: number): number {
  return a + b;
}

sum(10, 10);
sum(10, "hello"); // Error

function greeting(name?: string) {
  if (name === undefined) {
    return "Hello, stranger";
  }

  return `Hi, ${name}`;
}

greeting();
greeting("Dave");
greeting(10); // Error

function calculateTotalPrice(price: number, tax: number = 0.21) {
  return price + price * tax;
}

calculateTotalPrice(10);
calculateTotalPrice(10, 0.5);

interface Cat {
  name: string;
  age: number;
  meow(): void;
  eat: (food: number) => string;
}

const cat1: Cat = {
  name: "Whiskas",
  age: 2,
  meow() {
    console.log("Meow");
  },
  eat: (food) => {
    return `Nyam, Nyam, ${food}`;
  },
};
