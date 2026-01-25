import { motion } from 'framer-motion';
import type { ReactNode } from 'react';

interface ScrollSnapContainerProps {
  children: ReactNode;
  className?: string;
}

// Horizontal scroll snap (like Instagram stories/reels)
export function HorizontalScrollSnap({ children, className = '' }: ScrollSnapContainerProps) {
  return (
    <div
      className={`
        flex overflow-x-auto snap-x snap-mandatory
        scrollbar-hide
        gap-4 px-6 py-4
        -mx-6
        ${className}
      `}
      style={{
        scrollbarWidth: 'none',
        msOverflowStyle: 'none',
      }}
    >
      {children}
    </div>
  );
}

// Vertical scroll snap (like TikTok)
export function VerticalScrollSnap({ children, className = '' }: ScrollSnapContainerProps) {
  return (
    <div
      className={`
        overflow-y-auto snap-y snap-mandatory
        h-screen
        scrollbar-hide
        ${className}
      `}
      style={{
        scrollbarWidth: 'none',
        msOverflowStyle: 'none',
      }}
    >
      {children}
    </div>
  );
}

// Snap item (for both horizontal and vertical)
export function SnapItem({
  children,
  className = '',
}: {
  children: ReactNode;
  className?: string;
}) {
  return (
    <div className={`snap-center snap-always flex-shrink-0 ${className}`}>
      {children}
    </div>
  );
}

// Service card with snap
export function ServiceSnapCard({
  icon,
  title,
  description,
  image,
}: {
  icon: string;
  title: string;
  description: string;
  image?: string;
}) {
  return (
    <SnapItem className="w-[85vw] md:w-auto">
      <motion.div
        whileTap={{ scale: 0.98 }}
        className="
          relative overflow-hidden
          rounded-3xl
          bg-white shadow-xl shadow-neutral-900/10
          h-[400px]
          cursor-pointer
        "
      >
        {image ? (
          <div className="absolute inset-0">
            <img
              src={image}
              alt={title}
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent" />
          </div>
        ) : (
          <div className="absolute inset-0 bg-gradient-to-br from-orange-500 to-orange-600" />
        )}

        <div className="relative h-full flex flex-col justify-end p-6 text-white">
          <div className="text-5xl mb-3">{icon}</div>
          <h3 className="text-2xl font-bold mb-2">{title}</h3>
          <p className="text-white/90 text-sm line-clamp-2">{description}</p>
          
          <motion.button
            whileTap={{ scale: 0.95 }}
            className="
              mt-4 px-6 py-3 rounded-full
              bg-white text-neutral-900
              font-semibold text-sm
              shadow-lg
              self-start
            "
          >
            Learn More
          </motion.button>
        </div>
      </motion.div>
    </SnapItem>
  );
}

// Add to global CSS for hiding scrollbars
export const scrollSnapStyles = `
  .scrollbar-hide::-webkit-scrollbar {
    display: none;
  }
  .scrollbar-hide {
    -ms-overflow-style: none;
    scrollbar-width: none;
  }
`;
