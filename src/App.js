import React from "react";
import { PreferenceProvider } from "./context/HitungContext";
import ThemeTitle from "./components/ThemeTitle";
import ThemeToggleButton from "./components/ThemeToggleButton";
import LanguageSelector from "./components/LanguageSelector";
import PreferenceSummary from "./components/PreferenceSummary";
import PreferencePreview from "./components/PreferencePreview";

function App() {
  return (
    <PreferenceProvider>
      <div
        style={{
          maxWidth: "600px",
          marginLeft: "10px",
          marginRight: "10px",
          padding: "24px",
        }}
      >
        <h1>Aplikasi Preferensi (Context API)</h1>
        <ThemeTitle />
        <ThemeToggleButton />
        <LanguageSelector />
        <PreferenceSummary />
        <PreferencePreview />
      </div>
    </PreferenceProvider>
  );
}
export default App;
