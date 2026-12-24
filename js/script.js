const boardElement = document.querySelector('#board');

const saved = JSON.parse(localStorage.getItem('game'));

const { puzzle, solution } = saved ?? generate(30);

for (let row = 0; row < 9; row++) {
    for (let col = 0; col < 9; col++) {
        const input = document.createElement('input');
        input.inputMode = 'none';
        input.maxLength = 1;

        if (puzzle[row][col] !== 0) {
            input.value = puzzle[row][col];
            input.readOnly = true;
        } else {
            input.value = saved?.values[row * 9 + col] ?? '';
            input.classList.toggle('wrong', input.value !== '' && Number(input.value)!== solution[row][col]);
            
            input.addEventListener('input', () => {
                input.value = input.value.replace(/[^1-9]/g, '');

                const isWrong = input.value !== '' && Number(input.value) !== solution[row][col];
                input.classList.toggle('wrong', isWrong);

                updateNumpad();
                stopTimer();
                saveGame();
            });

        }

        if (col === 2 || col === 5) input.classList.add('thick-right');
        if (row === 2 || row === 5) input.classList.add('thick-bottom');

        boardElement.appendChild(input);
    }
}

const moves = { ArrowUp: -9, ArrowDown: 9, ArrowLeft: -1, ArrowRight: 1 };

boardElement.addEventListener('keydown', (event) => {
    if (!(event.key in moves)) return;
    event.preventDefault();

    const inputs = [...boardElement.querySelectorAll('input')];
    const next = inputs.indexOf(event.target) + moves[event.key];

    if (Math.abs(moves[event.key]) === 1 && Math.floor(next/9) !== Math.floor(inputs.indexOf(event.target)/9)) return;
    if (inputs[next]) inputs[next].focus();
});

const numpad = document.querySelector('#numpad');
let selected = null;

boardElement.addEventListener('focusin', (event) => selected = event.target);

for (const value of [1, 2, 3, 4, 5, 6, 7, 8, 9, '⌫']) {
    const button = document.createElement('button');
    button.type = 'button';
    button.textContent = value;

    button.addEventListener('click', () => {
        if (!selected || selected.readOnly || paused) return;
        selected.value = value === '⌫' ? '' : value;
        selected.dispatchEvent(new Event('input'));
        selected.focus();
    });

    numpad.appendChild(button);
}

const newDialog = document.querySelector('#confirm-new');

let discard = false;

newDialog.addEventListener('close', () => {
    if (newDialog.returnValue !== 'yes') return;
    discard = true;
    localStorage.removeItem('game');
    location.reload();
});

function openDialog(message, cancelText) {
    document.querySelector('#dialog-text').textContent = message;
    document.querySelector('#dialog-cancel').textContent = cancelText;
    newDialog.returnValue='';
    newDialog.showModal();
};

document.querySelector('#new').addEventListener('click', () => {
    openDialog('Start a new puzzle?', 'Cancel');
})

function updateNumpad() {
    const inputs = [...boardElement.querySelectorAll('input')];

    for (const button of numpad.querySelectorAll('button')) {
        const value = button.textContent;
        if ( value === '⌫') continue;

        const count = inputs.filter(
            input => input.value === value && !input.classList.contains('wrong')
        ).length;

        button.disabled = count === 9;
    }
}

boardElement.addEventListener('focusin', (e) => {
    const inputs = [...boardElement.querySelectorAll('input')];
    const index = inputs.indexOf(e.target);
    const row = Math.floor(index / 9);
    const col = index % 9;

    inputs.forEach((input, i) => {
        const sameRow = Math.floor(i / 9) === row;
        const sameCol = i % 9 === col;
        input.classList.toggle('highlight', sameRow || sameCol);
    });
});

function saveGame() {
    if (discard || pauseButton.disabled) return;

    localStorage.setItem('game', JSON.stringify({
        puzzle,
        solution,
        values: [...boardElement.querySelectorAll('input')].map(input => input.value),
        elapsed: elapsed + (paused ? 0 : Date.now() - startTime),
    }));
}

if (saved) {
    elapsed = saved.elapsed;
    updateTimer();
}

saveGame();

document.addEventListener('visibilitychange', () => {
    if(!document.hidden) return;
    if(!paused) pauseButton.click();
    saveGame();
});

updateNumpad();