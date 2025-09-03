import React from "react";
import {
  FaSearch,
  FaHome,
  FaChartBar,
  FaBell,
  FaChartLine,
  FaHeart,
  FaWallet,
  FaSignOutAlt,
  FaMoon,
} from "react-icons/fa";
import styles from "./Sidebar.module.css";

function Sidebar() {
  return (
    <div className={styles.sidebar}>
      <div className={styles.sidebarLogo}>MedPredict</div>

      {/* Menu Items */}
      <ul className={styles.menu}>
        <li>
          <FaHome className={styles.icon} />
          <span>Dashboard</span>
        </li>
        <li>
          <FaChartBar className={styles.icon} />
          <span>Predictions</span>
        </li>
        <li>
          <FaBell className={styles.icon} />
          <span>Account Settings</span>
        </li>
        <li>
          <FaChartLine className={styles.icon} />
          <span>Terms and Conditions</span>
        </li>
      </ul>

      {/* Bottom Section */}
      <div className={styles.bottom}>
        <div className={styles.logout}>
          <FaSignOutAlt />
          <span>Logout</span>
        </div>
        <div className={styles.toggle}>
          <FaMoon className={styles.icon} />
          <span>Light Mode</span>
          <label className={styles.switch}>
            <input type="checkbox" />
            <span className={styles.slider}></span>
          </label>
        </div>
      </div>
    </div>
  );
}

export default Sidebar;
