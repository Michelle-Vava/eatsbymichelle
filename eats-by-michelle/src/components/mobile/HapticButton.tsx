import { motion } from 'framer-motion';
import type { ReactNode } from 'react';

interface HapticButtonProps {
  children: ReactNode;
  onClick?: () => void;
  variant?: 'primary' | 'secondary' | 'ghost';
  size?: 'sm' | 'md' | 'lg';
  fullWidth?: boolean;
  className?: string;
}

export default function HapticButton({
  children,
  onClick,
  variant = 'primary',
  size = 'md',
  fullWidth = false,
  className = '',
}: HapticButtonProps) {
  const handleClick = () => {
    // Trigger haptic feedback (vibration on supported devices)
    if ('vibrate' in navigator) {
      navigator.vibrate(10); // 10ms gentle tap
    }
    onClick?.();
  };

  const variants = {
    primary: 'bg-gradient-to-r from-orange-500 to-orange-600 text-white shadow-lg shadow-orange-500/30',
    secondary: 'bg-neutral-900 text-white shadow-lg shadow-neutral-900/20',
    ghost: 'bg-white/10 backdrop-blur-sm text-neutral-900 border border-neutral-200',
  };

  const sizes = {
    sm: 'h-10 px-4 text-sm',
    md: 'h-12 px-6 text-base',
    lg: 'h-14 px-8 text-lg',
  };

  return (
    <motion.button
      onClick={handleClick}
      whileTap={{ scale: 0.96 }}
      transition={{ type: 'spring', stiffness: 400, damping: 25 }}
      className={`
        ${variants[variant]}
        ${sizes[size]}
        ${fullWidth ? 'w-full' : ''}
        rounded-full font-semibold
        active:shadow-inner
        transition-all duration-150
        flex items-center justify-center gap-2
        ${className}
      `}
    >
      {children}
    </motion.button>
  );
}

// Pill button for tags/filters (like iOS)
export function PillButton({
  children,
  onClick,
  active = false,
  className = '',
}: {
  children: ReactNode;
  onClick?: () => void;
  active?: boolean;
  className?: string;
}) {
  const handleClick = () => {
    if ('vibrate' in navigator) {
      navigator.vibrate(5);
    }
    onClick?.();
  };

  return (
    <motion.button
      onClick={handleClick}
      whileTap={{ scale: 0.92 }}
      transition={{ type: 'spring', stiffness: 400, damping: 25 }}
      className={`
        ${
          active
            ? 'bg-orange-500 text-white shadow-md shadow-orange-500/20'
            : 'bg-neutral-100 text-neutral-700 hover:bg-neutral-200'
        }
        px-5 py-2 rounded-full text-sm font-medium
        transition-all duration-200
        whitespace-nowrap
        ${className}
      `}
    >
      {children}
    </motion.button>
  );
}

// Icon button with ripple effect (Material Design style)
export function IconButton({
  children,
  onClick,
  className = '',
}: {
  children: ReactNode;
  onClick?: () => void;
  className?: string;
}) {
  const handleClick = () => {
    if ('vibrate' in navigator) {
      navigator.vibrate(8);
    }
    onClick?.();
  };

  return (
    <motion.button
      onClick={handleClick}
      whileTap={{ scale: 0.88 }}
      transition={{ type: 'spring', stiffness: 400, damping: 20 }}
      className={`
        w-12 h-12 rounded-full
        bg-white shadow-md
        flex items-center justify-center
        active:shadow-inner
        transition-shadow duration-150
        ${className}
      `}
    >
      {children}
    </motion.button>
  );
}
