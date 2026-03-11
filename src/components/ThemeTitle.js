import { useContext } from "react";
import { PreferenceContext } from "../context/HitungContext";

const ThemeTitle = () => {
  const { theme, language } = useContext(PreferenceContext);

  const themeLabel = theme === "light" ? "Terang" : "Gelap";
  const languageLabel = language === "id" ? "Bahasa Indonesia" : "English";

  return (
    <div>
      <h2>Pengaturan Tampilan Aplikasi</h2>
      <p>Tema aktif: {themeLabel}</p>
      <p>Bahasa aktif: {languageLabel}</p>
    </div>
  );
};

export default ThemeTitle;

