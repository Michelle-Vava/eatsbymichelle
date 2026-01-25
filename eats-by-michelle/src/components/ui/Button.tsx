import { motion, type HTMLMotionProps } from 'framer-motion';
import { easings } from '../../styles/designTokens';
import { type ReactNode } from 'react';

interface ButtonProps extends Omit<HTMLMotionProps<"button">, 'children'> {
  children: ReactNode;
  variant?: 'primary' | 'secondary' | 'outline';
  size?: 'sm' | 'md' | 'lg';
  fullWidth?: boolean;
  isLoading?: boolean;
}

export default function Button({
  children,
  variant = 'primary',
  size = 'md',
  fullWidth = false,
  isLoading = false,
  className = '',
  ...props
}: ButtonProps) {
  const baseClasses = 'relative font-medium rounded-full transition-all overflow-hidden disabled:opacity-50 disabled:cursor-not-allowed';
  
  const variantClasses = {
    primary: 'bg-gradient-to-r from-orange-600 to-orange-500 text-white hover:from-orange-700 hover:to-orange-600 shadow-lg hover:shadow-2xl',
    secondary: 'bg-neutral-900 text-white hover:bg-neutral-800 shadow-md hover:shadow-xl',
    outline: 'border-2 border-orange-300 text-neutral-900 hover:border-orange-600 hover:bg-orange-50',
  };
  
  const sizeClasses = {
    sm: 'px-6 py-2 text-sm',
    md: 'px-10 py-4 text-base',
    lg: 'px-12 py-5 text-lg',
  };
  
  const widthClass = fullWidth ? 'w-full' : 'w-auto';
  
  return (
    <motion.button
      className={`${baseClasses} ${variantClasses[variant]} ${sizeClasses[size]} ${widthClass} ${className}`}
      whileHover={{ 
        scale: 1.02, 
        y: -4,
        transition: { duration: 0.3, ease: easings.spring }
      }}
      whileTap={{ scale: 0.98 }}
      disabled={isLoading}
      {...props}
    >
      {variant === 'primary' && (
        <motion.span 
          className="absolute inset-0 bg-gradient-to-r from-white/20 to-transparent"
          initial={{ x: '-100%' }}
          whileHover={{ x: '100%' }}
          transition={{ duration: 0.6, ease: easings.smooth }}
        />
      )}
      <span className="relative z-10 flex items-center justify-center gap-2">
        {isLoading ? (
          <>
            <motion.span
              className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full"
              animate={{ rotate: 360 }}
              transition={{ duration: 1, repeat: Infinity, ease: 'linear' }}
            />
            Loading...
          </>
        ) : (
          children
        )}
      </span>
    </motion.button>
  );
}
