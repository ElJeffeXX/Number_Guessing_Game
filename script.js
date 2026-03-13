// generate a random number between 1-100

let randomNumber = Math.floor(Math.random() * 100) + 1;
console.log(randomNumber);

let attempts = 0;

// Function to check users guess

function checkGuess() {
    const guessInput = document.getElementById('guess');
    const feedback = document.getElementById('feedback');

    const userGuess = parseInt(guessInput.value);
    // console.log(guessInput);


    if(!userGuess || userGuess < 1 || userGuess > 100) {
        feedback.textContent = "Please enter a number between 1 and 100.";
        guessInput.value = '';
        return;
    }
        
    attempts++;

    if(userGuess === randomNumber) {
        feedback.textContent = `Congratulations! You guessed the number ${randomNumber} in ${attempts} attempts.`;
        feedback.style.color = "darkgreen";
    } else if(userGuess > randomNumber) {
        feedback.textContent = "Too high! Try again.";
        feedback.style.color = "red";
        guessInput.value = '';
    } else {
        feedback.textContent = "Too low! Try again.";
        feedback.style.color = "red";
        guessInput.value = '';
    }
}


// Function to reset the game
function resetGame() {
    randomNumber = Math.floor(Math.random() * 100) + 1;
    attempts = 0;
    document.getElementById('guess').value = '';
    document.getElementById('feedback').textContent = '';
}