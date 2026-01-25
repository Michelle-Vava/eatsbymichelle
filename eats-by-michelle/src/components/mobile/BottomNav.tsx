import { motion } from 'framer-motion';
import { Home, Utensils, Calendar, Menu } from 'lucide-react';
import { Link, useLocation } from 'react-router-dom';
import { useState } from 'react';

const navItems = [
  { icon: Home, label: 'Home', path: '/' },
  { icon: Utensils, label: 'Meal Prep', path: '/meal-prep' },
  { icon: Calendar, label: 'Book', path: '#booking' },
  { icon: Menu, label: 'Gallery', path: '/#gallery' },
];

export default function BottomNav() {
  const location = useLocation();
  const [activeIndex, setActiveIndex] = useState(0);

  const isActive = (path: string) => {
    if (path.startsWith('#')) return false;
    return location.pathname === path;
  };

  return (
    <motion.nav
      initial={{ y: 100 }}
      animate={{ y: 0 }}
      transition={{ type: 'spring', stiffness: 260, damping: 20 }}
      className="md:hidden fixed bottom-0 left-0 right-0 z-50 bg-white/95 backdrop-blur-xl border-t border-neutral-200 shadow-2xl"
      style={{
        paddingBottom: 'max(var(--safe-area-inset-bottom), 0.75rem)',
        paddingLeft: 'var(--safe-area-inset-left)',
        paddingRight: 'var(--safe-area-inset-right)'
      }}
    >
      {/* Active indicator background */}
      <motion.div
        className="absolute top-0 h-1 bg-gradient-to-r from-orange-600 to-orange-500 rounded-full"
        initial={false}
        animate={{
          left: `${(activeIndex / navItems.length) * 100}%`,
          width: `${100 / navItems.length}%`,
        }}
        transition={{ type: 'spring', stiffness: 380, damping: 30 }}
      />

      <div className="flex items-center justify-around px-2 pt-2 pb-1">
        {navItems.map((item, index) => {
          const Icon = item.icon;
          const active = isActive(item.path);
          const isHash = item.path.startsWith('#');

          const content = (
            <motion.div
              onClick={() => setActiveIndex(index)}
              whileTap={{ scale: 0.9 }}
              className="flex flex-col items-center gap-1 py-2 px-4 rounded-2xl transition-colors relative"
            >
              {/* Active background pill */}
              {active && (
                <motion.div
                  layoutId="activeTab"
                  className="absolute inset-0 bg-orange-50 rounded-2xl"
                  transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                />
              )}

              {/* Icon with active state */}
              <motion.div
                animate={{
                  scale: active ? 1.1 : 1,
                  y: active ? -2 : 0,
                }}
                transition={{ type: 'spring', stiffness: 400, damping: 17 }}
                className="relative z-10"
              >
                <Icon
                  className={`w-6 h-6 transition-colors ${
                    active ? 'text-orange-600' : 'text-neutral-400'
                  }`}
                  strokeWidth={active ? 2.5 : 2}
                />
              </motion.div>

              {/* Label */}
              <span
                className={`text-xs font-semibold transition-colors relative z-10 ${
                  active ? 'text-orange-600' : 'text-neutral-500'
                }`}
              >
                {item.label}
              </span>

              {/* Active dot indicator */}
              {active && (
                <motion.div
                  layoutId="activeDot"
                  className="absolute -top-0.5 w-1 h-1 bg-orange-600 rounded-full"
                  transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                />
              )}
            </motion.div>
          );

          return isHash ? (
            <a key={item.path} href={item.path}>
              {content}
            </a>
          ) : (
            <Link key={item.path} to={item.path}>
              {content}
            </Link>
          );
        })}
      </div>
    </motion.nav>
  );
}
