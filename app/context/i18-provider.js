'use client';

import { useEffect } from 'react';
import i18n from 'i18next';
import Backend from 'i18next-http-backend';
import LanguageDetector from 'i18next-browser-languagedetector';
import { initReactI18next } from 'react-i18next';
import { I18nextProvider } from 'react-i18next';

const I18nProvider = ({ children, lng }) => {
  useEffect(() => {
    if (!i18n.isInitialized) {
      i18n
        .use(Backend)
        .use(LanguageDetector)
        .use(initReactI18next)
        .init({
          lng: lng || 'uz',
          fallbackLng: 'uz',
          debug: process.env.NODE_ENV === 'development',
          detection: {
            order: ['queryString', 'cookie'],
            cache: ['cookie'],
          },
          interpolation: {
            escapeValue: false,
          },
        });
    }
  }, [lng]);

  return <I18nextProvider i18n={i18n}>{children}</I18nextProvider>;
};

export default I18nProvider;