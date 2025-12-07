import { useState } from "react";
import { useWeatherStore } from "@/app/store/weatherStore";
import { capitalize } from "@/app/utils/utils";
import styles from "@/app/components/ui/AddCity.module.scss";

export default function AddCity() {
  const [input, setInput] = useState("");
  const addCity = useWeatherStore.use.addCity();
  const isLoading = useWeatherStore.use.isLoading();

  const handleAdd = async () => {
    if (!input) return;
    await addCity(capitalize(input));
    setInput("");
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "Enter") {
      handleAdd();
    }
  };

  return (
    <div className={styles.card}>
      <div className={styles.inputGroup}>
        <input
          value={input}
          onChange={(e) => setInput(e.target.value)}
          onKeyDown={handleKeyDown}
          placeholder="Enter city name"
          className={styles.searchInput}
          required
        />
      </div>

      <button
        onClick={handleAdd}
        disabled={isLoading}
        className={styles.addButton}
      >
        {isLoading ? "Adding..." : "Add city"}
      </button>
    </div>
  );
}
