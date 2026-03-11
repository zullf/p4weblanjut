import React, { createContext, useState } from "react";

export const PreferenceContext = createContext();

export const PreferenceProvider = ({ children }) => {
  const [theme, setTheme] = useState("light"); // "light" atau "dark"
  const [language, setLanguage] = useState("id"); // "id" atau "en"

  const toggleTheme = () => {
    setTheme((prev) => (prev === "light" ? "dark" : "light"));
  };

  const changeLanguage = (newLang) => {
    setLanguage(newLang);
  };

  const resetPreferences = () => {
    setTheme("light");
    setLanguage("id");
  };

  return (
    <PreferenceContext.Provider
      value={{
        theme,
        language,
        toggleTheme,
        changeLanguage,
        resetPreferences,
      }}
    >
      {children}
    </PreferenceContext.Provider>
  );
};
