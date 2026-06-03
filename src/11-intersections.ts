interface Cat {
  meow(): void;
}

interface Dog {
  woof(): void;
}

const myPets: Cat & Dog = {
  meow() {
    console.log("Meow");
  },
  woof() {
    console.log("Woof");
  },
};

cucumber;
