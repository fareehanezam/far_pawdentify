import i18n from 'i18next';
import { initReactI18next } from 'react-i18next';
import LanguageDetector from 'i18next-browser-languagedetector';

import en from './locales/en.json';
import hi from './locales/hi.json';
import ur from './locales/ur.json';
import fr from './locales/fr.json';
import gu from './locales/gu.json';
import ml from './locales/ml.json';
import kn from './locales/kn.json';
import pa from './locales/pa.json';

const resources = {
  en: {
    translation: en,
  },
  hi: {
    translation: hi,
  },
  ur: {
    translation: ur,
  },
  fr: {
    translation: fr,
  },
  gu: {
    translation: gu,
  },
  ml: {
    translation: ml,
  },
  kn: {
    translation: kn,
  },
  pa: {
    translation: pa,
  },
};

i18n
  .use(LanguageDetector)
  .use(initReactI18next)
  .init({
    resources,
    fallbackLng: 'en',
    debug: true,

    interpolation: {
      escapeValue: false, // not needed for react as it escapes by default
    },
  });

export default i18n;
