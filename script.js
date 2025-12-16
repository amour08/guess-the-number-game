/* =====================================
Guess the Number Game
Mafunzo: DOM, Events, Random, State
=====================================*/

// HATUA 1: DOM elements
const guessInput = document .getElementById('guessInput');
const checkBTN = document.getElementById('checkBTn');
const message = document.getElementById('message');
const triesText  = document.getElementById("tries");

//HATUA 2: State ya mchezo
let secretNumber = Math.floor(Math.random() * 20) + 1;
let tries = 0;

function checkGuess() {
  const guess = Number(guessInput.value);
  
  if(!guess) {
    message.innerText = ' ! tafadhali weka namba';
    return;
  }
  
  tries++;
  triesText.innerText = `Majaribi: ${tries}`;
  
  if (guess === secretNumber) {
    message.innerText = `🎉 Hongera! Umefanikiwa kwa majaribio ${ties}`;
    checkBtn.disabled = true;
  } else if (guess > secretNumber) {
    message.innerText = ' 📉 Namba ni ndogo zaid';
  } else {
    message.innerText = ' 📉 Namba ni kubwa zaid';
  }
  
  guessInput.value = '';
  guessInput.focus();
  }

// HATUA 4: Events
checkBtn.addEventListener('click', checkGuess);
guessInput.addEventListener('keydown', (e) => {
  if (e.key === 'Enter') checkGuess();
});

// (Optiona) kwa majaribio
// console.log('Secret number:', secretNumber);