import { Hero } from "../../domain/model/hero";
import { HeroService } from "../../domain/ports/in/HeroService";
import { HeroRepository } from "../../domain/ports/out/heroRepository";
import { CreateHero } from "../../domain/usecase/createhero";

export class HeroServiceImpl implements HeroService {
    private createHeroUseCase: CreateHero;

    constructor(private readonly repo: HeroRepository) {
        this.createHeroUseCase = new CreateHero(repo);
    }

    createHero(name: string, power: string): Hero {
        return this.createHeroUseCase.execute(name, power);
    }

    getHeroes(): Hero[] {
        return this.repo.findAll()
    }
}