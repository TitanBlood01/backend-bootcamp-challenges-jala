interface ICatColor {
  special(): string;
}

interface ICat {
  name: string;
  color: ICatColor;
  meowing(): string;
}

class Cat implements ICat {
  name: string;
  color: ICatColor;

  constructor(name: string, color: ICatColor) {
    this.name = name;
    this.color = color;
  }

  meowing(): string {
    return `${this.name} says Meow! (${this.color.special()})`;
  }
}

class WhiteCat implements ICatColor {
  isDeaf: boolean;

  constructor(isDeaf: boolean = true) {
    this.isDeaf = isDeaf;
  }

  special(): string {
    return this.isDeaf
      ? "White cats are sometimes deaf."
      : "This white cat is not deaf.";
  }
}

class BlackCat implements ICatColor {
  special(): string {
    return "Black cats are considered lucky in some cultures.";
  }
}

class OrangeCat implements ICatColor {
  special(): string {
    return "Orange cats are often very friendly.";
  }
}

const whiteCommon = new Cat("Snowy", new WhiteCat());
const blackCommon = new Cat("Shadow", new BlackCat());
const orangeCommon = new Cat("Garfield", new OrangeCat());

console.log(whiteCommon.meowing());
console.log(blackCommon.meowing());
console.log(orangeCommon.meowing());