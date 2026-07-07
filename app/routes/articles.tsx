import { useState } from "react";
import {
  IconPlus,
  IconSearch,
  IconEdit,
  IconTrash,
  IconEye,
  IconChevronDown,
} from "@tabler/icons-react";
import { articles as initialArticles, type Article, type ArticleStatus } from "~/data/mock-data";
import styles from "./articles.module.css";

const statusColors: Record<ArticleStatus, string> = {
  published: "success",
  draft: "warning",
  archived: "muted",
};

const statusLabels: Record<ArticleStatus, string> = {
  published: "Published",
  draft: "Draft",
  archived: "Archived",
};

export default function Articles() {
  const [articles, setArticles] = useState<Article[]>(initialArticles);
  const [search, setSearch] = useState("");
  const [filterStatus, setFilterStatus] = useState<ArticleStatus | "all">("all");
  const [showForm, setShowForm] = useState(false);
  const [form, setForm] = useState({ title: "", category: "", status: "draft" as ArticleStatus });

  const filtered = articles.filter((a) => {
    const matchSearch =
      a.title.toLowerCase().includes(search.toLowerCase()) ||
      a.author.toLowerCase().includes(search.toLowerCase());
    const matchStatus = filterStatus === "all" || a.status === filterStatus;
    return matchSearch && matchStatus;
  });

  const handleDelete = (id: string) => {
    setArticles((prev) => prev.filter((a) => a.id !== id));
  };

  const handleCreate = (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.title.trim()) return;
    const newArticle: Article = {
      id: String(Date.now()),
      title: form.title,
      author: "Alice Johnson",
      status: form.status,
      category: form.category || "General",
      date: new Date().toISOString().split("T")[0],
      views: 0,
    };
    setArticles((prev) => [newArticle, ...prev]);
    setForm({ title: "", category: "", status: "draft" });
    setShowForm(false);
  };

  return (
    <div className={styles.page}>
      <div className={styles.pageHeader}>
        <div>
          <h1 className={styles.pageTitle}>Manage Articles</h1>
          <p className={styles.pageSubtitle}>{articles.length} total articles in repository</p>
        </div>
        <button className={styles.primaryBtn} onClick={() => setShowForm((v) => !v)}>
          <IconPlus size={16} />
          New Article
        </button>
      </div>

      {showForm && (
        <div className={styles.card}>
          <h2 className={styles.formTitle}>Create New Article</h2>
          <form className={styles.form} onSubmit={handleCreate}>
            <div className={styles.formRow}>
              <div className={styles.formGroup}>
                <label className={styles.label}>Title *</label>
                <input
                  className={styles.input}
                  value={form.title}
                  onChange={(e) => setForm((f) => ({ ...f, title: e.target.value }))}
                  placeholder="Article title..."
                  required
                />
              </div>
              <div className={styles.formGroup}>
                <label className={styles.label}>Category</label>
                <input
                  className={styles.input}
                  value={form.category}
                  onChange={(e) => setForm((f) => ({ ...f, category: e.target.value }))}
                  placeholder="e.g. Technology"
                />
              </div>
              <div className={styles.formGroup}>
                <label className={styles.label}>Status</label>
                <div className={styles.selectWrapper}>
                  <select
                    className={styles.select}
                    value={form.status}
                    onChange={(e) => setForm((f) => ({ ...f, status: e.target.value as ArticleStatus }))}
                  >
                    <option value="draft">Draft</option>
                    <option value="published">Published</option>
                    <option value="archived">Archived</option>
                  </select>
                  <IconChevronDown size={14} className={styles.selectIcon} />
                </div>
              </div>
            </div>
            <div className={styles.formActions}>
              <button type="button" className={styles.ghostBtn} onClick={() => setShowForm(false)}>Cancel</button>
              <button type="submit" className={styles.primaryBtn}>Create Article</button>
            </div>
          </form>
        </div>
      )}

      {/* Filters */}
      <div className={styles.filterBar}>
        <div className={styles.searchWrapper}>
          <IconSearch size={16} className={styles.searchIcon} />
          <input
            className={styles.searchInput}
            placeholder="Search articles..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>
        <div className={styles.statusTabs}>
          {(["all", "published", "draft", "archived"] as const).map((s) => (
            <button
              key={s}
              className={`${styles.tab} ${filterStatus === s ? styles.tabActive : ""}`}
              onClick={() => setFilterStatus(s)}
            >
              {s === "all" ? "All" : statusLabels[s]}
            </button>
          ))}
        </div>
      </div>

      {/* Table */}
      <div className={styles.card}>
        <div className={styles.tableWrapper}>
          <table className={styles.table}>
            <thead>
              <tr>
                <th>Title</th>
                <th>Author</th>
                <th>Category</th>
                <th>Status</th>
                <th>Date</th>
                <th>Views</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {filtered.map((article) => (
                <tr key={article.id}>
                  <td>
                    <span className={styles.articleTitle}>{article.title}</span>
                  </td>
                  <td className={styles.mutedCell}>{article.author}</td>
                  <td>
                    <span className={styles.categoryBadge}>{article.category}</span>
                  </td>
                  <td>
                    <span className={`${styles.statusBadge} ${styles[`status_${statusColors[article.status]}`]}`}>
                      {statusLabels[article.status]}
                    </span>
                  </td>
                  <td className={styles.mutedCell}>{article.date}</td>
                  <td className={styles.mutedCell}>{article.views.toLocaleString()}</td>
                  <td>
                    <div className={styles.actions}>
                      <button className={styles.actionBtn} title="View">
                        <IconEye size={15} />
                      </button>
                      <button className={styles.actionBtn} title="Edit">
                        <IconEdit size={15} />
                      </button>
                      <button
                        className={`${styles.actionBtn} ${styles.actionBtnDanger}`}
                        title="Delete"
                        onClick={() => handleDelete(article.id)}
                      >
                        <IconTrash size={15} />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
              {filtered.length === 0 && (
                <tr>
                  <td colSpan={7} className={styles.emptyRow}>No articles found</td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
