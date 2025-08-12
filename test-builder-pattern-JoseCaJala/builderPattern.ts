interface Builder {
    addNormalBehaviour(): void;
    addSuperStrength(): void;
    addSpeed(): void;
    addFly(): void;
}

class CharacterBuilder implements Builder {
    private character: Character;

    constructor() {
        this.reset();
    }

    public reset(): void {
        this.character = new Character();
    }

    public addNormalBehaviour(): void {
        this.character.abilities.push('This character does not have any special abilitie, it is a normal character');
    }

    public addSuperStrength(): void {
        this.character.abilities.push('This character can break big structures');
    }
    
    public addSpeed(): void {
        this.character.abilities.push('This character can run until come to his enemy');
    }
    
    public addFly(): void {
        this.character.abilities.push('This character can fly over the enemies and not suffer any hurt with big group of enemies');
    }

    public getCharacter(): Character {
        const result = this.character;
        this.reset();
        return result;
    }
}


class Character{
    public abilities: string[] = [];

    public listAbilities(): void {
        console.log(`Character abilities: ${this.abilities.join(', ')}\n`);
    }
}

class Director {
    private builder: Builder;

    public setBuilder(builder: Builder): void {
        this.builder = builder;
    }

    public buildBasicNormalCharacter(): void {
        this.builder.addNormalBehaviour();
    }
    
    public buildBreedPigCharacter(): void {
        this.builder.addSuperStrength();
        this.builder.addSpeed();
    }
    public buildBabyDragon(): void {
        this.builder.addFly();
        this.builder.addSpeed();
    }
}

function clientCode(director: Director) {
    const builder = new CharacterBuilder();
    director.setBuilder(builder);

    console.log('Basic Normal Character');
    director.buildBasicNormalCharacter();
    builder.getCharacter().listAbilities();
    
    console.log('Breed Pig');
    director.buildBreedPigCharacter();
    builder.getCharacter().listAbilities();
    
    console.log('Baby Dragon');
    director.buildBabyDragon();
    builder.getCharacter().listAbilities();

    console.log("Lava Dragon")
    builder.addSuperStrength();
    builder.addFly();
    builder.getCharacter().listAbilities();
}

const director = new Director()
clientCode(director);