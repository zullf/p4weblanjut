import { useContext } from "react";
import { PreferenceContext } from "../context/HitungContext";

const ThemeToggleButton = () => {
  const { theme, toggleTheme } = useContext(PreferenceContext);

  return (
    <button onClick={toggleTheme}>
      Ubah ke tema {theme === "light" ? "gelap" : "terang"}
    </button>
  );
};

export default ThemeToggleButton;

