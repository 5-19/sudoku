const timerElement = document.querySelector('#timer');
const pauseButton = document.querySelector('#pause');

let startTime = Date.now();
let elapsed = 0;
let paused = false;

function updateTimer() {
    const total = elapsed + (paused ? 0 : Date.now() - startTime);
    const seconds = Math.floor(total / 1000);
    const mm = String(Math.floor(seconds / 60)).padStart(2, '0');
    const ss = String(seconds % 60).padStart(2, '0');
    timerElement.textContent = `${mm}:${ss}`;
}

let timerId = setInterval(updateTimer, 1000);

pauseButton.addEventListener('click', () => {
    if (paused) {
        startTime = Date.now();
        timerId = setInterval(updateTimer, 1000);
    } else {
        elapsed += Date.now() - startTime;
        clearInterval(timerId);
    }
    paused = !paused;
    pauseButton.innerHTML = paused 
        ? '<i class="fa-regular fa-circle-play"></i>' 
        : '<i class="fa-regular fa-circle-pause"></i>';
    pauseButton.setAttribute('aria-label', paused ? 'Resume' : 'Pause');
    const board = document.querySelector('#board');
    board.classList.toggle('paused', paused);
    board.inert = paused;
    updateTimer();    
});

function stopTimer() {
    const inputs = [...document.querySelectorAll('#board input')];
    const answers = solution.flat();
    if (inputs.every((input, index) => Number(input.value) === answers[index])) {
        updateTimer();
        clearInterval(timerId);
        pauseButton.disabled = true;

        inputs.forEach(input => input.readOnly = true);
        openDialog(`Solved in ${timerElement.textContent}!`, 'Close');

        localStorage.removeItem('game');
    }
}