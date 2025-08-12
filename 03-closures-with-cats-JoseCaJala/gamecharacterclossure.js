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

    function checkHealth(alive) {
        if (alive) {
          console.log(`${playerName} is still fighting`);
        } else {
          console.log(`${playerName} you lose`);
        }
      }
  
    return {
      attack,
      defend,
      run,
      wear,
      checkHealth,
      playerName
    };
  })();
  
  console.log(myCharacter.playerName);
  myCharacter.attack();
  myCharacter.defend();
  myCharacter.run();
  myCharacter.checkHealth(true);
  myCharacter.wear("chavodel8");