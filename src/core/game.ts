import { Card, createDeck, shuffleDeck, RANKS } from './deck';

export type GameState = {
  deck: Card[];
  hand: Card[];
  held: boolean[];
  credits: number;
  bet: number;
  phase: 'ready' | 'dealt' | 'drawn';
};

export const INITIAL_STATE: GameState = {
  deck: [],
  hand: [],
  held: Array(5).fill(false),
  credits: 100,
  bet: 5,
  phase: 'ready',
};

export const deal = (state: GameState): GameState => {
  const deck = shuffleDeck(createDeck());
  const hand = deck.splice(0, 5);
  return {
    ...state,
    deck,
    hand,
    held: Array(5).fill(false),
    phase: 'dealt',
    credits: state.credits - state.bet,
  };
};

export const draw = (state: GameState): GameState => {
  const newHand = state.hand.map((card, index) => {
    if (state.held[index]) {
      return card;
    }
    return state.deck.pop()!;
  });

  const { hand: finalHand, payout } = evaluateHand({ ...state, hand: newHand });

  return {
    ...state,
    hand: finalHand,
    phase: 'ready',
    credits: state.credits + payout,
  };
};

export const evaluateHand = (state: GameState): { hand: Card[], payout: number } => {
  const { hand, bet } = state;
  const ranks = hand.map(c => c.rank).sort((a, b) => RANKS.indexOf(a) - RANKS.indexOf(b));
  const suits = hand.map(c => c.suit);
  const rankCounts = ranks.reduce((acc, rank) => {
    acc[rank] = (acc[rank] || 0) + 1;
    return acc;
  }, {} as Record<string, number>);
  const flush = suits.every(s => s === suits[0]);
  const straight = RANKS.join('').includes(ranks.join(''));
  const pairs = Object.values(rankCounts).filter(c => c === 2).length;
  const threes = Object.values(rankCounts).some(c => c === 3);
  const fours = Object.values(rankCounts).some(c => c === 4);

  if (flush && straight && ranks[4] === 'A' && ranks[3] === 'K') return { hand, payout: bet * 250 }; // Royal Flush
  if (flush && straight) return { hand, payout: bet * 50 }; // Straight Flush
  if (fours) return { hand, payout: bet * 25 }; // Four of a Kind
  if (threes && pairs === 1) return { hand, payout: bet * 9 }; // Full House
  if (flush) return { hand, payout: bet * 6 }; // Flush
  if (straight) return { hand, payout: bet * 4 }; // Straight
  if (threes) return { hand, payout: bet * 3 }; // Three of a Kind
  if (pairs === 2) return { hand, payout: bet * 2 }; // Two Pair
  if (pairs === 1 && Object.keys(rankCounts).some(r => ['J', 'Q', 'K', 'A'].includes(r) && rankCounts[r] === 2)) {
    return { hand, payout: bet * 1 }; // Jacks or Better
  }

  return { hand, payout: 0 };
};

export const toggleHold = (state: GameState, index: number): GameState => {
  const newHeld = [...state.held];
  newHeld[index] = !newHeld[index];
  return {
    ...state,
    held: newHeld,
  };
};
