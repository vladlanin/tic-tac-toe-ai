export const PLAYER_X = 'X';
export const PLAYER_O = 'O';
export const EMPTY = null;

export const WINNING_COMBINATIONS = [
    [0, 1, 2], [3, 4, 5], [6, 7, 8], // Rows
    [0, 3, 6], [1, 4, 7], [2, 5, 8], // Cols
    [0, 4, 8], [2, 4, 6]             // Diagonals
];

export function checkWinner(board) {
    for (let combo of WINNING_COMBINATIONS) {
        const [a, b, c] = combo;
        if (board[a] && board[a] === board[b] && board[a] === board[c]) {
            return { winner: board[a], line: combo };
        }
    }
    if (board.every(cell => cell !== null)) {
        return { winner: 'draw', line: null };
    }
    return null;
}

export function getBestMove(board, player) {
    const opponent = player === PLAYER_X ? PLAYER_O : PLAYER_X;

    // Minimax with Alpha-Beta Pruning (though simple minimax is enough for 3x3)
    function minimax(currentBoard, depth, isMaximizing) {
        const result = checkWinner(currentBoard);
        if (result) {
            if (result.winner === player) return 10 - depth;
            if (result.winner === opponent) return depth - 10;
            return 0;
        }

        if (isMaximizing) {
            let bestScore = -Infinity;
            for (let i = 0; i < 9; i++) {
                if (currentBoard[i] === null) {
                    currentBoard[i] = player;
                    let score = minimax(currentBoard, depth + 1, false);
                    currentBoard[i] = null;
                    bestScore = Math.max(score, bestScore);
                }
            }
            return bestScore;
        } else {
            let bestScore = Infinity;
            for (let i = 0; i < 9; i++) {
                if (currentBoard[i] === null) {
                    currentBoard[i] = opponent;
                    let score = minimax(currentBoard, depth + 1, true);
                    currentBoard[i] = null;
                    bestScore = Math.min(score, bestScore);
                }
            }
            return bestScore;
        }
    }

    let bestScore = -Infinity;
    let move = -1;

    // If it's the very first move, pick center or corner for efficiency/variety
    // But for pure analysis, we run full minimax. 
    // Optimization: If board is empty, return center (4).
    if (board.every(c => c === null)) return 4;

    for (let i = 0; i < 9; i++) {
        if (board[i] === null) {
            board[i] = player;
            let score = minimax(board, 0, false);
            board[i] = null;
            if (score > bestScore) {
                bestScore = score;
                move = i;
            }
        }
    }
    return move;
}
