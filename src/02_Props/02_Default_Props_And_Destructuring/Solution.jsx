import React, { useState } from 'react';
import AlertBanner from './AlertBanner';

export default function Solution() {
  const [dismissed, setDismissed] = useState({});

  const dismissBanner = (id) => {
    setDismissed((prev) => ({ ...prev, [id]: true }));
  };

  const resetAll = () => setDismissed({});

  return (
    <div className="demo-stack">
      <div className="demo-between">
        <div>
          <h3 className="demo-title">AlertBanner Default Props Demo</h3>
          <p className="demo-subtitle" style={{ marginBottom: 0 }}>
            Every banner below uses the same component with different subsets of props.
          </p>
        </div>
        <button type="button" className="demo-btn demo-btn-sm" onClick={resetAll}>
          Reset Dismissed
        </button>
      </div>

      {/* 1. Zero props passed — all ES6 defaults kick in */}
      <div>
        <span className="demo-label">
          <code>&lt;AlertBanner /&gt;</code> (all defaults)
        </span>
        <AlertBanner />
      </div>

      {/* 2. Only message passed */}
      <div>
        <span className="demo-label">
          <code>&lt;AlertBanner message="Session will expire in 5 minutes." /&gt;</code>
        </span>
        <AlertBanner message="Session will expire in 5 minutes." />
      </div>

      {/* 3. Custom success alert with dismiss button */}
      {!dismissed.success && (
        <div>
          <span className="demo-label">
            <code>type="success" dismissible</code>
          </span>
          <AlertBanner
            title="Changes Saved"
            message="Your profile settings were updated successfully."
            type="success"
            dismissible
            onDismiss={() => dismissBanner('success')}
          />
        </div>
      )}

      {/* 4. Warning alert */}
      {!dismissed.warning && (
        <div>
          <span className="demo-label">
            <code>type="warning" dismissible</code>
          </span>
          <AlertBanner
            title="Storage Almost Full"
            message="You have used 92% of your available workspace quota."
            type="warning"
            dismissible
            onDismiss={() => dismissBanner('warning')}
          />
        </div>
      )}

      {/* 5. Error alert */}
      {!dismissed.error && (
        <div>
          <span className="demo-label">
            <code>type="error"</code>
          </span>
          <AlertBanner
            title="Upload Failed"
            message="Please choose a PNG or JPG file smaller than 5 MB."
            type="error"
          />
        </div>
      )}
    </div>
  );
}
