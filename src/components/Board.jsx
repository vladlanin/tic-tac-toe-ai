import React from 'react';
import './Board.css';

const Board = ({ board, onSquareClick, winningLine }) => {
    const renderSquare = (i) => {
        const isWinningSquare = winningLine && winningLine.includes(i);
        const value = board[i];
        const styleClass = value === 'X' ? 'square x' : value === 'O' ? 'square o' : 'square';

        return (
            <button
                className={`${styleClass} ${isWinningSquare ? 'winning' : ''}`}
                onClick={() => onSquareClick(i)}
                disabled={value !== null}
            >
                {value}
            </button>
        );
    };

    return (
        <div className="board">
            {board.map((_, i) => (
                <React.Fragment key={i}>
                    {renderSquare(i)}
                </React.Fragment>
            ))}
        </div>
    );
};

export default Board;
