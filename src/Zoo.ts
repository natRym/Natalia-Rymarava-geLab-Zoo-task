import { Animal } from "./models/Animal.js";
import { Collection } from "./utils/Collection.js";

export class Zoo {
    private animals = new Collection<Animal>();

    addAnimal(animal: Animal): void {
        this.animals.add(animal);
        console.log(`${animal.name} added to the zoo.`);
    }

    removeAnimal(name: string): void {
        const removed = this.animals.remove(
            animal => animal.name.toLowerCase() === name.toLowerCase()
        );

        if (removed) {
            console.log(`${name} removed from the zoo.`);
        } else {
            console.log(`Animal ${name} was not found.`);
        }
    }

    displayAnimals(): void {
        const animals = this.animals.getAll();

        if (animals.length === 0) {
            console.log("There are no animals in the zoo.");
            return;
        }

        console.log("Animals in the zoo:");

        animals.forEach(animal => {
            console.log(
                `Name: ${animal.name}, age: ${animal.age}, species: ${animal.species}, type: ${animal.constructor.name}`
            );
        });
    }

    makeAllSounds(): void {
        const animals = this.animals.getAll();

        if (animals.length === 0) {
            console.log("There are no animals in the zoo.");
            return;
        }

        animals.forEach(animal => {
            animal.makeSound();
        });
    }
}