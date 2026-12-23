import { useState, useEffect } from 'react';

const getSize = () => ({
  width: typeof window !== 'undefined' ? window.innerWidth : 1024,
  height: typeof window !== 'undefined' ? window.innerHeight : 768,
});

/**
 * Tracks live browser viewport width and height with proper resize listener cleanup.
 */
export function useWindowSize() {
  const [size, setSize] = useState(getSize);

  useEffect(() => {
    const handleResize = () => {
      setSize(getSize());
    };

    window.addEventListener('resize', handleResize);
    // Ensure initial sync if window changed before effect attached
    handleResize();

    return () => window.removeEventListener('resize', handleResize);
  }, []);

  return size;
}
