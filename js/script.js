// Add custom JavaScript here
let humanScore = 0;
let computerScore = 0;

function getComputerChoice() {
  let num = Math.floor(Math.random() * 3) + 1;
  
  console.log(num);
  
  return 0;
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
  
    return userSelection;
  });
}

function playRound(humanChoice, computerChoice) {
  console.log("Whoops, a tie!");
  // Check for ties
  if (humanChoice == computerChoice){
  } else {
    // Rock
    if (humanChoice == 1) {
      
    }
  }
}

let computerSelection = getComputerChoice();
let humanSelection = getHumanChoice();

if (humanSelection != 0)
{
  playRound(humanSelection, computerSelection);
}