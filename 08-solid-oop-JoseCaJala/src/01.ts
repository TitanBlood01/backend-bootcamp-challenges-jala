enum Elements {
    Air = "Air",
    Earth = "Earth",
    Fire = "Fire",
    Water = "Water",
    Metal = "Metal"
}

interface ElementBender {
    element: Elements;
    bend(): string;
}

class WaterControl implements ElementBender {
    element = Elements.Water;
    bend(): string {
        return "Doing Water Control";
    }
}

class FireControl implements ElementBender {
    element = Elements.Fire;
    bend(): string {
        return "Doing Fire Control";
    }
}

class AirControl implements ElementBender {
    element = Elements.Air;
    bend(): string {
        return "Doing Air Control";
    }
}

class EarthControl implements ElementBender {
    element = Elements.Earth;
    bend(): string {
        return "Doing Earth Control";
    }
}

class MetalControl implements ElementBender {
    element = Elements.Metal;
    bend(): string {
        return "Doing Metal Control";
    }
}

abstract class People {
    constructor(public name: string) {}
    abstract showingInfo(): void;
}

class NormalPerson extends People {
    constructor(name: string, private bender: ElementBender) {
        super(name);
    }

    showingInfo(): void {
        console.log(`${this.name} bends ${this.bender.element}: ${this.bender.bend()}`);
    }
}

class TophBeifong extends People {
    private earth: ElementBender = new EarthControl();
    private metal: ElementBender = new MetalControl();

    showingInfo(): void {
        console.log(`${this.name} can bend two elements:`);
        console.log(`- ${this.earth.element}: ${this.earth.bend()}`);
        console.log(`- ${this.metal.element}: ${this.metal.bend()}`);
    }
}

class Avatar extends People {
    private benders: Map<Elements, ElementBender> = new Map();

    constructor(name: string) {
        super(name);
    }

    train(bender: ElementBender): void {
        const element = bender.element;
        if (!this.benders.has(element)) {
            this.benders.set(element, bender);
            console.log(`${this.name} has trained in ${element} bending!`);
        } else {
            console.log(`${this.name} already knows how to bend ${element}.`);
        }
    }

    controlElement(element: Elements): string {
        const bender = this.benders.get(element);
        return bender ? bender.bend() : `${this.name} cannot bend ${element}`;
    }

    showingInfo(): void {
        if (this.benders.size === 0) {
            console.log(`${this.name} does not know how to bend any element yet.`);
            return;
        }
        console.log(`${this.name} has mastered the following elements:`);
        this.benders.forEach((bender, element) => {
            console.log(`- ${element}: ${bender.bend()}`);
        });
    }
}

const katara = new NormalPerson("Katara", new WaterControl());
const zuko = new NormalPerson("Zuko", new FireControl());
const toph = new TophBeifong("Toph");
const aang = new Avatar("Aang");

katara.showingInfo();
zuko.showingInfo();
toph.showingInfo();
aang.showingInfo();

aang.train(new AirControl());
aang.train(new WaterControl());
aang.train(new EarthControl());
aang.train(new FireControl());

console.log("\nAfter Training:");
aang.showingInfo();

console.log("\nBending individual:");
console.log("Aang handles Air:", aang.controlElement(Elements.Air));
console.log("Aang handles Fire:", aang.controlElement(Elements.Fire));
console.log("Aang handles Water:", aang.controlElement(Elements.Water));
