import styles from "../header.module.scss";
import { NavLink } from "react-router-dom";
import { useState } from "react";

const worksSubpages = [
  { name: "Works", path: "/works" },
  { name: "Internal", path: "/works/internal" },
  { name: "External", path: "/works/external" },
];

const WorksDropdown = () => {
  const [open, setOpen] = useState(false);

  return (
    <li
      className={styles.worksDropdown}
      onMouseEnter={() => setOpen(true)}
      onMouseLeave={() => setOpen(false)}
    >
      <span className={styles.worksBtn}>Works</span>
      {open && (
        <div className={styles.dropdownMenu}>
          {worksSubpages.map((sub) => (
            <NavLink
              key={sub.path}
              to={sub.path}
              className={({ isActive }) => (isActive ? styles.active : "")}
            >
              {sub.name}
            </NavLink>
          ))}
        </div>
      )}
    </li>
  );
};

export default WorksDropdown;
