export abstract class Animal {
    constructor(
        public name: string,
        public age: number, 
        public species: string
    ) {}

    abstract makeSound(): void;

    eat(food: string): void {
        console.log(`${this.name} feeds  ${food}.`);
    }
}