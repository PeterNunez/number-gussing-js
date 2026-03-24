
function startGame(){

    const randNumber = Math.floor(Math.random() * 10) + 1;

    const maxAttempts = 3;

    for(let i = 1; i<= maxAttempts; i++){
        let guess = Number(prompt("Attempt " + i + ": Guess a number between 1 and 10:"))
    

        if (guess === randNumber){
            alert("Congratulations! You guessed the number!");
            return;
        }

        else if (guess > randNumber){
            alert("Too high!");
        }
        else{
            alert("Too low!");
        }
    }

    alert("Game Over!!! The correct number was " + randNumber);
}