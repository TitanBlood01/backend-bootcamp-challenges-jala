import { memoryHeroRepository } from "../../application/repository/memoryHeroRepository";
import { HeroServiceImpl } from "../../application/service/heroServiceImpl";

const repo = new memoryHeroRepository();
const service = new HeroServiceImpl(repo);

console.log('Creating heros...')

service.createHero('Daredevil', 'agility and super hearing')
service.createHero('Thor', 'God and super strength')

console.log("\n Hero's list:");
service.getHeroes().forEach(h => {
    console.log(`- ${h.name} (${h.power})`);
});