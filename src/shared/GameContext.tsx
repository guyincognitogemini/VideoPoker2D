import React, { createContext, useContext, useReducer } from 'react';
import { GameState, INITIAL_STATE, deal, draw, toggleHold } from '../core/game';

type Action = { type: 'DEAL' } | { type: 'DRAW' } | { type: 'TOGGLE_HOLD'; payload: number };

const gameReducer = (state: GameState, action: Action): GameState => {
  switch (action.type) {
    case 'DEAL':
      return deal(state);
    case 'DRAW':
      return draw(state);
    case 'TOGGLE_HOLD':
      return toggleHold(state, action.payload);
    default:
      return state;
  }
};

const GameContext = createContext<{
  state: GameState;
  dispatch: React.Dispatch<Action>;
}>({
  state: INITIAL_STATE,
  dispatch: () => null,
});

export const GameProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [state, dispatch] = useReducer(gameReducer, INITIAL_STATE);

  return (
    <GameContext.Provider value={{ state, dispatch }}>
      {children}
    </GameContext.Provider>
  );
};

export const useGame = () => useContext(GameContext);
