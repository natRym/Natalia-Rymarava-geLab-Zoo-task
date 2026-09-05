import { Animal } from "./Animal.js";

export class Lion extends Animal {
  makeSound(): void {
    console.log(`${this.name}: R-r-r-r!`);
  }

  hunt(): void {
    console.log(`${this.name} hunts.`);
  }
}