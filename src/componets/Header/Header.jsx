import styles from "./header.module.scss";
import Brand from "./elements/Brand";
import MenuLinks from "./elements/MenuLinks";
import WorksDropdown from "./elements/WorksDropdown";
import UserActions from "./elements/UserActions";

const Header = ({ theme = "dark", onToggleTheme }) => (
  <nav className={styles.navbarContainer}>
    <Brand theme={theme} onToggleTheme={onToggleTheme} />
    <div className={styles.navRight}>
      <ul className={styles.menuList}>
        <MenuLinks />
        <WorksDropdown />
        <UserActions />
      </ul>
    </div>
  </nav>
);

export default Header;
