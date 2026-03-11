import { useContext } from "react";
import { PreferenceContext } from "../context/HitungContext";

const LanguageSelector = () => {
  const { language, changeLanguage } = useContext(PreferenceContext);

  const handleChange = (event) => {
    changeLanguage(event.target.value);
  };

  return (
    <div>
      <label>
        Pilih Bahasa:{" "}
        <select value={language} onChange={handleChange}>
          <option value="id">Bahasa Indonesia</option>
          <option value="en">English</option>
        </select>
      </label>
    </div>
  );
};

export default LanguageSelector;

