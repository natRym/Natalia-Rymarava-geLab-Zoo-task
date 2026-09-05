import { Animal } from "./Animal.js";

export class Penguin extends Animal {
  makeSound(): void {
    console.log(`${this.name}: Q-q-q-q!`);
  }

  slide(): void {
    console.log(`${this.name} slides.`);
}
}