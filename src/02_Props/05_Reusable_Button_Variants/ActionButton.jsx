import React from 'react';

const VARIANT_CLASSES = {
  default: 'demo-btn',
  primary: 'demo-btn demo-btn-primary',
  success: 'demo-btn demo-btn-success',
  danger: 'demo-btn demo-btn-danger',
  warning: 'demo-btn demo-btn-warning',
};

export default function ActionButton({
  variant = 'default',
  size = 'md',
  loading = false,
  disabled = false,
  type = 'button',
  className = '',
  children,
  ...rest // Collects all remaining native attributes (onClick, title, aria-label, data-*, etc.)
}) {
  const baseClass = VARIANT_CLASSES[variant] || VARIANT_CLASSES.default;
  const sizeClass = size === 'sm' ? 'demo-btn-sm' : '';
  const combinedClassName = [baseClass, sizeClass, className].filter(Boolean).join(' ');

  return (
    <button
      type={type}
      className={combinedClassName}
      disabled={disabled || loading}
      aria-busy={loading || undefined}
      {...rest}
    >
      {loading ? 'Loading...' : children}
    </button>
  );
}
