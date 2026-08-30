import * as readline from "node:readline";
import { Zoo } from "./Zoo.js";
import { Lion } from "./models/Lion.js";
import { Elephant } from "./models/Elephant.js";
import { Penguin } from "./models/Penguin.js";

const zoo = new Zoo();

const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout
});

function showMenu(): void {
    console.log("\n--- ZOO MENU ---");
    console.log("1. Add animal");
    console.log("2. Display animals");
    console.log("3. Make all animals sound");
    console.log("4. Remove animal");
    console.log("5. Exit");

    rl.question("Choose an option: ", handleMenu);
}

function handleMenu(option: string): void {
    switch (option.trim()) {
        case "1":
            addAnimal();
            break;

        case "2":
            zoo.displayAnimals();
            showMenu();
            break;

        case "3":
            zoo.makeAllSounds();
            showMenu();
            break;

        case "4":
            removeAnimal();
            break;

        case "5":
            console.log("Goodbye!");
            rl.close();
            break;

        default:
            console.log("Invalid option. Please choose 1-5.");
            showMenu();
    }
}

function addAnimal(): void {
    rl.question(
        "Animal type (lion / elephant / penguin): ",
        (type: string) => {
            rl.question("Animal name: ", (name: string) => {
                rl.question("Animal age: ", (ageInput: string) => {
                    rl.question("Animal species: ", (species: string) => {
                        const age = Number(ageInput);

                        if (Number.isNaN(age) || age < 0) {
                            console.log("Invalid age. Age must be a positive number.");
                            showMenu();
                            return;
                        }

                        const animalType = type.trim().toLowerCase();
                        const animalName = name.trim();
                        const animalSpecies = species.trim();

                        switch (animalType) {
                            case "lion":
                                zoo.addAnimal(
                                    new Lion(animalName, age, animalSpecies)
                                );
                                break;

                            case "elephant":
                                zoo.addAnimal(
                                    new Elephant(animalName, age, animalSpecies)
                                );
                                break;

                            case "penguin":
                                zoo.addAnimal(
                                    new Penguin(animalName, age, animalSpecies)
                                );
                                break;

                            default:
                                console.log(
                                    "Unknown animal type. Use lion, elephant, or penguin."
                                );
                        }

                        showMenu();
                    });
                });
            });
        }
    );
}

function removeAnimal(): void {
    rl.question("Animal name to remove: ", (name: string) => {
        zoo.removeAnimal(name.trim());
        showMenu();
    });
}

showMenu();