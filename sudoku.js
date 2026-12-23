function findEmpty(board) {
    for (let row = 0; row < 9; row++) {
        for (let col = 0; col < 9; col++) {
            if (board[row][col] === 0)
            return [row, col];
        }
    }
    return null;
}

function isValid(board, num, [row, col]) {
    for (let i = 0; i < 9; i++) {
        if (board[row][i] === num && i !== col) return false;
        if (board[i][col] === num && i !== row) return false;
    }

    const boxRow = Math.floor(row / 3) * 3;
    const boxCol = Math.floor(col / 3) * 3;
    for (let r = boxRow; r < boxRow + 3; r++) {
        for (let c = boxCol; c < boxCol + 3; c++) {
            if (board[r][c] === num && (r !== row || c !== col)) return false;
        }
    }
    return true;
}

function shuffle(array) {
    for (let i = array.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [array[i], array[j]] = [array[j], array[i]];
    }
    return array;
}

function fill(board) {
    const find = findEmpty(board);
    if (!find) return true;
    const [row, col] = find;

    const nums = shuffle([1, 2, 3, 4, 5, 6, 7, 8, 9]);
    for (let num of nums) {
        if (isValid(board, num, [row,col])) {
            board[row][col] = num;
            if (fill(board)) 
                return true;
            board[row][col] = 0;
        }
    }
    return false;
}

function countSolutions(board, limit=2) {
    const find = findEmpty(board);
    if (!find) 
        return 1;
    const [row, col] = find;

    let count = 0;
    for (let num = 1; num <= 9 && count < limit; num++) {
        if (isValid(board, num, [row, col])) {
            board[row][col] = num;
            count += countSolutions(board, limit - count);
            board[row][col] = 0;
        }
    }
    return count;
}

function generate(clues = 30) {
    const solution = Array.from({ length: 9 }, () => Array(9).fill(0));
    fill(solution);
    const puzzle = solution.map(row => [...row]);

    const cells = [];
    for (let row = 0; row < 9; row++) {
        for(let col = 0; col < 9; col++) cells.push([row, col]);
    }
    shuffle(cells);

    let filled = 81;
    for (const [row, col] of cells) {
        if (filled <= clues) 
            break;
        const backup = puzzle[row][col];
        puzzle[row][col] = 0;
        if (countSolutions(puzzle) === 1) filled--;
        else puzzle[row][col] = backup;
    }
    return { puzzle, solution };
}

