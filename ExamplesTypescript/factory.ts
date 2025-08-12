interface Book {
  tittle: string;
  author: string;
  read(): void;
}

class Novel implements Book {
  constructor(public tittle: string, public author: string) {}
  read() {
    console.log(`Reading a novel "${this.tittle}" of ${this.author}`);
  }
}

class Essay implements Book {
  constructor(public tittle: string, public author: string) {}
  read() {
    console.log(`Studying the essay "${this.tittle}" of ${this.author}`);
  }
}

class Comic implements Book {
  constructor(public tittle: string, public author: string) {}
  read() {
    console.log(`Enjoying cómic "${this.tittle}" of ${this.author}`);
  }
}


class BookFactory {
  static createBook(type: string, tittle: string, author: string): Book {
    switch (type) {
      case "novel":
        return new Novel(tittle, author);
      case "essay":
        return new Essay(tittle, author);
      case "comic":
        return new Comic(tittle, author);
      default:
        throw new Error("Unknown kind of book");
    }
  }
}

const book1 = BookFactory.createBook("novel", "Cien años de soledad", "Gabriel García Márquez");
const book2 = BookFactory.createBook("comic", "Flashpoint", "Geoff Johns");

book1.read(); 
book2.read();
