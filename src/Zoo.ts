import { Animal } from "./models/Animal.js";

export class Zoo {
    private animals: Animal[] = [];

    addAnimal(animal: Animal): void {
        this.animals.push(animal);
        console.log(`${animal.name} added to the zoo.`);
    }

    removeAnimal(name: string): void {
        this.animals = this.animals.filter(
            animal => animal.name !== name
        );

        console.log(`${name} removed from the zoo.`);
    }

    displayAnimals(): void {
        console.log("Animals in the zoo:");

          this.animals.forEach(animal => {
        console.log(
            `Name: ${animal.name}, age: ${animal.age}, species: ${animal.species}, type: ${animal.constructor.name}`
        );
    });
}

    makeAllSounds(): void {
        this.animals.forEach(animal => {
            animal.makeSound();
        });
    }
}