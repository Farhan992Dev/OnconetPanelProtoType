import { useState } from "react";
import {
  IconSearch,
  IconCheck,
  IconTrash,
  IconMail,
  IconMailOpened,
  IconClock,
} from "@tabler/icons-react";
import { messages as initialMessages, type Message, type MessageStatus } from "~/data/mock-data";
import styles from "./messages.module.css";

const statusLabels: Record<MessageStatus, string> = {
  unread: "Unread",
  read: "Read",
  resolved: "Resolved",
};

const statusColors: Record<MessageStatus, string> = {
  unread: "primary",
  read: "warning",
  resolved: "success",
};

function formatDate(iso: string) {
  const d = new Date(iso);
  return d.toLocaleDateString("en-US", { month: "short", day: "numeric", hour: "2-digit", minute: "2-digit" });
}

export default function Messages() {
  const [messages, setMessages] = useState<Message[]>(initialMessages);
  const [selected, setSelected] = useState<Message | null>(null);
  const [search, setSearch] = useState("");
  const [filterStatus, setFilterStatus] = useState<MessageStatus | "all">("all");

  const filtered = messages.filter((m) => {
    const matchSearch =
      m.sender.toLowerCase().includes(search.toLowerCase()) ||
      m.subject.toLowerCase().includes(search.toLowerCase());
    const matchStatus = filterStatus === "all" || m.status === filterStatus;
    return matchSearch && matchStatus;
  });

  const handleSelect = (msg: Message) => {
    setSelected(msg);
    if (msg.status === "unread") {
      setMessages((prev) => prev.map((m) => (m.id === msg.id ? { ...m, status: "read" } : m)));
    }
  };

  const handleResolve = (id: string) => {
    setMessages((prev) => prev.map((m) => (m.id === id ? { ...m, status: "resolved" } : m)));
    if (selected?.id === id) setSelected((s) => s ? { ...s, status: "resolved" } : s);
  };

  const handleDelete = (id: string) => {
    setMessages((prev) => prev.filter((m) => m.id !== id));
    if (selected?.id === id) setSelected(null);
  };

  return (
    <div className={styles.page}>
      <div className={styles.pageHeader}>
        <div>
          <h1 className={styles.pageTitle}>Manage Messages</h1>
          <p className={styles.pageSubtitle}>{messages.filter((m) => m.status === "unread").length} unread messages</p>
        </div>
      </div>

      <div className={styles.layout}>
        {/* Inbox Panel */}
        <div className={styles.inbox}>
          <div className={styles.inboxToolbar}>
            <div className={styles.searchWrapper}>
              <IconSearch size={15} className={styles.searchIcon} />
              <input
                className={styles.searchInput}
                placeholder="Search messages..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
              />
            </div>
            <div className={styles.statusTabs}>
              {(["all", "unread", "read", "resolved"] as const).map((s) => (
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

          <div className={styles.msgList}>
            {filtered.map((msg) => (
              <button
                key={msg.id}
                className={`${styles.msgItem} ${selected?.id === msg.id ? styles.msgItemActive : ""} ${msg.status === "unread" ? styles.msgItemUnread : ""}`}
                onClick={() => handleSelect(msg)}
              >
                <div className={styles.msgAvatar}>{msg.sender.charAt(0)}</div>
                <div className={styles.msgBody}>
                  <div className={styles.msgTop}>
                    <span className={styles.msgSender}>{msg.sender}</span>
                    <span className={styles.msgTime}>
                      <IconClock size={11} />
                      {formatDate(msg.date)}
                    </span>
                  </div>
                  <span className={styles.msgSubject}>{msg.subject}</span>
                  <span className={styles.msgPreview}>{msg.preview}</span>
                </div>
                <span className={`${styles.statusDot} ${styles[`dot_${statusColors[msg.status]}`]}`} />
              </button>
            ))}
            {filtered.length === 0 && (
              <div className={styles.emptyInbox}>No messages found</div>
            )}
          </div>
        </div>

        {/* Viewer Panel */}
        <div className={styles.viewer}>
          {selected ? (
            <>
              <div className={styles.viewerHeader}>
                <div>
                  <h2 className={styles.viewerSubject}>{selected.subject}</h2>
                  <div className={styles.viewerMeta}>
                    <span>From: <strong>{selected.sender}</strong> ({selected.email})</span>
                    <span className={styles.viewerDate}>{formatDate(selected.date)}</span>
                  </div>
                </div>
                <div className={styles.viewerActions}>
                  <span className={`${styles.statusBadge} ${styles[`status_${statusColors[selected.status]}`]}`}>
                    {selected.status === "unread" ? <IconMail size={12} /> : <IconMailOpened size={12} />}
                    {statusLabels[selected.status]}
                  </span>
                  {selected.status !== "resolved" && (
                    <button className={styles.resolveBtn} onClick={() => handleResolve(selected.id)}>
                      <IconCheck size={15} />
                      Mark Resolved
                    </button>
                  )}
                  <button className={styles.deleteBtn} onClick={() => handleDelete(selected.id)}>
                    <IconTrash size={15} />
                  </button>
                </div>
              </div>
              <div className={styles.viewerBody}>
                <p>{selected.body}</p>
              </div>

              <div className={styles.replySection}>
                <h3 className={styles.replyTitle}>Reply</h3>
                <textarea className={styles.replyInput} rows={4} placeholder="Type your reply..." />
                <div className={styles.replyActions}>
                  <button className={styles.primaryBtn}>Send Reply</button>
                </div>
              </div>
            </>
          ) : (
            <div className={styles.emptyViewer}>
              <IconMail size={48} stroke={1.2} />
              <p>Select a message to view its contents</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
