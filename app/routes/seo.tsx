import { useState } from "react";
import {
  IconSearch,
  IconEdit,
  IconCheck,
  IconX,
  IconSeo,
} from "@tabler/icons-react";
import { articles as initialArticles, type Article } from "~/data/mock-data";
import styles from "./seo.module.css";

export default function Seo() {
  const [articles, setArticles] = useState<Article[]>(initialArticles);
  const [search, setSearch] = useState("");
  const [editingId, setEditingId] = useState<string | null>(null);
  const [form, setForm] = useState({ metaTitle: "", metaDescription: "", keywords: "", indexable: true });

  const filtered = articles.filter((a) =>
    a.title.toLowerCase().includes(search.toLowerCase()) ||
    a.category.toLowerCase().includes(search.toLowerCase())
  );

  const startEdit = (article: Article) => {
    setEditingId(article.id);
    setForm({
      metaTitle: article.metaTitle ?? "",
      metaDescription: article.metaDescription ?? "",
      keywords: article.keywords ?? "",
      indexable: article.indexable ?? true,
    });
  };

  const saveEdit = (id: string) => {
    setArticles((prev) =>
      prev.map((a) =>
        a.id === id
          ? { ...a, metaTitle: form.metaTitle, metaDescription: form.metaDescription, keywords: form.keywords, indexable: form.indexable }
          : a
      )
    );
    setEditingId(null);
  };

  const seoScore = (article: Article): { score: number; label: string; color: string } => {
    let score = 0;
    if (article.metaTitle && article.metaTitle.length > 10) score += 35;
    if (article.metaDescription && article.metaDescription.length > 30) score += 35;
    if (article.keywords && article.keywords.length > 0) score += 20;
    if (article.indexable) score += 10;
    if (score >= 80) return { score, label: "Good", color: "success" };
    if (score >= 50) return { score, label: "Fair", color: "warning" };
    return { score, label: "Poor", color: "danger" };
  };

  return (
    <div className={styles.page}>
      <div className={styles.pageHeader}>
        <div>
          <h1 className={styles.pageTitle}>Manage SEO</h1>
          <p className={styles.pageSubtitle}>Configure meta tags, descriptions, and indexing settings for each article</p>
        </div>
      </div>

      <div className={styles.statsRow}>
        <div className={styles.statCard}>
          <span className={styles.statValue}>{articles.filter((a) => seoScore(a).label === "Good").length}</span>
          <span className={styles.statLabel}>Good SEO</span>
          <div className={`${styles.statBar} ${styles.barSuccess}`} />
        </div>
        <div className={styles.statCard}>
          <span className={styles.statValue}>{articles.filter((a) => seoScore(a).label === "Fair").length}</span>
          <span className={styles.statLabel}>Fair SEO</span>
          <div className={`${styles.statBar} ${styles.barWarning}`} />
        </div>
        <div className={styles.statCard}>
          <span className={styles.statValue}>{articles.filter((a) => seoScore(a).label === "Poor").length}</span>
          <span className={styles.statLabel}>Poor SEO</span>
          <div className={`${styles.statBar} ${styles.barDanger}`} />
        </div>
        <div className={styles.statCard}>
          <span className={styles.statValue}>{articles.filter((a) => a.indexable).length}</span>
          <span className={styles.statLabel}>Indexed</span>
          <div className={`${styles.statBar} ${styles.barInfo}`} />
        </div>
      </div>

      <div className={styles.searchWrapper}>
        <IconSearch size={16} className={styles.searchIcon} />
        <input
          className={styles.searchInput}
          placeholder="Search articles..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
      </div>

      <div className={styles.articleList}>
        {filtered.map((article) => {
          const { score, label, color } = seoScore(article);
          const isEditing = editingId === article.id;
          return (
            <div key={article.id} className={`${styles.card} ${isEditing ? styles.cardEditing : ""}`}>
              <div className={styles.cardTop}>
                <div className={styles.articleInfo}>
                  <div className={styles.articleIconWrap}>
                    <IconSeo size={18} stroke={1.8} />
                  </div>
                  <div>
                    <h3 className={styles.articleTitle}>{article.title}</h3>
                    <span className={styles.articleMeta}>{article.category} · {article.date}</span>
                  </div>
                </div>
                <div className={styles.cardTopRight}>
                  <div className={styles.scoreWrap}>
                    <div className={styles.scoreBar}>
                      <div
                        className={`${styles.scoreFill} ${styles[`scoreFill_${color}`]}`}
                        style={{ width: `${score}%` }}
                      />
                    </div>
                    <span className={`${styles.scoreLabel} ${styles[`label_${color}`]}`}>{label} ({score}%)</span>
                  </div>
                  {!isEditing && (
                    <button className={styles.editBtn} onClick={() => startEdit(article)}>
                      <IconEdit size={15} />
                      Edit SEO
                    </button>
                  )}
                  {isEditing && (
                    <div className={styles.editActions}>
                      <button className={styles.saveBtn} onClick={() => saveEdit(article.id)}>
                        <IconCheck size={15} />
                        Save
                      </button>
                      <button className={styles.cancelBtn} onClick={() => setEditingId(null)}>
                        <IconX size={15} />
                      </button>
                    </div>
                  )}
                </div>
              </div>

              {isEditing ? (
                <div className={styles.editForm}>
                  <div className={styles.formGroup}>
                    <label className={styles.label}>
                      Meta Title
                      <span className={styles.charCount}>{form.metaTitle.length}/60</span>
                    </label>
                    <input
                      className={styles.input}
                      value={form.metaTitle}
                      onChange={(e) => setForm((f) => ({ ...f, metaTitle: e.target.value }))}
                      placeholder="SEO title (50-60 chars recommended)"
                      maxLength={80}
                    />
                  </div>
                  <div className={styles.formGroup}>
                    <label className={styles.label}>
                      Meta Description
                      <span className={styles.charCount}>{form.metaDescription.length}/160</span>
                    </label>
                    <textarea
                      className={styles.textarea}
                      value={form.metaDescription}
                      onChange={(e) => setForm((f) => ({ ...f, metaDescription: e.target.value }))}
                      placeholder="Meta description (150-160 chars recommended)"
                      rows={3}
                      maxLength={200}
                    />
                  </div>
                  <div className={styles.formRow2}>
                    <div className={styles.formGroup}>
                      <label className={styles.label}>Focus Keywords</label>
                      <input
                        className={styles.input}
                        value={form.keywords}
                        onChange={(e) => setForm((f) => ({ ...f, keywords: e.target.value }))}
                        placeholder="keyword1, keyword2, keyword3"
                      />
                    </div>
                    <div className={styles.formGroup}>
                      <label className={styles.label}>Search Indexing</label>
                      <label className={styles.toggle}>
                        <input
                          type="checkbox"
                          checked={form.indexable}
                          onChange={(e) => setForm((f) => ({ ...f, indexable: e.target.checked }))}
                        />
                        <span className={styles.toggleSlider} />
                        <span className={styles.toggleLabel}>{form.indexable ? "Indexed" : "Not Indexed"}</span>
                      </label>
                    </div>
                  </div>
                </div>
              ) : (
                <div className={styles.seoPreview}>
                  <div className={styles.previewItem}>
                    <span className={styles.previewLabel}>Meta Title:</span>
                    <span className={styles.previewValue}>{article.metaTitle || <em className={styles.empty}>Not set</em>}</span>
                  </div>
                  <div className={styles.previewItem}>
                    <span className={styles.previewLabel}>Meta Description:</span>
                    <span className={styles.previewValue}>{article.metaDescription || <em className={styles.empty}>Not set</em>}</span>
                  </div>
                  <div className={styles.previewItem}>
                    <span className={styles.previewLabel}>Keywords:</span>
                    <span className={styles.previewValue}>{article.keywords || <em className={styles.empty}>Not set</em>}</span>
                  </div>
                  <div className={styles.previewItem}>
                    <span className={styles.previewLabel}>Indexable:</span>
                    <span className={`${styles.indexBadge} ${article.indexable ? styles.indexYes : styles.indexNo}`}>
                      {article.indexable ? "Yes" : "No"}
                    </span>
                  </div>
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}
