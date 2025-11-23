import React, { useState, useEffect } from 'react';
import Game from './components/Game';
import Analysis from './components/Analysis';
import './App.css';

function App() {
  const [view, setView] = useState('game'); // 'game' or 'analysis'
  const [games, setGames] = useState([]);

  useEffect(() => {
    const savedGames = localStorage.getItem('tictactoe_history');
    if (savedGames) {
      setGames(JSON.parse(savedGames));
    }
  }, []);

  const handleGameEnd = (gameResult) => {
    const newGame = {
      ...gameResult,
      timestamp: Date.now()
    };
    const updatedGames = [newGame, ...games];
    setGames(updatedGames);
    localStorage.setItem('tictactoe_history', JSON.stringify(updatedGames));
  };

  return (
    <div className="app-container">
      <h1 className="title">Tic-Tac-Toe AI</h1>

      {view === 'game' ? (
        <>
          <Game onGameEnd={handleGameEnd} />
          <button className="btn-analysis" onClick={() => setView('analysis')}>
            View History & Analysis
          </button>
        </>
      ) : (
        <Analysis games={games} onBack={() => setView('game')} />
      )}
    </div>
  );
}

export default App;
