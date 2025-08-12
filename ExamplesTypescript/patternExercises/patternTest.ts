interface IDominationStartegy {
    dominate(): void;
}


class MenDominationStrategy implements IDominationStartegy {
    dominate(): void {
        console.log("Men are weak, Dominate men");
    }
}

class ElvesDominationStrategy implements IDominationStartegy {
    dominate(): void {
        console.log("Elves are weak, Dominate men");
    }
}

class DwarvesDominationStrategy implements IDominationStartegy {
    dominate(): void {
        console.log("Dwarves are weak, Dominate men");
    }
}

interface IOneRingBuilder {
    setMaterial(material: string): IOneRingBuilder;
    setIncription(incription: string): IOneRingBuilder;
    setPower(power: string): IOneRingBuilder;
    setEnchaments(enchaments: string): IOneRingBuilder;
    build(): OneRing;
}

class OneRingBuilder implements IOneRingBuilder {
    
    private oneRing: OneRing;

    constructor() {
        this.oneRing = new OneRing();
    }

    setIncription(incription: string): IOneRingBuilder {
        this.oneRing.incription = incription;
        
        return this;
    }
    
    setPower(power: string): IOneRingBuilder {
        this.oneRing.power = power;

        return this;
    }
    
    setEnchaments(enchaments: string): IOneRingBuilder {
        this.oneRing.enchaments = enchaments;

        return this;
    }

    setMaterial(material: string): IOneRingBuilder {
        this.oneRing.material = material;

        return this;
    }
    
    build(): OneRing {
        return this.oneRing;
    }
}

// Builder Director
class Smith {
    private builder: IOneRingBuilder;

    constructor(builder: IOneRingBuilder) {
        this.builder = builder;
    }

    constructOneRing() {
        this.builder
            .setMaterial("Mithril")
            .setIncription("One Ring to rule them all, ")
            .setPower("Domination")
            .setEnchaments("Fire Resistance, Invisibility");
        
        return this.builder.build();
    }
}

class OneRing {
    
    material: string;
    incription: string;
    power: string;
    enchaments: string

    private dominationStrategy: IDominationStartegy;

    constructor() {

    }

    setDomination(strategy: IDominationStartegy) {
        this.dominationStrategy = strategy;
    }
    
    dominate() {
        this.dominationStrategy?.dominate();
    }

    display() {
        console.log(this.incription)
    }
}

class OneRingSingleton {
    private static instance: OneRing;

    private constructor() {
    }

    static getInstance(): OneRing {
        if (!OneRingSingleton.instance) {
            const builder = new OneRingBuilder();
            const sauron = new Smith(builder);
            OneRingSingleton.instance = sauron.constructOneRing();
        }

        return OneRingSingleton.instance;
    }
}

class OneRingForge {

    static forge(): OneRing {
        var oneRing = OneRingSingleton.getInstance();

        return oneRing;
    }
}


const ring = OneRingForge.forge();
ring.display();

var menStrategy = new MenDominationStrategy();
ring.setDomination(menStrategy)
ring.dominate();