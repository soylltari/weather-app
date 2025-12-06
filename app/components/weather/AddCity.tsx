import { useState } from "react";
import { useWeatherStore } from "@/app/store/weatherStore";
import { capitalize } from "@/app/utils/utils";

export default function AddCity() {
  const [input, setInput] = useState("");
  const addCity = useWeatherStore.use.addCity();
  const isLoading = useWeatherStore.use.isLoading();
  const error = useWeatherStore.use.error();

  const handleAdd = async () => {
    if (!input) return;
    await addCity(capitalize(input));
    setInput("");
  };

  return (
    <div>
      <input value={input} onChange={(e) => setInput(e.target.value)} />
      <button onClick={handleAdd} disabled={isLoading}>
        {isLoading ? "Adding..." : "Add City"}
      </button>
      {error && <p className="error">{error}</p>}
    </div>
  );
}
