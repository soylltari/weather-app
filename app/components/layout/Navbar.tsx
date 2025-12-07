"use client";
import Link from "next/link";
import styles from "@/app/components/ui/Navbar.module.scss";
import Image from "next/image";
import { useWeatherStore } from "@/app/store/weatherStore";
import { useState } from "react";

export default function Navbar() {
  const [isSearchOpen, setIsSearchOpen] = useState(false);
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
      <div
        className={`${styles.logo} ${isSearchOpen ? styles.hiddenOnMobile : ""}`}
      >
        <Link href="/" className={styles.logoLink}>
          <Image src="/icon.svg" alt="Weather Icon" width={40} height={40} />
          <span className={styles.logoText}>Weather Dashboard</span>
        </Link>
      </div>

      <div className={styles.rightContainer}>
        {/* Date Display */}
        <div className={styles.dateDisplay} suppressHydrationWarning>
          {finalDate}
        </div>

        {/* 2. Mobile Search Toggle: Visible only on mobile when search is closed */}
        {!isSearchOpen && (
          <button
            className={styles.mobileSearchToggle}
            onClick={() => setIsSearchOpen(true)}
            aria-label="Open search"
          >
            <Image src="/search.svg" alt="Search" width={24} height={24} />
          </button>
        )}

        {/* 3. Search Container: Classes change based on state */}
        <div
          className={`${styles.searchContainer} ${isSearchOpen ? styles.active : ""}`}
        >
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
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              // Auto-focus when opened on mobile could be added via ref
            />

            {/* Close Button: Visible only when search is active on mobile */}
            {isSearchOpen && (
              <button
                className={styles.closeSearch}
                onClick={() => setIsSearchOpen(false)}
              >
                ✕
              </button>
            )}
          </div>
        </div>
      </div>
    </header>
  );
}
