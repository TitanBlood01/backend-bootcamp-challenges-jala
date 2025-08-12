const myCharacter = (function () {
    const playerName = "Kazuya";
  
    function attack() {
      console.log(`${playerName} use a combo of fists`);
    }
  
    function defend() {
      console.log(`${playerName} uses a devil jump to defend`);
    }
  
    function run() {
      console.log(`${playerName} runs to the opponent Jin`);
    }
  
    function wear(skin) {
      console.log(`${playerName} uses the ${skin} skin`);
    }
  
    return {
      attack,
      defend,
      run,
      wear,
      playerName
    };
  })();
  
  console.log(myCharacter.playerName);
  myCharacter.attack();
  myCharacter.defend();
  myCharacter.run();
  myCharacter.wear("chavodel8");