import { useWeatherStore } from "@/app/store/weatherStore";
import styles from "@/app/components/ui/ErrorToast.module.scss";
import Image from "next/image";

export default function ErrorToast() {
  const error = useWeatherStore.use.error();
  const clearError = useWeatherStore.use.clearError();

  if (!error) return null;

  return (
    <div className={styles.toast} role="alert">
      <Image src="/error.svg" alt="Error" width={20} height={20} />

      <div className={styles.content}>
        <h4 className={styles.title}>Error notification</h4>
        <p className={styles.message}>{error}</p>
      </div>
      <button
        onClick={clearError}
        className={styles.closeButton}
        aria-label="Close error"
      >
        ✕
      </button>
    </div>
  );
}
