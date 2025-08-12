interface Superhero {
    name: string;
    powers: string[];
    origin: string;
    secretIdentity?: string;
    weakness: string;
    equipment?: string[];
    nemesis?: string;
    describe(): void;

}

class Alien implements Superhero {
    constructor(
        public name: string,
        public powers: string[],
        public origin: string,
        public secretIdentity: string,
        public weakness: string,
        public nemesis?: string
    ) {
        this.powers.push('Flight', 'Super strength', 'Heat vision');
    }

    describe() {
        console.log(`Alien ${this.name} (${this.secretIdentity}) from ${this.origin}. Weakness: ${this.weakness}`);
    }
}

class Vigilant implements Superhero {
    constructor(
        public name: string,
        public powers: string[],
        public origin: string,
        public secretIdentity: string,
        public weakness: string,
        public equipment: string[],
        public nemesis?: string
    ) {}

    describe() {
        console.log(`Vigilante ${this.name} (aka ${this.secretIdentity}) fights crime with ${this.equipment.join(', ')}`);
    }
}

class Mutant implements Superhero {
    constructor(
        public name: string,
        public powers: string[],
        public origin: string,
        public weakness: string,
        public nemesis?: string
    ) {}

    describe() {
        console.log(`Mutant ${this.name} has powers: ${this.powers.join(', ')}`);
    }
}

class TechGenius implements Superhero {
    constructor(
        public name: string,
        public equipment: string[],
        public powers: string[],
        public origin: string,
        public secretIdentity: string,
        public weakness: string,
        public nemesis?: string
    ) {
        this.powers = ['Genius intellect', 'Powered armor'];
    }

    describe() {
        console.log(`Tech genius ${this.name} (${this.secretIdentity}) with armor tech: ${this.equipment.join(', ')}`);
    }
}

class DeadpoolSpecialEdition implements Superhero {
    public equipment: string[] = ['Katanas', 'Guns', 'Teleportation device'];
    
    constructor(
        public name: string,
        public powers: string[],
        public origin: string,
        public weakness: string,
        private config: {
            isMercenary: boolean;
            hasHumor: boolean;
            breaksFourthWall: boolean;
            nemesis?: string;
        }
    ) {
        this.powers.push('Accelerated healing', 'Fourth wall awareness');
    }

    describe() {
        console.log(`Chaotic antihero ${this.name} with unique traits:`);
        console.log(this.getComplexTraits());
    }

    getComplexTraits() {
        return {
            isMercenary: this.config.isMercenary,
            humorLevel: this.config.hasHumor ? 'Absurd' : 'None',
            metaKnowledge: this.config.breaksFourthWall ? 'Aware of being fictional' : 'Normal',
            nemesis: this.config.nemesis || 'Himself'
        };
    }
}

class HarleyQuinnDynamic implements Superhero {
    private currentAlignment: 'villain' | 'antihero' | 'hero' = 'villain';
    
    constructor(
        public name: string,
        public powers: string[],
        public origin: string,
        public weakness: string,
        private relationships: Record<string, string>,
        public nemesis?: string
    ) {
        this.powers.push('Acrobatics', 'Psychologist insight', 'Chaotic unpredictability');
    }

    changeAlignment(newAlignment: 'villain' | 'antihero' | 'hero') {
        this.currentAlignment = newAlignment;
    }

    describe() {
        console.log(`${this.name} - Current role: ${this.currentAlignment}`);
        console.log('Relationships:', this.relationships);
    }

    getComplexTraits() {
        return {
            currentAlignment: this.currentAlignment,
            mainRelationship: this.relationships.main || 'None',
            mentalState: 'Unstable',
            weakness: this.weakness
        };
    }
}


class SuperheroFactory {
    static createSuperhero(type: string, config: any): Superhero {
        switch(type) {
            case 'alien':
                return new Alien(
                    config.name,
                    config.powers || [],
                    config.origin,
                    config.secretIdentity,
                    config.weakness,
                    config.nemesis
                );

            case 'vigilant':
                return new Vigilant(
                    config.name,
                    config.powers || [],
                    config.origin,
                    config.secretIdentity,
                    config.weakness,
                    config.equipment || [],
                    config.nemesis
                );
            case 'mutant':
                return new Mutant(
                    config.name,
                    config.powers || [],
                    config.origin,
                    config.weakness,
                    config.nemesis
                );

            case 'techgenius':
                return new TechGenius(
                    config.name,
                    config.equipment || [],
                    config.origin,
                    config.secretIdentity,
                    config.weakness,
                    config.nemesis
                );

            case 'deadpool':
                return new DeadpoolSpecialEdition(
                    config.name || 'Deadpool',
                    config.powers || [],
                    config.origin || 'Experiment',
                    config.weakness || 'Mental instability',
                    {
                        isMercenary: config.isMercenary ?? true,
                        hasHumor: config.hasHumor ?? true,
                        breaksFourthWall: config.breaksFourthWall ?? true,
                        nemesis: config.nemesis
                    }
                );
            case 'harleyquinn':
                return new HarleyQuinnDynamic(
                    config.name || 'Harley Quinn',
                    config.powers || [],
                    config.origin || 'Arkham Asylum',
                    config.weakness || 'Emotional attachment to Joker',
                    config.relationships || { main: 'The Joker' },
                    config.nemesis
                );

            default:
                throw new Error(`Unknown superhero type: ${type}`);
        }
    }
}

//
const superman = SuperheroFactory.createSuperhero('alien', {
    name: 'Superman',
    origin: 'Krypton',
    secretIdentity: 'Clark Kent',
    weakness: 'Kryptonite',
    nemesis: 'Lex Luthor'
});

const ironMan = SuperheroFactory.createSuperhero('techgenius', {
    name: 'Iron Man',
    equipment: ['Mark XLII Armor', 'Repulsor Rays', 'J.A.R.V.I.S.'],
    origin: 'Stark Industries',
    secretIdentity: 'Tony Stark',
    weakness: 'Arc reactor dependency',
    nemesis: 'Mandarin'
});

const batman = SuperheroFactory.createSuperhero('vigilant', {
    name: 'Batman',
    secretIdentity: 'Bruce Wayne',
    weakness: 'No superpowers',
    equipment: ['Batarangs', 'Grappling Hook', 'Batmobile'],
    nemesis: 'Joker'
});

const wolverine = SuperheroFactory.createSuperhero('mutant', {
    name: 'Wolverine',
    powers: ['Regeneration', 'Adamantium claws', 'Enhanced senses'],
    origin: 'Weapon X Program',
    weakness: 'Magnets',
    nemesis: 'Sabretooth'
});

const deadpool = SuperheroFactory.createSuperhero('deadpool', {
    name: 'Deadpool',
    origin: 'Weapon X Program',
    weakness: 'Mental instability',
    isMercenary: true,
    hasHumor: true,
    breaksFourthWall: true,
    nemesis: 'Ajax'
});

const harleyQuinn = SuperheroFactory.createSuperhero('harleyquinn', {
    name: 'Harley Quinn',
    origin: 'Arkham Asylum Psychiatrist',
    weakness: 'Emotional dependence',
    relationships: {
        main: 'Poison Ivy',
        former: 'The Joker'
    },
    powers: ['Super agility', 'High intelligence']
});

console.log("==== Heroes created by Factory ===")
superman.describe();
ironMan.describe();
wolverine.describe();
batman.describe();
deadpool.describe();
harleyQuinn.describe();