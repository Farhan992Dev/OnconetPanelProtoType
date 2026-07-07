import { useState } from "react";
import { IconShieldCheck, IconShieldX } from "@tabler/icons-react";
import { accessLevels as initialLevels, permissionLabels, type AccessLevel, type UserRole } from "~/data/mock-data";
import styles from "./access-levels.module.css";

const roleColors: Record<UserRole, string> = {
  Admin: "danger",
  Editor: "primary",
  Moderator: "warning",
  Viewer: "muted",
};

export default function AccessLevels() {
  const [levels, setLevels] = useState<AccessLevel[]>(initialLevels);
  const [activeRole, setActiveRole] = useState<UserRole>("Admin");

  const currentLevel = levels.find((l) => l.role === activeRole)!;

  const togglePermission = (perm: string) => {
    setLevels((prev) =>
      prev.map((l) =>
        l.role === activeRole
          ? { ...l, permissions: { ...l.permissions, [perm]: !l.permissions[perm] } }
          : l
      )
    );
  };

  const enabledCount = Object.values(currentLevel.permissions).filter(Boolean).length;
  const totalCount = Object.keys(currentLevel.permissions).length;

  return (
    <div className={styles.page}>
      <div className={styles.pageHeader}>
        <div>
          <h1 className={styles.pageTitle}>Access Levels</h1>
          <p className={styles.pageSubtitle}>Define roles and configure granular permissions for each access level</p>
        </div>
      </div>

      <div className={styles.layout}>
        {/* Role Selector */}
        <div className={styles.rolePanel}>
          <h2 className={styles.panelTitle}>Roles</h2>
          <div className={styles.roleList}>
            {levels.map((level) => {
              const permCount = Object.values(level.permissions).filter(Boolean).length;
              const total = Object.keys(level.permissions).length;
              return (
                <button
                  key={level.role}
                  className={`${styles.roleItem} ${activeRole === level.role ? styles.roleItemActive : ""}`}
                  onClick={() => setActiveRole(level.role)}
                >
                  <div className={styles.roleItemLeft}>
                    <span className={`${styles.roleDot} ${styles[`dot_${roleColors[level.role]}`]}`} />
                    <div>
                      <div className={styles.roleName}>{level.role}</div>
                      <div className={styles.rolePerms}>{permCount}/{total} permissions</div>
                    </div>
                  </div>
                  <div className={styles.roleBar}>
                    <div
                      className={`${styles.roleBarFill} ${styles[`fill_${roleColors[level.role]}`]}`}
                      style={{ width: `${(permCount / total) * 100}%` }}
                    />
                  </div>
                </button>
              );
            })}
          </div>
        </div>

        {/* Permission Matrix */}
        <div className={styles.matrixPanel}>
          <div className={styles.matrixHeader}>
            <div>
              <h2 className={styles.panelTitle}>
                Permissions for{" "}
                <span className={`${styles.roleTag} ${styles[`tag_${roleColors[activeRole]}`]}`}>
                  {activeRole}
                </span>
              </h2>
              <p className={styles.matrixSubtitle}>{enabledCount} of {totalCount} permissions enabled</p>
            </div>
            <div className={styles.matrixProgress}>
              <div className={styles.progressBar}>
                <div
                  className={`${styles.progressFill} ${styles[`fill_${roleColors[activeRole]}`]}`}
                  style={{ width: `${(enabledCount / totalCount) * 100}%` }}
                />
              </div>
              <span className={styles.progressLabel}>{Math.round((enabledCount / totalCount) * 100)}%</span>
            </div>
          </div>

          <div className={styles.permissionGrid}>
            {Object.entries(permissionLabels).map(([key, label]) => {
              const enabled = currentLevel.permissions[key];
              return (
                <div
                  key={key}
                  className={`${styles.permCard} ${enabled ? styles.permCardEnabled : ""}`}
                  onClick={() => togglePermission(key)}
                >
                  <div className={styles.permIcon}>
                    {enabled
                      ? <IconShieldCheck size={22} stroke={1.8} />
                      : <IconShieldX size={22} stroke={1.8} />}
                  </div>
                  <div className={styles.permInfo}>
                    <span className={styles.permLabel}>{label}</span>
                    <span className={styles.permKey}>{key.replace(/_/g, " ")}</span>
                  </div>
                  <div className={styles.permToggle}>
                    <div className={`${styles.toggleSlider} ${enabled ? styles.toggleOn : ""}`}>
                      <div className={styles.toggleThumb} />
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
}
