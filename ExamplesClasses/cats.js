const mycat = (function () {
    const catName = "Patches"; // variable interna, no visible fuera
  
    function meow() {
      console.log(`Meow! My name is ${catName}`);
    }
  
    function purr() {
      console.log(`Purr! My name is ${catName}`);
    }
  
    function sleep() {
      console.log(`Zzz... My name is ${catName}`);
    }
  
    function eat(food) {
      console.log(`Nom nom nom! My name I'm eating ${food}`);
    }
  
    return {
      meow,
      purr,
      sleep,
      eat,
      catName
    };
  })();
  
  // Uso:
  console.log(mycat.catName);
  mycat.meow();
  mycat.eat("threats");
  

