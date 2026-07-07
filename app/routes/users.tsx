import { useState } from "react";
import {
  IconPlus,
  IconSearch,
  IconEdit,
  IconTrash,
  IconChevronDown,
  IconX,
} from "@tabler/icons-react";
import { users as initialUsers, type User, type UserRole, type UserStatus } from "~/data/mock-data";
import styles from "./users.module.css";

const roleColors: Record<UserRole, string> = {
  Admin: "danger",
  Editor: "primary",
  Moderator: "warning",
  Viewer: "muted",
};

function formatDate(iso: string) {
  const d = new Date(iso);
  return d.toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric" });
}

export default function Users() {
  const [users, setUsers] = useState<User[]>(initialUsers);
  const [search, setSearch] = useState("");
  const [showForm, setShowForm] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [form, setForm] = useState({ name: "", email: "", role: "Viewer" as UserRole, status: "active" as UserStatus });

  const filtered = users.filter(
    (u) =>
      u.name.toLowerCase().includes(search.toLowerCase()) ||
      u.email.toLowerCase().includes(search.toLowerCase()) ||
      u.role.toLowerCase().includes(search.toLowerCase())
  );

  const handleCreate = (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.name.trim() || !form.email.trim()) return;
    const newUser: User = {
      id: String(Date.now()),
      name: form.name,
      email: form.email,
      role: form.role,
      status: form.status,
      lastLogin: "Never",
      avatar: form.name.split(" ").map((n) => n[0]).join("").toUpperCase().slice(0, 2),
    };
    setUsers((prev) => [...prev, newUser]);
    setForm({ name: "", email: "", role: "Viewer", status: "active" });
    setShowForm(false);
  };

  const handleDelete = (id: string) => {
    setUsers((prev) => prev.filter((u) => u.id !== id));
  };

  const toggleStatus = (id: string) => {
    setUsers((prev) =>
      prev.map((u) => (u.id === id ? { ...u, status: u.status === "active" ? "inactive" : "active" } : u))
    );
  };

  return (
    <div className={styles.page}>
      <div className={styles.pageHeader}>
        <div>
          <h1 className={styles.pageTitle}>Manage Users</h1>
          <p className={styles.pageSubtitle}>{users.length} staff members · {users.filter((u) => u.status === "active").length} active</p>
        </div>
        <button className={styles.primaryBtn} onClick={() => setShowForm((v) => !v)}>
          <IconPlus size={16} />
          Add User
        </button>
      </div>

      {showForm && (
        <div className={styles.card}>
          <div className={styles.cardHeader}>
            <h2 className={styles.cardTitle}>Register New User</h2>
            <button className={styles.closeBtn} onClick={() => setShowForm(false)}><IconX size={16} /></button>
          </div>
          <form className={styles.form} onSubmit={handleCreate}>
            <div className={styles.formRow}>
              <div className={styles.formGroup}>
                <label className={styles.label}>Full Name *</label>
                <input
                  className={styles.input}
                  value={form.name}
                  onChange={(e) => setForm((f) => ({ ...f, name: e.target.value }))}
                  placeholder="John Doe"
                  required
                />
              </div>
              <div className={styles.formGroup}>
                <label className={styles.label}>Email Address *</label>
                <input
                  className={styles.input}
                  type="email"
                  value={form.email}
                  onChange={(e) => setForm((f) => ({ ...f, email: e.target.value }))}
                  placeholder="john@admin.com"
                  required
                />
              </div>
              <div className={styles.formGroup}>
                <label className={styles.label}>Role</label>
                <div className={styles.selectWrapper}>
                  <select className={styles.select} value={form.role} onChange={(e) => setForm((f) => ({ ...f, role: e.target.value as UserRole }))}>
                    <option value="Admin">Admin</option>
                    <option value="Editor">Editor</option>
                    <option value="Moderator">Moderator</option>
                    <option value="Viewer">Viewer</option>
                  </select>
                  <IconChevronDown size={14} className={styles.selectIcon} />
                </div>
              </div>
              <div className={styles.formGroup}>
                <label className={styles.label}>Status</label>
                <div className={styles.selectWrapper}>
                  <select className={styles.select} value={form.status} onChange={(e) => setForm((f) => ({ ...f, status: e.target.value as UserStatus }))}>
                    <option value="active">Active</option>
                    <option value="inactive">Inactive</option>
                  </select>
                  <IconChevronDown size={14} className={styles.selectIcon} />
                </div>
              </div>
            </div>
            <div className={styles.formActions}>
              <button type="button" className={styles.ghostBtn} onClick={() => setShowForm(false)}>Cancel</button>
              <button type="submit" className={styles.primaryBtn}>Create User</button>
            </div>
          </form>
        </div>
      )}

      <div className={styles.searchWrapper}>
        <IconSearch size={16} className={styles.searchIcon} />
        <input
          className={styles.searchInput}
          placeholder="Search by name, email, or role..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
      </div>

      <div className={styles.card}>
        <div className={styles.tableWrapper}>
          <table className={styles.table}>
            <thead>
              <tr>
                <th>User</th>
                <th>Role</th>
                <th>Status</th>
                <th>Last Login</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {filtered.map((user) => (
                <tr key={user.id}>
                  <td>
                    <div className={styles.userCell}>
                      <div className={`${styles.avatar} ${user.status === "inactive" ? styles.avatarInactive : ""}`}>
                        {user.avatar}
                      </div>
                      <div>
                        <div className={styles.userName}>{user.name}</div>
                        <div className={styles.userEmail}>{user.email}</div>
                      </div>
                    </div>
                  </td>
                  <td>
                    <span className={`${styles.roleBadge} ${styles[`role_${roleColors[user.role]}`]}`}>
                      {user.role}
                    </span>
                  </td>
                  <td>
                    <button
                      className={`${styles.statusToggle} ${user.status === "active" ? styles.statusActive : styles.statusInactive}`}
                      onClick={() => toggleStatus(user.id)}
                    >
                      <span className={styles.statusDot} />
                      {user.status === "active" ? "Active" : "Inactive"}
                    </button>
                  </td>
                  <td className={styles.mutedCell}>{user.lastLogin === "Never" ? "Never" : formatDate(user.lastLogin)}</td>
                  <td>
                    <div className={styles.actions}>
                      <button className={styles.actionBtn} title="Edit">
                        <IconEdit size={15} />
                      </button>
                      <button
                        className={`${styles.actionBtn} ${styles.actionBtnDanger}`}
                        title="Delete"
                        onClick={() => handleDelete(user.id)}
                      >
                        <IconTrash size={15} />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
              {filtered.length === 0 && (
                <tr>
                  <td colSpan={5} className={styles.emptyRow}>No users found</td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
