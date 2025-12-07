"use client";
import Link from "next/link";
import styles from "@/app/components/ui/Navbar.module.scss";
import Image from "next/image";
import { useWeatherStore } from "@/app/store/weatherStore";

export default function Navbar() {
  // 1. Get the action and the current query value
  const setSearchQuery = useWeatherStore.use.setSearchQuery();
  const searchQuery = useWeatherStore.use.searchQuery();

  const date = new Date();
  const dayMonth = date.toLocaleDateString("en-GB", {
    day: "numeric",
    month: "long",
  });
  const weekday = date.toLocaleDateString("en-GB", { weekday: "long" });
  const finalDate = `${dayMonth}, ${weekday}`;

  return (
    <header className={styles.navbar}>
      <div className={styles.logo}>
        <Link href="/" className={styles.logoLink}>
          <Image src="/icon.svg" alt="Weather Icon" width={40} height={40} />
          <span className={styles.logoText}>Weather Dashboard</span>
        </Link>
      </div>

      <div className={styles.dateDisplay} suppressHydrationWarning>
        {finalDate}
      </div>

      <div className={styles.searchContainer}>
        <div className={styles.inputWrapper}>
          <Image
            src="/search.svg"
            alt="Search"
            width={20}
            height={20}
            className={styles.searchIcon}
          />
          <input
            type="text"
            placeholder="Search city..."
            className={styles.searchInput}
            // 2. Bind value to store and update on every keystroke
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
          />
        </div>
      </div>
    </header>
  );
}
