import React, { useState } from 'react';
import ActionButton from './ActionButton';

export default function Solution() {
  const [isSaving, setIsSaving] = useState(false);
  const [statusMsg, setStatusMsg] = useState('Click any button variant to inspect its behavior.');

  const simulateAsyncSave = () => {
    setIsSaving(true);
    setStatusMsg('Saving changes (loading=true disables the button)...');
    setTimeout(() => {
      setIsSaving(false);
      setStatusMsg('Save complete! Button is active again.');
    }, 1200);
  };

  return (
    <div className="demo-stack">
      <div className="demo-card demo-stack">
        <div>
          <h3 className="demo-title">Button Variants (<code>size="md"</code>)</h3>
          <div className="demo-row">
            <ActionButton onClick={() => setStatusMsg('Clicked Default variant')}>
              Default
            </ActionButton>
            <ActionButton
              variant="primary"
              title="Forwarded native title attribute"
              onClick={() => setStatusMsg('Clicked Primary (hover for forwarded title tooltip!)')}
            >
              Primary
            </ActionButton>
            <ActionButton
              variant="success"
              onClick={() => setStatusMsg('Clicked Success variant')}
            >
              Success
            </ActionButton>
            <ActionButton
              variant="warning"
              onClick={() => setStatusMsg('Clicked Warning variant')}
            >
              Warning
            </ActionButton>
            <ActionButton
              variant="danger"
              onClick={() => setStatusMsg('Clicked Danger variant')}
            >
              Danger
            </ActionButton>
          </div>
        </div>

        <div>
          <h4 className="demo-title">Small Size (<code>size="sm"</code>)</h4>
          <div className="demo-row">
            <ActionButton size="sm" variant="primary" onClick={() => setStatusMsg('Small Primary')}>
              Small Primary
            </ActionButton>
            <ActionButton size="sm" variant="success" onClick={() => setStatusMsg('Small Success')}>
              Small Success
            </ActionButton>
            <ActionButton size="sm" variant="danger" onClick={() => setStatusMsg('Small Danger')}>
              Small Danger
            </ActionButton>
          </div>
        </div>

        <div>
          <h4 className="demo-title">Loading, Disabled &amp; Forwarded Props</h4>
          <div className="demo-row">
            <ActionButton
              variant="primary"
              loading={isSaving}
              onClick={simulateAsyncSave}
              data-action="save-demo"
            >
              Save Changes
            </ActionButton>

            <ActionButton
              variant="danger"
              disabled
              title="This action is disabled"
              aria-label="Delete disabled item"
            >
              Disabled Delete
            </ActionButton>
          </div>
        </div>
      </div>

      <div className="demo-alert demo-alert-info">
        <strong>Last Action:</strong> {statusMsg}
      </div>
    </div>
  );
}
