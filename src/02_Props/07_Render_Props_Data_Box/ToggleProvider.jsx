import { useState } from 'react';

// Headless provider component: owns toggle state, delegates UI to children(state)
export default function ToggleProvider({ initialOpen = false, children }) {
  const [isOpen, setIsOpen] = useState(initialOpen);

  const api = {
    isOpen,
    toggle: () => setIsOpen((prev) => !prev),
    open: () => setIsOpen(true),
    close: () => setIsOpen(false),
  };

  return children(api);
}
