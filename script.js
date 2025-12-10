function getComputerChoice () {
    let n =Math.trunc(Math.random() * 3);
    if (n == 1){
        return "rock";
    }
    else if (n == 2){
        return "papper";
    }
    else {
        return "scissor";
    }
}

function getHumanChoice() {
    let choice = prompt("What is your move:")
    choice = choice.toLowerCase();
    while (choice != "rock" && choice != "papper" && choice != "scissor") {
        choice = prompt("Please enter an approriate value: ");
        choice = choice.toLowerCase();
    }
    choice = choice.toLowerCase();
    return choice;
}

let humanScore = 0;
let computerScore = 0;

function playRound ()
{
    const humanSelection = getHumanChoice();
    const computerSelection = getComputerChoice();
    while (humanSelection == computerSelection) {
        return playRound();
    }
    if ((humanSelection == "rock" && computerSelection == "papper") || (humanSelection == "papper" && computerSelection=="scissor") 
        || (humanSelection == "scissor" && computerSelection == "rock")){
            ++computerScore;
            console.log("you lost this round (" + humanScore + "-" + computerScore + ")");
    }
    else {
        ++humanScore;
        console.log("you won this round (" + humanScore + "-" + computerScore + ")");
    }
}

function playGame() {
    while (humanScore != 5 && computerScore != 5) {
        playRound();
    }
    if (humanScore == 5){
        return "You won !!";
    }
    else {
        return "You lost :(";
    }
}
 console.log(playGame());