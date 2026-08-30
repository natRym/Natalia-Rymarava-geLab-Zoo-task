import { Animal } from "./Animal.js";

export class Elephant extends Animal {
  makeSound(): void {
    console.log(`${this.name}: M-m-m-m-m!`);
  }
}