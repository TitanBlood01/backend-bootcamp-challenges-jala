import { Hero } from "../../domain/model/hero";
import { HeroRepository } from "../../domain/ports/out/heroRepository";

export class memoryHeroRepository implements HeroRepository {
    private heroes: Hero[] = [];

    save(hero: Hero): void {
        this.heroes.push(hero);
    }

    findAll(): Hero[] {
        return [...this.heroes];
    }
}