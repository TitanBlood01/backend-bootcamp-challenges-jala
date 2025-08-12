interface IDominationStrategy {
  dominate(): void;
}

interface IOneRingBuilder {
    addMaterial(material: string): IOneRingBuilder;
    addInscription(inscription: string): IOneRingBuilder;
    addEnchantment(enchantment: string): IOneRingBuilder;
    addPowerLevel(powerLevel: number): IOneRingBuilder;

    build(): OneRing;
}

class OneRingBuilder implements IOneRingBuilder{
    private material: string;
    private inscription: string;
    private enchantment: string;
    private powerLevel: number;

    addMaterial(material: string): IOneRingBuilder {
        this.material = material;
        return this;
    }

    addInscription(inscription: string): IOneRingBuilder {
        this.inscription = inscription;
        return this;
    }

    addEnchantment(enchantment: string): IOneRingBuilder {
        this.enchantment = enchantment;
        return this;
    }

    addPowerLevel(powerLever: number): IOneRingBuilder {
        this.powerLevel = powerLever;
        return this;
    }

    build(): OneRing {
        this.verifyMaterials();

        return OneRing.createInstance(
            this.material,
            this.inscription,
            this.enchantment,
            this.powerLevel
        );
    }

    private verifyMaterials(): void {
        if (!this.material) {
            console.log("Material is required to forge");
        }
        if (!this.inscription) {
            console.log("inscription is required to forge");
        }
        if (!this.enchantment) {
            console.log("enchantment is required to forge");
        }
        if (!this.powerLevel) {
            console.log("Power Level is required to forge");
        }
    }
}

class OneRing {
    private static ring: OneRing;
    private static isForged: boolean = false;

    private constructor(
        material: string, 
        inscription: string, 
        enchantment: string,
        powerLevel: number
    ) {
        this.material = material;
        this.inscription = inscription;
        this.enchantment = enchantment;
        this.powerLevel = powerLevel;
    }

    static createInstance(
        material: string,
        inscription: string,
        enchantment: string,
        powerLevel: number
    ): OneRing {
        if(OneRing.isForged) {
            console.log("Only one powerful ring can be created Sauron...")
        }
        OneRing.ring= new OneRing(material, inscription, enchantment, powerLevel);
        OneRing.isForged = true;
        return OneRing.ring;
    }

    public static getInstance(): OneRing {
        if(!OneRing.ring || !OneRing.isForged) {
            console.log("")
        }
        return OneRing.ring;
    }
    material!: string;
	  inscription!: string;
	  enchantment!: string;
	  powerLevel!: number;

    // May some strategy could be placed here

    public static isRingExists(): boolean {
        return OneRing.isForged;
    }

    dominate()
    {
        // implement domination
    }

    display()
    {
        console.log(`Inscription: ${this.inscription}`);
    }
}

class OneRingForge {
    private builder: IOneRingBuilder;

    constructor() {
        this.builder = new OneRingBuilder();
    }

    forgeTheOneRing(): OneRing {
        console.log("Starting the forging process in Mount Doom...");
        
        const ring = this.builder
            .addMaterial("Mithril Gold")
            .addInscription("One Ring to rule them all, One Ring to find them, One Ring to bring them all, and in the darkness bind them")
            .addEnchantment("Dark Sorcery of Sauron")
            .addPowerLevel(9000)
            .build();

        console.log("The One Ring has been forged!");
        return ring;
    }

    getBuilder(): IOneRingBuilder {
        return this.builder;
    }
}