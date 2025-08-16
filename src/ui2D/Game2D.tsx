import React from 'react';
import { useGame } from '../shared/GameContext';
import Card from './Card';
import Paytable from './Paytable';

const Game2D = () => {
  const { state, dispatch } = useGame();

  return (
    <div className="min-h-screen bg-indigo-900 text-white flex flex-col items-center justify-center">
      <h1 className="text-4xl font-bold mb-8">Video Poker 2D</h1>
      <div className="space-y-4">
        <Paytable />
        <div className="flex space-x-4">
          {state.hand.length > 0 ? (
            state.hand.map((card, index) => (
              <Card
                key={index}
                card={card}
                isHeld={state.held[index]}
                onClick={() => dispatch({ type: 'TOGGLE_HOLD', payload: index })}
              />
            ))
          ) : (
            Array(5).fill(null).map((_, index) => (
              <div key={index} className="w-24 h-36 bg-gray-700 rounded-lg"></div>
            ))
          )}
        </div>
        <div className="flex justify-center space-x-4">
          {state.phase === 'ready' && (
            <button
              className="px-4 py-2 bg-blue-500 rounded-lg"
              onClick={() => dispatch({ type: 'DEAL' })}
            >
              Deal
            </button>
          )}
          {state.phase === 'dealt' && (
            <button
              className="px-4 py-2 bg-green-500 rounded-lg"
              onClick={() => dispatch({ type: 'DRAW' })}
            >
              Draw
            </button>
          )}
        </div>
        <div className="text-2xl">Credits: {state.credits}</div>
      </div>
    </div>
  );
};

export default Game2D;