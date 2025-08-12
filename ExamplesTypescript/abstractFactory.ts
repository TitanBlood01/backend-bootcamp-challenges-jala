class DarkButton implements IButton{
    click(): void {
        console.log("Dark button hi!");
    }
}

class LightButton implements IButton {
    click(): void {
        console.log("Light button says hi!");
    }
}

class DarkParagraph implements IParagraph {
    showText(): void {
        console.log("Dark Paragraph says hi!");
    }
}

class LightParagraph implements IParagraph {
    showText(): void {
        console.log("Light paragraph says hi!");
    }
}

class DarkTextBox implements ITextBox {
    readText(): void {
        console.log("Dark textbox says hi!");
    }
}

class LightTextBox implements ITextBox {
    readText(): void {
        console.log("Light textbox says hi!");
    }
}

class DarkFactory implements IThemeFactory{
    createButton(): IButton {
        return new DarkButton;
    }
    createParagraph(): IParagraph {
        return new DarkParagraph;
    }
    createTextBox(): ITextBox {
        return new DarkTextBox;
    }
}

class LightFactory implements IThemeFactory{
    createButton(): IButton {
        return new LightButton;
    }
    createParagraph(): IParagraph {
        return new LightParagraph;
    }
    createTextBox(): ITextBox {
        return new LightTextBox;
    }
}

const themeRender = (factory: IThemeFactory) => {
    const button = factory.createButton();
    const paragraph = factory.createParagraph();
    const textbox = factory.createTextBox();

    button.click();
    paragraph.showText();
    textbox.readText("My Text")
}

interface IButton {
    click(): void;
}

interface IParagraph{
    showText(): void;
}

interface ITextBox{
    readText(text:string): void;
}

interface IThemeFactory{
    createButton(): IButton;
    createParagraph(): IParagraph;
    createTextBox(): ITextBox;
}

const darkFactory = new DarkFactory();
const lightFactory = new LightFactory();

themeRender(darkFactory);