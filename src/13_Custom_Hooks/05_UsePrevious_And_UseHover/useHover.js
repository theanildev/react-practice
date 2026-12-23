import { useRef, useState, useEffect } from 'react';

/**
 * Tracks whether a DOM element attached to the returned ref is currently hovered.
 */
export function useHover() {
  const ref = useRef(null);
  const [isHovered, setIsHovered] = useState(false);

  useEffect(() => {
    const node = ref.current;
    if (!node) return undefined;

    const handleEnter = () => setIsHovered(true);
    const handleLeave = () => setIsHovered(false);

    node.addEventListener('mouseenter', handleEnter);
    node.addEventListener('mouseleave', handleLeave);

    return () => {
      node.removeEventListener('mouseenter', handleEnter);
      node.removeEventListener('mouseleave', handleLeave);
    };
  }, []);

  return [ref, isHovered];
}
