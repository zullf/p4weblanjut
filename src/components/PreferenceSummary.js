import { useContext } from "react";
import { PreferenceContext } from "../context/HitungContext";

const PreferenceSummary = () => {
  const { theme, language, resetPreferences } = useContext(PreferenceContext);

  const themeText =
    theme === "light"
      ? "Tampilan cerah cocok untuk ruangan terang."
      : "Tampilan gelap nyaman untuk penggunaan malam hari.";

  const languageText =
    language === "id"
      ? "Semua teks ditampilkan dalam Bahasa Indonesia."
      : "All texts are shown in English.";

  return (
    <div>
      <h3>Ringkasan Preferensi</h3>
      <p>{themeText}</p>
      <p>{languageText}</p>
      <button onClick={resetPreferences}>Kembalikan ke default</button>
    </div>
  );
};

export default PreferenceSummary;

