import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';

export default function ScrollToTop() {
  const { pathname, hash } = useLocation();

  useEffect(() => {
    // Skip scroll reset when navigating to a hash (e.g. /#gallery)
    if (hash) return;

    // Delay scroll to let AnimatePresence exit animation finish
    const timeout = setTimeout(() => {
      window.scrollTo({ top: 0, left: 0 });
    }, 350);

    return () => clearTimeout(timeout);
  }, [pathname, hash]);

  return null;
}
