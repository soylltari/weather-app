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
        <svg
          width="16"
          height="16"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <line x1="18" y1="6" x2="6" y2="18"></line>
          <line x1="6" y1="6" x2="18" y2="18"></line>
        </svg>
      </button>
    </div>
  );
}
