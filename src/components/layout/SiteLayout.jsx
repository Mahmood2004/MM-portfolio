import { useEffect, useRef, useState } from "react";
import { flushSync } from "react-dom";
import "../../styles/base.css";
import { Footer } from "./Footer.jsx";
import { Header } from "./Header.jsx";
import { PhoneMenu } from "./PhoneMenu.jsx";
import styles from "./SiteLayout.module.css";

/**
 * The frame every page shares. "current" is the section the page belongs to,
 * "footerLine" separates the footer from a page that ends in the same colour.
 */
export function SiteLayout({ current, footerLine = false, children }) {
  const [menuOpen, setMenuOpen] = useState(false);
  const menuButton = useRef(null);

  useEffect(() => {
    if (!menuOpen) return;
    const onKeyDown = (event) => {
      if (event.key !== "Escape") return;
      setMenuOpen(false);
      menuButton.current.focus();
    };
    document.addEventListener("keydown", onKeyDown);
    return () => document.removeEventListener("keydown", onKeyDown);
  }, [menuOpen]);

  return (
    <div className={styles.site} data-menu-open={menuOpen || undefined}>
      <Header
        current={current}
        menuOpen={menuOpen}
        menuButton={menuButton}
        onToggleMenu={() => setMenuOpen((open) => !open)}
      />
      {/* The page has to be back on screen before the browser can scroll to one of its sections. */}
      <PhoneMenu open={menuOpen} onNavigate={() => flushSync(() => setMenuOpen(false))} />
      <main>{children}</main>
      <Footer line={footerLine} />
    </div>
  );
}
