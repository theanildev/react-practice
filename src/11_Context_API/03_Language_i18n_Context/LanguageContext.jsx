import React, { createContext, useCallback, useContext, useMemo, useState } from 'react';

const DICTIONARIES = {
  en: {
    code: 'en',
    label: 'English',
    title: 'Welcome to React Practice',
    subtitle: 'Switch languages live using React Context and a dictionary helper.',
    featuresHeading: 'What you can learn',
    f1: 'Share locale state without prop drilling',
    f2: 'Provide automatic English fallback for missing keys',
    f3: 'Update every translated component instantly',
    cta: 'Get Started',
    clickedMsg: 'Action triggered in English!',
    activeLabel: 'Active Language',
  },
  hi: {
    code: 'hi',
    label: 'हिन्दी (Hindi)',
    title: 'रिएक्ट प्रैक्टिस में आपका स्वागत है',
    subtitle: 'React Context और डिक्शनरी हेल्पर के साथ भाषा तुरंत बदलें।',
    featuresHeading: 'आप क्या सीखेंगे',
    f1: 'प्रॉप ड्रिलिंग के बिना भाषा स्टेट साझा करें',
    f2: 'लापता कुंजियों के लिए अंग्रेज़ी फ़ॉलबैक पाएं',
    f3: 'सभी अनुवादित घटकों को तुरंत अपडेट करें',
    cta: 'शुरू करें',
    clickedMsg: 'हिन्दी में क्रिया सफलतापूर्वक हुई!',
    activeLabel: 'सक्रिय भाषा',
  },
  es: {
    code: 'es',
    label: 'Español (Spanish)',
    title: 'Bienvenido a React Practice',
    subtitle: 'Cambia de idioma en vivo usando React Context y un diccionario.',
    featuresHeading: 'Lo que aprenderás',
    f1: 'Comparte el idioma sin pasar props en cadena',
    f2: 'Incluye respaldo automático en inglés si falta una clave',
    f3: 'Actualiza todos los componentes traducidos al instante',
    cta: 'Comenzar',
    clickedMsg: '¡Acción ejecutada en español!',
    activeLabel: 'Idioma activo',
  },
};

const LanguageContext = createContext(null);

export function LanguageProvider({ children }) {
  const [lang, setLang] = useState('en');

  // Translation helper falls back to English, then to the raw key
  const t = useCallback(
    (key) => {
      return DICTIONARIES[lang]?.[key] ?? DICTIONARIES.en[key] ?? key;
    },
    [lang]
  );

  const value = useMemo(
    () => ({
      lang,
      setLang,
      t,
      languages: Object.values(DICTIONARIES).map(({ code, label }) => ({ code, label })),
    }),
    [lang, t]
  );

  return <LanguageContext.Provider value={value}>{children}</LanguageContext.Provider>;
}

export function useLanguage() {
  const ctx = useContext(LanguageContext);
  if (!ctx) {
    throw new Error('useLanguage must be used inside a <LanguageProvider>.');
  }
  return ctx;
}
