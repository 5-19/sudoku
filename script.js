const boardElement = document.querySelector('#board');
const { puzzle, solution } = generate(30);

for (let row = 0; row < 9; row++) {
    for (let col = 0; col < 9; col++) {
        const input = document.createElement('input');
        input.inputMode = 'numeric';
        input.maxLength = 1;

        if (puzzle[row][col] !== 0) {
            input.value = puzzle[row][col];
            input.readOnly = true;
        } else {
            input.addEventListener('input', () => {
                input.value = input.value.replace(/[^1-9]/g, '');
            });

        }

        if (col === 2 || col === 5) input.classList.add('thick-right');
        if (row === 2 || row === 5) input.classList.add('thick-bottom');

        boardElement.appendChild(input);
    }
}