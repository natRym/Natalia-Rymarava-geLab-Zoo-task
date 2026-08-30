import { Animal } from "./Animal.js";

export class Penguin extends Animal {
  makeSound(): void {
    console.log(`${this.name}: Q-q-q-q!`);
  }

  hunt(): void {
    console.log(`${this.name} slides.`);
  }
}