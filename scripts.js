function getComputerChoice() {
  let num = Math.floor(Math.random() * 3) + 1;
  
  console.log(num);
}

function getHumanChoice() {
  const playBtn = document.querySelector("#humanInput");

  let userSelection = 0;

  playBtn.addEventListener("click", () => {
    let userText = prompt("What's your pick?");

    userText = userText.toUpperCase();

    switch (userText) {
      case "ROCK":
        userSelection = 1;
        break;
      case "PAPER":
        userSelection = 2;
        break;
      case "SCISSORS":
        userSelection = 3;
        break;
    }

    console.log(userSelection);
  });
}

getHumanChoice();

getComputerChoice();