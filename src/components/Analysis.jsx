import React, { useState } from 'react';
import Board from './Board';
import { getBestMove, PLAYER_X, PLAYER_O } from '../game/Engine';
import './Analysis.css';

const Analysis = ({ games, onBack }) => {
    const [selectedGame, setSelectedGame] = useState(null);
    const [currentMoveIndex, setCurrentMoveIndex] = useState(0);

    const handleSelectGame = (game) => {
        setSelectedGame(game);
        setCurrentMoveIndex(0);
    };

    const handleNextMove = () => {
        if (currentMoveIndex < selectedGame.history.length - 1) {
            setCurrentMoveIndex(currentMoveIndex + 1);
        }
    };

    const handlePrevMove = () => {
        if (currentMoveIndex > 0) {
            setCurrentMoveIndex(currentMoveIndex - 1);
        }
    };

    const currentBoard = selectedGame ? selectedGame.history[currentMoveIndex].board : null;

    // Calculate best move for the *current* state (before the move was made)
    // We need the board state *before* the move at currentMoveIndex was made.
    // If index is 0, board is empty.
    // Actually, history stores the board *after* the move.
    // So to analyze the move that *led* to currentBoard, we look at the previous board.

    let bestMoveSuggestion = null;
    let actualMove = null;
    let playerWhoMoved = null;

    if (selectedGame && currentMoveIndex > 0) {
        const prevBoard = selectedGame.history[currentMoveIndex - 1].board;
        const currentStep = selectedGame.history[currentMoveIndex - 1]; // The move that created the current board happened at index-1? No.
        // History:
        // 0: { board: [X...], move: 0, player: X } -> Move 0 made by X resulted in board at 0.

        // So at step `i`, the board is `history[i].board`. The move that caused it was `history[i].move` by `history[i].player`.
        // The board *before* that move was `history[i-1].board` (or empty if i=0).

        const moveInfo = selectedGame.history[currentMoveIndex];
        if (moveInfo.move !== null) {
            // We want to see if the move made was the best move.
            // We need to run getBestMove on the PREVIOUS board for the player who moved.
            const prevBoardState = currentMoveIndex === 0 ? Array(9).fill(null) : selectedGame.history[currentMoveIndex - 1].board;
            playerWhoMoved = moveInfo.player;
            actualMove = moveInfo.move;

            // Only suggest for User (X) usually, but we can show for both.
            const suggested = getBestMove([...prevBoardState], playerWhoMoved);
            bestMoveSuggestion = suggested;
        }
    }

    return (
        <div className="analysis-container">
            <button className="btn-back" onClick={onBack}>← Back to Game</button>

            {!selectedGame ? (
                <div className="games-list">
                    <h2>Game History</h2>
                    {games.length === 0 ? (
                        <p>No games played yet.</p>
                    ) : (
                        games.map((game, idx) => (
                            <div key={idx} className="game-item" onClick={() => handleSelectGame(game)}>
                                <span>Game #{idx + 1}</span>
                                <span className={game.winner === 'X' ? 'win-text' : game.winner === 'O' ? 'loss-text' : 'draw-text'}>
                                    {game.winner === 'X' ? 'You Won' : game.winner === 'O' ? 'Computer Won' : 'Draw'}
                                </span>
                                <span className="date">{new Date(game.timestamp).toLocaleTimeString()}</span>
                            </div>
                        ))
                    )}
                </div>
            ) : (
                <div className="replay-view">
                    <h2>Replay Game</h2>
                    <div className="replay-controls">
                        <button onClick={handlePrevMove} disabled={currentMoveIndex === 0}>Previous</button>
                        <span>Move {currentMoveIndex + 1} / {selectedGame.history.length}</span>
                        <button onClick={handleNextMove} disabled={currentMoveIndex === selectedGame.history.length - 1}>Next</button>
                    </div>

                    <div className="analysis-board-wrapper">
                        <Board board={currentBoard} onSquareClick={() => { }} />
                    </div>

                    <div className="analysis-info">
                        {actualMove !== null && (
                            <div className="move-analysis">
                                <p>Player <strong>{playerWhoMoved}</strong> moved to square <strong>{actualMove}</strong>.</p>
                                {bestMoveSuggestion !== null && (
                                    <p className={bestMoveSuggestion === actualMove ? 'good-move' : 'bad-move'}>
                                        {bestMoveSuggestion === actualMove
                                            ? "✅ Excellent move! This was the optimal play."
                                            : `⚠️ Suboptimal. Best move was square ${bestMoveSuggestion}.`}
                                    </p>
                                )}
                            </div>
                        )}
                        {currentMoveIndex === selectedGame.history.length - 1 && (
                            <p className="game-result">Game Over - Winner: {selectedGame.winner}</p>
                        )}
                    </div>

                    <button className="btn-close-replay" onClick={() => setSelectedGame(null)}>Close Replay</button>
                </div>
            )}
        </div>
    );
};

export default Analysis;
