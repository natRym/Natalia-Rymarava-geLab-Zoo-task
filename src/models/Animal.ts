import type { AnimalInfo } from "../interfaces/AnimalInfo.js";

export abstract class Animal implements AnimalInfo {
    constructor(
        private _name: string,
        private _age: number,
        private readonly _species: string
    ) {}

    public get name(): string {
        return this._name;
    }

    public get age(): number {
        return this._age;
    }

    public get species(): string {
        return this._species;
    }

    public set name(value: string) {
        if (!value.trim()) {
            throw new Error("Animal name cannot be empty.");
        }

        this._name = value;
    }

    public set age(value: number) {
        if (value < 0) {
            throw new Error("Animal age cannot be negative.");
        }

        this._age = value;
    }

    public abstract makeSound(): void;

    public eat(food: string): void {
        console.log(`${this.name} eats ${food}.`);
    }
}