import { defineStore } from "pinia";

export const usePreferenceStore = defineStore("preference", {
  state: () => ({
    theme: "light", // "light" atau "dark"
    language: "en", // contoh: "en", "id"
  }),
  actions: {
    toggleTheme() {
      this.theme = this.theme === "light" ? "dark" : "light";
    },
    changeLanguage(newLanguage) {
      this.language = newLanguage;
    },
    resetPreferences() {
      this.theme = "light";
      this.language = "en";
    },
  },
});

