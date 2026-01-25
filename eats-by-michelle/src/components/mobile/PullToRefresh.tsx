import { motion } from 'framer-motion';
import { RefreshCw } from 'lucide-react';
import { useState, useCallback, type ReactNode } from 'react';

interface PullToRefreshProps {
  onRefresh: () => Promise<void>;
  children: ReactNode;
}

export default function PullToRefresh({ onRefresh, children }: PullToRefreshProps) {
  const [pulling, setPulling] = useState(false);
  const [refreshing, setRefreshing] = useState(false);
  const [pullDistance, setPullDistance] = useState(0);

  const handleDragEnd = useCallback(async (_event: any, info: any) => {
    if (info.offset.y > 80 && !refreshing) {
      setRefreshing(true);
      setPulling(false);
      await onRefresh();
      setRefreshing(false);
    }
    setPullDistance(0);
    setPulling(false);
  }, [refreshing, onRefresh]);

  const handleDrag = useCallback((_event: any, info: any) => {
    if (info.offset.y > 0 && window.scrollY === 0) {
      setPulling(true);
      setPullDistance(Math.min(info.offset.y, 100));
    }
  }, []);

  return (
    <div className="relative md:hidden">
      {/* Pull indicator */}
      <motion.div
        className="absolute top-0 left-0 right-0 flex items-center justify-center z-50 pointer-events-none"
        initial={{ y: -60, opacity: 0 }}
        animate={{ 
          y: pulling || refreshing ? 0 : -60,
          opacity: pulling || refreshing ? 1 : 0
        }}
        style={{
          height: pullDistance
        }}
      >
        <motion.div
          animate={{ 
            rotate: refreshing ? 360 : pullDistance * 3.6
          }}
          transition={{
            rotate: {
              repeat: refreshing ? Infinity : 0,
              duration: 1,
              ease: 'linear'
            }
          }}
          className="bg-white rounded-full p-3 shadow-lg"
        >
          <RefreshCw className={`w-6 h-6 ${refreshing ? 'text-orange-600' : 'text-neutral-600'}`} />
        </motion.div>
      </motion.div>

      {/* Content */}
      <motion.div
        drag="y"
        dragConstraints={{ top: 0, bottom: 0 }}
        dragElastic={{ top: 0.5, bottom: 0 }}
        onDrag={handleDrag}
        onDragEnd={handleDragEnd}
        className="touch-pan-y"
      >
        {children}
      </motion.div>
    </div>
  );
}
