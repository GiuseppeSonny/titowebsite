import styles from "../header.module.scss";
import { NavLink } from "react-router-dom";

const menuList = [
  { name: "Home", path: "/" },
  { name: "About", path: "/about" },
  { name: "Contacts", path: "/contacts" },
  { name: "Products", path: "/products" },
];

const MenuLinks = () =>
  menuList.map((item, index) => (
    <li key={index}>
      <NavLink
        to={item.path}
        className={({ isActive }) => (isActive ? styles.active : "")}
      >
        {item.name}
      </NavLink>{" "}
    </li>
  ));

export default MenuLinks;
