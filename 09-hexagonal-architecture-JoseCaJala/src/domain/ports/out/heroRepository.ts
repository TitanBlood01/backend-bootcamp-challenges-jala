import { Hero } from "../../model/hero";

export interface HeroRepository {
    save(hero: Hero): void;
    findAll(): Hero[];
}