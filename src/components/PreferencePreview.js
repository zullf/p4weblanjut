import { useContext } from "react";
import { PreferenceContext } from "../context/HitungContext";

const PreferencePreview = () => {
  const { theme, language } = useContext(PreferenceContext);

  const style = {
    padding: "16px",
    marginTop: "12px",
    borderRadius: "8px",
    backgroundColor: theme === "light" ? "#f5f5f5" : "#222",
    color: theme === "light" ? "#000" : "#fff",
  };

  const greeting =
    language === "id" ? "Selamat datang di aplikasi Anda!" : "Welcome to your app!";

  return (
    <div style={style}>
      <strong>Pratinjau Tampilan:</strong>
      <p>{greeting}</p>
      <p>
        Tema: {theme === "light" ? "Terang" : "Gelap"} | Bahasa:{" "}
        {language === "id" ? "Bahasa Indonesia" : "English"}
      </p>
    </div>
  );
};

export default PreferencePreview;

