import styles from "../header.module.scss";

const Brand = ({ theme, onToggleTheme }) => (
  <div className={styles.brandRow}>
    <h1>TIEFFE artworks</h1>
    <button className={styles.themeToggle} onClick={onToggleTheme}>
      {theme === "light" ? "Night" : "Day"}
    </button>
  </div>
);

export default Brand;
