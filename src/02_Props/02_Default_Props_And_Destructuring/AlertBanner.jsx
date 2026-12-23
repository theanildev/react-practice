import React from 'react';

const TYPE_TO_CLASS = {
  info: 'demo-alert demo-alert-info',
  success: 'demo-alert demo-alert-success',
  warning: 'demo-alert demo-alert-warning',
  error: 'demo-alert demo-alert-error',
};

// ES6 destructuring with default parameter values replaces legacy defaultProps
export default function AlertBanner({
  title = 'Notice',
  message = 'No additional details provided.',
  type = 'info',
  dismissible = false,
  onDismiss,
}) {
  const alertClass = TYPE_TO_CLASS[type] || TYPE_TO_CLASS.info;

  return (
    <div className={alertClass} role="alert">
      <div className="demo-between">
        <div>
          <strong>{title}:</strong> {message}
        </div>
        {dismissible && onDismiss && (
          <button
            type="button"
            className="demo-btn demo-btn-sm"
            onClick={onDismiss}
          >
            Dismiss
          </button>
        )}
      </div>
    </div>
  );
}
