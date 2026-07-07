import { NavLink, Outlet, useNavigate } from "react-router";
import {
  IconLayoutDashboard,
  IconArticle,
  IconMessage,
  IconSeo,
  IconUsers,
  IconShieldLock,
  IconBell,
  IconSettings,
  IconLogout,
  IconChevronRight,
} from "@tabler/icons-react";
import styles from "./admin-layout.module.css";

const navItems = [
  { to: "/", icon: IconLayoutDashboard, label: "Dashboard", end: true },
  { to: "/articles", icon: IconArticle, label: "Manage Articles" },
  { to: "/messages", icon: IconMessage, label: "Manage Messages" },
  { to: "/seo", icon: IconSeo, label: "Manage SEO" },
  { to: "/users", icon: IconUsers, label: "Manage Users" },
  { to: "/access-levels", icon: IconShieldLock, label: "Access Levels" },
];

export default function AdminLayout() {
  const navigate = useNavigate();

  const handleLogout = () => {
    navigate("/login");
  };

  return (
    <div className={styles.shell}>
      <aside className={styles.sidebar}>
        <div className={styles.logo}>
          <div className={styles.logoIcon}>N</div>
          <span className={styles.logoText}>Nexus Admin</span>
        </div>

        <nav className={styles.nav}>
          <span className={styles.navLabel}>Main Menu</span>
          {navItems.map(({ to, icon: Icon, label, end }) => (
            <NavLink
              key={to}
              to={to}
              end={end}
              className={({ isActive }) => `${styles.navItem} ${isActive ? styles.navItemActive : ""}`}
            >
              <Icon size={20} stroke={1.8} />
              <span>{label}</span>
              <IconChevronRight size={14} className={styles.navChevron} />
            </NavLink>
          ))}
        </nav>

        <div className={styles.sidebarFooter}>
          <div className={styles.userInfo}>
            <div className={styles.userAvatar}>AJ</div>
            <div className={styles.userDetails}>
              <span className={styles.userName}>Alice Johnson</span>
              <span className={styles.userRole}>Administrator</span>
            </div>
          </div>
          <button className={styles.logoutBtn} onClick={handleLogout} title="Logout">
            <IconLogout size={18} />
          </button>
        </div>
      </aside>

      <div className={styles.main}>
        <header className={styles.header}>
          <div className={styles.headerLeft}>
            <div className={styles.searchBox}>
              <input type="text" placeholder="Search..." className={styles.searchInput} />
            </div>
          </div>
          <div className={styles.headerRight}>
            <button className={styles.iconBtn}>
              <IconBell size={20} />
              <span className={styles.badge}>3</span>
            </button>
            <button className={styles.iconBtn}>
              <IconSettings size={20} />
            </button>
          </div>
        </header>

        <main className={styles.content}>
          <Outlet />
        </main>
      </div>
    </div>
  );
}
