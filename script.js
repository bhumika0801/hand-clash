let p1Score = 0;
let cpuScore = 0;
const choices = ['rock', 'paper', 'scissors'];

function play(p1Move) {
    const cpuMove = choices[Math.floor(Math.random() * 3)];
    
    // Update the visual choices
    document.getElementById('p1-choice').innerText = getEmoji(p1Move);
    document.getElementById('cpu-choice').innerText = getEmoji(cpuMove);

    // Light up Computer Indicators
    highlightCPU(cpuMove);

    checkWinner(p1Move, cpuMove);
}

function getEmoji(move) {
    if (move === 'rock') return '✊';
    if (move === 'paper') return '✋';
    return '✌️';
}

function highlightCPU(move) {
    // Reset all dots
    document.querySelectorAll('.dot').forEach(dot => dot.classList.remove('active'));
    // Light up the specific one
    document.getElementById(`ind-${move}`).classList.add('active');
}

function checkWinner(p1, cpu) {
    const status = document.getElementById('status');
    
    if (p1 === cpu) {
        status.innerText = "IT'S A DRAW!";
    } else if (
        (p1 === 'rock' && cpu === 'scissors') ||
        (p1 === 'paper' && cpu === 'rock') ||
        (p1 === 'scissors' && cpu === 'paper')
    ) {
        p1Score++;
        status.innerText = "FIRST PLAYER IS THE WINNER!";
        document.getElementById('p1-score').innerText = p1Score;
    } else {
        cpuScore++;
        status.innerText = "COMPUTER IS THE WINNER!";
        document.getElementById('cpu-score').innerText = cpuScore;
    }
}

function newMatch() {
    document.getElementById('p1-choice').innerText = "?";
    document.getElementById('cpu-choice').innerText = "?";
    document.getElementById('status').innerText = "CHOOSE A MOVE!";
    document.querySelectorAll('.dot').forEach(dot => dot.classList.remove('active'));
}

document.getElementById('resetScore').onclick = () => {
    p1Score = 0; cpuScore = 0;
    document.getElementById('p1-score').innerText = 0;
    document.getElementById('cpu-score').innerText = 0;
    newMatch();
};

// ... keep your Auto-play and Volume code from before ...


