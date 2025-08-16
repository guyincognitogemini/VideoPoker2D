import React from 'react';
import { motion } from 'framer-motion';
import { Card as CardType } from '../core/deck';

interface CardProps {
  card: CardType;
  isHeld: boolean;
  onClick: () => void;
}

const Card: React.FC<CardProps> = ({ card, isHeld, onClick }) => {
  const suitMap: { [key: string]: string } = { H: 'h', D: 'd', C: 'c', S: 's' };
  const rankMap: { [key: string]: string } = {
    '2': '2', '3': '3', '4': '4', '5': '5', '6': '6', '7': '7', '8': '8', '9': '9', 'T': '10', 'J': '11', 'Q': '12', 'K': '13', 'A': '1'
  };

  const cardImage = `/playing-cards-standard-deck/cards/${rankMap[card.rank]}${suitMap[card.suit]}.svg`;
  const cardBackImage = '/Assets/PNG/Cards (large)/card_back.png';

  return (
    <div
      className="w-24 h-36 rounded-lg cursor-pointer"
      onClick={onClick}
      style={{ perspective: '1000px' }}
    >
      <motion.div
        className="relative w-full h-full"
        style={{ transformStyle: 'preserve-3d' }}
        initial={{ rotateY: 180 }}
        animate={{ rotateY: 0 }}
        transition={{ duration: 0.5 }}
      >
        <div
          className="absolute w-full h-full"
          style={{ backfaceVisibility: 'hidden' }}
        >
          <img src={cardImage} alt={`${card.rank} of ${card.suit}`} className="w-full h-full" />
        </div>
        <div
          className="absolute w-full h-full"
          style={{ backfaceVisibility: 'hidden', transform: 'rotateY(180deg)' }}
        >
          <img src={cardBackImage} alt="Card Back" className="w-full h-full" />
        </div>
      </motion.div>
      {isHeld && (
        <div className="absolute top-0 left-0 w-full h-full border-4 border-yellow-400 rounded-lg" />
      )}
    </div>
  );
};

export default Card;