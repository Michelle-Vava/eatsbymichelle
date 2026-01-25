import { motion, type PanInfo } from 'framer-motion';
import { useRef, type ReactNode } from 'react';

interface SwipeableCardProps {
  children: ReactNode;
  onSwipeLeft?: () => void;
  onSwipeRight?: () => void;
  className?: string;
}

export default function SwipeableCard({ 
  children, 
  onSwipeLeft, 
  onSwipeRight,
  className = '' 
}: SwipeableCardProps) {
  const cardRef = useRef<HTMLDivElement>(null);

  const handleDragEnd = (_event: MouseEvent | TouchEvent | PointerEvent, info: PanInfo) => {
    const threshold = 100;
    
    if (info.offset.x < -threshold && onSwipeLeft) {
      onSwipeLeft();
    } else if (info.offset.x > threshold && onSwipeRight) {
      onSwipeRight();
    }
  };

  return (
    <motion.div
      ref={cardRef}
      drag="x"
      dragConstraints={{ left: 0, right: 0 }}
      dragElastic={0.2}
      onDragEnd={handleDragEnd}
      whileTap={{ scale: 0.98 }}
      className={`cursor-grab active:cursor-grabbing touch-pan-y ${className}`}
    >
      {children}
    </motion.div>
  );
}

// Stacked cards component for app-like browsing
interface CardStackProps {
  cards: ReactNode[];
}

export function CardStack({ cards }: CardStackProps) {
  return (
    <div className="relative">
      {cards.map((card, index) => (
        <motion.div
          key={index}
          initial={{ scale: 1 - index * 0.05, y: index * 10, opacity: 1 - index * 0.3 }}
          className="absolute inset-0"
          style={{ zIndex: cards.length - index }}
        >
          {card}
        </motion.div>
      ))}
    </div>
  );
}
