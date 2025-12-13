function getComputerChoice () {
    let n =Math.trunc(Math.random() * 3);
    if (n == 1){
        return "rock";
    }
    else if (n == 2){
        return "paper";
    }
    else {
        return "scissors";
    }
}

let humanScore = 0;
let computerScore = 0;
let btn = document.querySelectorAll(".move");
let scoreDisplay = document.querySelector(".score");

btn.forEach(button => {
    button.addEventListener("click", (e) => {
        if (humanScore == 5 || computerScore == 5)
            return ;
        return playRound(e.target.id);
    })
});

function playRound(humanSelection)
{
    const computerSelection = getComputerChoice();
    if (humanSelection == computerSelection)
        scoreDisplay.textContent = `That's a tie ! (${humanScore}-${computerScore})`;
    else if (humanScore != 5 && computerScore != 5){
         if ((humanSelection == "rock" && computerSelection == "paper") 
            || (humanSelection == "paper" && computerSelection=="scissors") 
            || (humanSelection == "scissors" && computerSelection == "rock")){ 
                ++computerScore; 
                scoreDisplay.textContent = `You lost this round ${humanScore}-${computerScore}`;
        }
        else {
            ++humanScore; 
            scoreDisplay.textContent = `You won this round (${humanScore}-${computerScore})`;
        }
    }
    if (humanScore == 5)
        scoreDisplay.textContent = "You won !!";
    else if (computerScore == 5)
        scoreDisplay.textContent = "You lost :(";
}

