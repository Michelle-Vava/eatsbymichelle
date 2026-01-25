import { motion } from 'framer-motion';

export default function SkeletonLoader() {
  return (
    <div className="md:hidden">
      {/* Header skeleton */}
      <div className="px-6 pt-24 pb-12">
        <div className="h-8 w-32 bg-neutral-200 rounded-lg mb-4 animate-pulse" />
        <div className="h-12 w-full bg-neutral-200 rounded-xl mb-3 animate-pulse" />
        <div className="h-12 w-3/4 bg-neutral-200 rounded-xl mb-6 animate-pulse" />
        <div className="flex gap-3">
          <div className="h-12 flex-1 bg-neutral-200 rounded-full animate-pulse" />
          <div className="h-12 flex-1 bg-neutral-200 rounded-full animate-pulse" />
        </div>
      </div>

      {/* Cards skeleton */}
      <div className="px-6 space-y-4">
        {[1, 2, 3].map((i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.1 }}
            className="bg-neutral-100 rounded-2xl p-6 animate-pulse"
          >
            <div className="flex items-center gap-4 mb-4">
              <div className="w-16 h-16 bg-neutral-200 rounded-2xl" />
              <div className="flex-1">
                <div className="h-4 w-32 bg-neutral-200 rounded mb-2" />
                <div className="h-3 w-full bg-neutral-200 rounded" />
              </div>
            </div>
            <div className="space-y-2">
              <div className="h-3 w-full bg-neutral-200 rounded" />
              <div className="h-3 w-5/6 bg-neutral-200 rounded" />
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  );
}

// Shimmer effect for loading
export function ShimmerCard() {
  return (
    <div className="relative overflow-hidden bg-neutral-100 rounded-2xl p-6">
      <div className="absolute inset-0 -translate-x-full animate-shimmer bg-gradient-to-r from-transparent via-white/60 to-transparent" />
      <div className="space-y-3">
        <div className="h-4 w-3/4 bg-neutral-200 rounded" />
        <div className="h-4 w-full bg-neutral-200 rounded" />
        <div className="h-4 w-5/6 bg-neutral-200 rounded" />
      </div>
    </div>
  );
}
