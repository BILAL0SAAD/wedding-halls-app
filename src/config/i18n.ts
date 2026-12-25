import i18n from "i18next";
import { initReactI18next } from "react-i18next";
import * as Localization from "expo-localization";
import { I18nManager, Platform } from "react-native";
import AsyncStorage from "@react-native-async-storage/async-storage";
import en from "../locales/en.json";
import ar from "../locales/ar.json";

const LANGUAGE_KEY = "@app_language";

// Get device language
const deviceLanguage = Localization.getLocales()[0]?.languageCode ?? "en";

// Initialize i18n
const initI18n = async () => {
  const savedLanguage = await AsyncStorage.getItem(LANGUAGE_KEY);
  const initialLanguage = savedLanguage || deviceLanguage;

  i18n.use(initReactI18next).init({
    compatibilityJSON: "v3",
    resources: {
      en: { translation: en },
      ar: { translation: ar },
    },
    lng: initialLanguage,
    fallbackLng: "en",
    interpolation: {
      escapeValue: false,
    },
  });

  // Set initial RTL based on saved/device language
  const isRTL = initialLanguage === "ar";
  if (I18nManager.isRTL !== isRTL) {
    I18nManager.allowRTL(isRTL);
    I18nManager.forceRTL(isRTL);
  }
};

initI18n();

// Handle RTL for Arabic
export const changeLanguage = async (lang: "en" | "ar") => {
  const isRTL = lang === "ar";

  // Save language preference
  await AsyncStorage.setItem(LANGUAGE_KEY, lang);

  // Update i18next language
  await i18n.changeLanguage(lang);

  // Update RTL layout if needed
  if (I18nManager.isRTL !== isRTL) {
    I18nManager.allowRTL(isRTL);
    I18nManager.forceRTL(isRTL);

    // Return true to indicate app needs restart
    return true;
  }

  return false;
};

export default i18n;
