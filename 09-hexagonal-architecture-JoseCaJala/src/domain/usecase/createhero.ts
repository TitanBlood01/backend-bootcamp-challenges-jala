import { Hero } from "../model/hero";
import { HeroRepository } from "../ports/out/heroRepository";

let nextId = 1;

export class CreateHero {
    constructor(private readonly repo: HeroRepository) {}

    execute(name: string, power: string): Hero {
        const hero = new Hero(nextId++, name, power);
        this.repo.save(hero);
        return hero;
    }
}