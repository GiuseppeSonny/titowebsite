import styles from "../header.module.scss";
import { useNavigate, useLocation } from "react-router-dom";
import { useAuth } from "../../../context/AuthContext";

const UserActions = () => {
  const { isAdmin, user, logout, loginWithGoogle } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const onAdminPage = location.pathname.startsWith("/admin");

  return (
    <>
      {isAdmin && (
        <li>
          <button className={styles.adminBtn} onClick={() => navigate("/admin")}>
            ⚡ Admin
          </button>
        </li>
      )}
      {!isAdmin && (
        <li>
          <button 
            className={styles.devBtn}
            onClick={loginWithGoogle}
          >
            Dev
          </button>
        </li>
      )}
      {onAdminPage && user && (
        <li>
          <button className={styles.backBtn} onClick={() => navigate("/")}>
            ← Site
          </button>
        </li>
      )}
      {onAdminPage && user && (
        <li>
          <button className={styles.logoutBtn} onClick={logout}>
            Sign out
          </button>
        </li>
      )}
    </>
  );
};

export default UserActions;
