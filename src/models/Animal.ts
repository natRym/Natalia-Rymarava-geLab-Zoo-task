import type { AnimalInfo } from "../interfaces/AnimalInfo.js";

export abstract class Animal implements AnimalInfo {
    constructor(
        public name: string,
        public age: number, 
        public species: string
    ) {}

    abstract makeSound(): void;

    eat(food: string): void {
        console.log(`${this.name} eats ${food}.`);
    }
        sleep(): void {
        console.log(`${this.name} sleeps.`);
    }
}