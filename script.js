let randomNumber = Math.floor(Math.random() * 100) + 1;
let attempts = 0;

const guessInput = document.getElementById('guessInput');
const guessButton = document.getElementById('guessButton');
const resetButton = document.getElementById('resetButton');
const message = document.getElementById('message');
const attemptsDisplay = document.getElementById('attempts');

guessButton.addEventListener('click', function() {
    const userGuess = parseInt(guessInput.value);
    if (isNaN(userGuess) || userGuess < 1 || userGuess > 100) {
        message.textContent = 'Please enter a number between 1 and 100.';
        return;
    }
    attempts++;
    attemptsDisplay.textContent = `Attempts: ${attempts}`;
    if (userGuess === randomNumber) {
        message.textContent = `correct in 4 tries`;
        guessButton.disabled = true;
    } else if (userGuess < randomNumber) {
        message.textContent = 'too low';
    } else {
        message.textContent = 'too high';
    }
    guessInput.value = '';
});

resetButton.addEventListener('click', function() {
    randomNumber = Math.floor(Math.random() * 100) + 1;
    attempts = 0;
    attemptsDisplay.textContent = 'Attempts: 0';
    message.textContent = '';
    guessInput.value = '';
    guessButton.disabled = false;
});
