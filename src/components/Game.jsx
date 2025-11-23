import React, { useState, useEffect } from 'react';
import Board from './Board';
import { checkWinner, getBestMove, PLAYER_X, PLAYER_O, EMPTY } from '../game/Engine';
import './Game.css';

const Game = ({ onGameEnd }) => {
    const [board, setBoard] = useState(Array(9).fill(EMPTY));
    const [isXNext, setIsXNext] = useState(true); // User is X and goes first usually
    const [gameStatus, setGameStatus] = useState('playing'); // playing, won, draw
    const [winner, setWinner] = useState(null);
    const [winningLine, setWinningLine] = useState(null);
    const [history, setHistory] = useState([]);

    useEffect(() => {
        if (!isXNext && gameStatus === 'playing') {
            // Computer's turn (O)
            const timer = setTimeout(() => {
                const move = getBestMove([...board], PLAYER_O);
                if (move !== -1) {
                    handleMove(move);
                }
            }, 500); // Delay for realism
            return () => clearTimeout(timer);
        }
    }, [isXNext, gameStatus, board]);

    const handleMove = (i) => {
        if (board[i] || gameStatus !== 'playing') return;

        const newBoard = [...board];
        newBoard[i] = isXNext ? PLAYER_X : PLAYER_O;
        setBoard(newBoard);

        // Save move to history
        const newHistory = [...history, { board: [...board], move: i, player: isXNext ? PLAYER_X : PLAYER_O }];
        setHistory(newHistory);

        const result = checkWinner(newBoard);
        if (result) {
            if (result.winner === 'draw') {
                setGameStatus('draw');
                onGameEnd({ winner: 'draw', history: [...newHistory, { board: newBoard, move: null, player: null }] });
            } else {
                setGameStatus('won');
                setWinner(result.winner);
                setWinningLine(result.line);
                onGameEnd({ winner: result.winner, history: [...newHistory, { board: newBoard, move: null, player: null }] });
            }
        } else {
            setIsXNext(!isXNext);
        }
    };

    const resetGame = () => {
        setBoard(Array(9).fill(EMPTY));
        setIsXNext(true);
        setGameStatus('playing');
        setWinner(null);
        setWinningLine(null);
        setHistory([]);
    };

    return (
        <div className="game">
            <div className="status">
                {gameStatus === 'playing' ? (
                    <span>Current Turn: <span className={isXNext ? 'x-turn' : 'o-turn'}>{isXNext ? 'You (X)' : 'Computer (O)'}</span></span>
                ) : gameStatus === 'won' ? (
                    <span className="winner">Winner: {winner}</span>
                ) : (
                    <span className="draw">It's a Draw!</span>
                )}
            </div>

            <Board board={board} onSquareClick={handleMove} winningLine={winningLine} />

            <div className="controls">
                <button className="btn-reset" onClick={resetGame}>New Game</button>
            </div>
        </div>
    );
};

export default Game;
