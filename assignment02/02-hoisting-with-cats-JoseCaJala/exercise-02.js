//Statement
/*
function CallCats() {
    
    if (true) {
        var skips = "Meow!"
        let cinnamon = "Meoow!"
        const littleDevil = "Meooooow!" 
    }

    console.log(skips)
    console.log(cinnamon)
    console.log(littleDevil)
}
*/

//Resolution
function CallCats() {
    var skips;
    let cinnamon, littleDevil;
    if (true) {
        var skips = "Meow!"
        cinnamon = "Meoow!"
        littleDevil = "Meooooow!" 
    }

    console.log(skips)
    console.log(cinnamon)
    console.log(littleDevil)
}

CallCats();