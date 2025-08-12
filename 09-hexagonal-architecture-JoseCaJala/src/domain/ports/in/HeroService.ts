import { Hero } from "../../model/hero";

export interface HeroService {
    createHero(name: string, power: string): Hero;
    getHeroes(): Hero[];
}