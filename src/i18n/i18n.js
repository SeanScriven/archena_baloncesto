import i18n from "i18next";
import { initReactI18next } from "react-i18next";

// Import language files
import en from "./en";
import es from "./es";

i18n
  .use(initReactI18next)
  .init({
  resources: {
    en: { translation: en },
    es: { translation: es },
  },
  lng: "es", // default language
  fallbackLng: "es",
  interpolation: { escapeValue: false },
});

export default i18n;