import React from 'react';
import { PAYOUT_TABLE } from '../core/payouts';
import { useGame } from '../shared/GameContext';

const Paytable = () => {
  const { state } = useGame();

  return (
    <div className="bg-gray-800 p-4 rounded-lg text-sm">
      <h2 className="text-lg font-bold mb-2 text-center">Paytable</h2>
      <ul>
        {Object.entries(PAYOUT_TABLE).map(([hand, multiplier]) => (
          <li key={hand} className="flex justify-between">
            <span>{hand}</span>
            <span>{multiplier * state.bet}</span>
          </li>
        ))}
      </ul>
    </div>
  );
};

export default Paytable;
