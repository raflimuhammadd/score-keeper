const p1 = {
  score: 0,
  matchScore: 0,
  button: document.querySelector('#p1Button'),
  display: document.querySelector('#p1Display'),
  matchDisplay: document.querySelector('#p1MatchScore'),
};

const p2 = {
  score: 0,
  matchScore: 0,
  button: document.querySelector('#p2Button'),
  display: document.querySelector('#p2Display'),
  matchDisplay: document.querySelector('#p2MatchScore'),
};

const resetButton = document.querySelector('#reset');
const winningScoreSelect = document.querySelector('#playto');
const bestOfSelect = document.querySelector('#bestOf');
const winnerOverlay = document.querySelector('#winnerOverlay');
const winnerMessage = document.querySelector('#winnerMessage');
const resetOverlayButton = document.querySelector('#resetOverlayButton');

let winningScore = 3;
let isGameOver = false;
let isMatchOver = false;

// for win the match (best of 3 = need 2 win)
let winningMatchScore = Math.ceil(parseInt(bestOfSelect.value) / 2);

function updateScores(player, opponent) {
  if (!isGameOver && !isMatchOver) {
    player.score += 1;
    if (player.score >= winningScore && player.score - opponent.score >= 2) {
      isGameOver = true;
      player.display.classList.add('has-text-success');
      opponent.display.classList.add('has-text-danger');

      // logic for the end round
      player.matchScore += 1;
      player.matchDisplay.textContent = player.matchScore;

      // check winner round
      if (player.matchScore === winningMatchScore) {
        isMatchOver = true;
        player.button.disabled = true;
        opponent.button.disabled = true;
        triggerConfetti(); //for trigger winner confetti

        // winner overlay
        const winnerName =
          player.button.id === 'p1Button' ? 'Player 1' : 'Player 2';
        winnerMessage.textContent = `${winnerName} Wins The Match!`;
        winnerOverlay.classList.remove('is-hidden');
      } else {
        // if game not end yet, auto reset for next round in 1.5s
        setTimeout(() => {
          reset();
        }, 1500);
      }
    }
    player.display.textContent = player.score;
  }
}

p1.button.addEventListener('click', () => {
  updateScores(p1, p2);
});

p2.button.addEventListener('click', () => {
  updateScores(p2, p1);
});

// for winning score dropdown
winningScoreSelect.addEventListener('change', (event) => {
  winningScore = parseInt(event.target.value);
  fullReset();
});

// for best of winner
bestOfSelect.addEventListener('change', (event) => {
  winningMatchScore = Math.ceil(parseInt(event.target.value) / 2);
  fullReset();
});

resetButton.addEventListener('click', fullReset);
resetOverlayButton.addEventListener('click', fullReset);

function reset() {
  isGameOver = false;
  for (let p of [p1, p2]) {
    p.score = 0;
    p.display.textContent = 0;
    p.display.classList.remove('has-text-success', 'has-text-danger');

    // button enabled if match not end yet
    if (!isMatchOver) {
      p.button.disabled = false;
    }
  }
}

// function for reset all round match
function fullReset() {
  isMatchOver = false;
  for (let p of [p1, p2]) {
    p.matchScore = 0;
    p.matchDisplay.textContent = 0;
  }
  reset(); //call reset for round

  // hid overlay when reset pressed
  winnerOverlay.classList.add('is-hidden');
}

// confetti
function triggerConfetti() {
  confetti({
    particleCount: 1500,
    spread: 200,
    origin: { y: 0.6 },
  });
}
