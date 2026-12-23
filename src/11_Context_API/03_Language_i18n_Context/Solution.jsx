import React, { useState } from 'react';
import { LanguageProvider, useLanguage } from './LanguageContext';

function LanguageSwitcher() {
  const { lang, setLang, languages, t } = useLanguage();

  return (
    <div className="demo-between">
      <div className="demo-row">
        {languages.map((item) => (
          <button
            key={item.code}
            type="button"
            className={lang === item.code ? 'demo-pill-btn active' : 'demo-pill-btn'}
            onClick={() => setLang(item.code)}
          >
            {item.label}
          </button>
        ))}
      </div>
      <span className="demo-badge demo-badge-slate">
        {t('activeLabel')}: {lang.toUpperCase()}
      </span>
    </div>
  );
}

function TranslatedPreview() {
  const { t, lang } = useLanguage();
  const [clicks, setClicks] = useState(0);

  return (
    <div className="demo-card-muted demo-stack">
      <div>
        <h4 className="demo-title">{t('title')}</h4>
        <p className="demo-subtitle" style={{ marginBottom: 0 }}>
          {t('subtitle')}
        </p>
      </div>

      <div>
        <strong style={{ fontSize: 13 }}>{t('featuresHeading')}</strong>
        <ul style={{ margin: '6px 0 0', paddingLeft: 20, fontSize: 13 }}>
          <li>{t('f1')}</li>
          <li>{t('f2')}</li>
          <li>{t('f3')}</li>
        </ul>
      </div>

      <div className="demo-row">
        <button type="button" className="demo-btn demo-btn-primary" onClick={() => setClicks((c) => c + 1)}>
          {t('cta')}
        </button>
        {clicks > 0 && (
          <span className="demo-badge demo-badge-green">
            {t('clickedMsg')} (#{clicks})
          </span>
        )}
      </div>

      <div className="demo-muted" style={{ fontSize: 12 }}>
        Missing key fallback test (<code>t('missing_key')</code>): <code>{t('missing_key')}</code> · Locale:{' '}
        <code>{lang}</code>
      </div>
    </div>
  );
}

export default function Solution() {
  return (
    <div className="demo-card demo-stack">
      <div>
        <h3 className="demo-title">Language i18n Context</h3>
        <p className="demo-subtitle" style={{ marginBottom: 0 }}>
          Toggle between English, Hindi, and Spanish to watch translated strings update live.
        </p>
      </div>
      <LanguageProvider>
        <div className="demo-stack">
          <LanguageSwitcher />
          <TranslatedPreview />
        </div>
      </LanguageProvider>
    </div>
  );
}
