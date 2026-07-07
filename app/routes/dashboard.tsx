import { Link } from "react-router";
import {
  IconArticle,
  IconMessage,
  IconUsers,
  IconTrendingUp,
  IconPlus,
  IconEye,
  IconFileText,
  IconUserPlus,
  IconClock,
} from "@tabler/icons-react";
import { articles, messages, users, recentActivity } from "~/data/mock-data";
import styles from "./dashboard.module.css";

const stats = [
  {
    label: "Total Articles",
    value: articles.length,
    sub: `${articles.filter((a) => a.status === "published").length} published`,
    icon: IconArticle,
    color: "primary",
    to: "/articles",
  },
  {
    label: "Messages",
    value: messages.length,
    sub: `${messages.filter((m) => m.status === "unread").length} unread`,
    icon: IconMessage,
    color: "warning",
    to: "/messages",
  },
  {
    label: "Active Users",
    value: users.filter((u) => u.status === "active").length,
    sub: `${users.length} total staff`,
    icon: IconUsers,
    color: "success",
    to: "/users",
  },
  {
    label: "Monthly Views",
    value: "13.6K",
    sub: "+12% this month",
    icon: IconTrendingUp,
    color: "info",
    to: "/articles",
  },
];

const quickActions = [
  { label: "New Article", icon: IconFileText, to: "/articles", color: "primary" },
  { label: "View Messages", icon: IconMessage, to: "/messages", color: "warning" },
  { label: "New User", icon: IconUserPlus, to: "/users", color: "success" },
  { label: "SEO Settings", icon: IconEye, to: "/seo", color: "info" },
];

const activityTypeIcon: Record<string, React.ComponentType<{ size?: number; stroke?: number }>> = {
  article: IconArticle,
  message: IconMessage,
  user: IconUsers,
  seo: IconEye,
};

export default function Dashboard() {
  const unreadMessages = messages.filter((m) => m.status === "unread");

  return (
    <div className={styles.page}>
      <div className={styles.pageHeader}>
        <div>
          <h1 className={styles.pageTitle}>Dashboard</h1>
          <p className={styles.pageSubtitle}>Welcome back, Alice. Here's what's happening today.</p>
        </div>
        <Link to="/articles" className={styles.primaryBtn}>
          <IconPlus size={16} />
          New Article
        </Link>
      </div>

      {/* Stats Grid */}
      <div className={styles.statsGrid}>
        {stats.map((stat) => {
          const Icon = stat.icon;
          return (
            <Link key={stat.label} to={stat.to} className={`${styles.statCard} ${styles[`stat_${stat.color}`]}`}>
              <div className={styles.statIcon}>
                <Icon size={22} stroke={1.8} />
              </div>
              <div className={styles.statInfo}>
                <span className={styles.statValue}>{stat.value}</span>
                <span className={styles.statLabel}>{stat.label}</span>
                <span className={styles.statSub}>{stat.sub}</span>
              </div>
            </Link>
          );
        })}
      </div>

      <div className={styles.grid2}>
        {/* Recent Activity */}
        <div className={styles.card}>
          <div className={styles.cardHeader}>
            <h2 className={styles.cardTitle}>Recent Activity</h2>
            <span className={styles.cardBadge}>{recentActivity.length}</span>
          </div>
          <div className={styles.activityList}>
            {recentActivity.map((item) => {
              const Icon = activityTypeIcon[item.type] ?? IconFileText;
              return (
                <div key={item.id} className={styles.activityItem}>
                  <div className={`${styles.activityIcon} ${styles[`activity_${item.type}`]}`}>
                    <Icon size={16} stroke={1.8} />
                  </div>
                  <div className={styles.activityInfo}>
                    <span className={styles.activityAction}>{item.action}</span>
                    <span className={styles.activityDetail}>{item.detail}</span>
                  </div>
                  <span className={styles.activityTime}>
                    <IconClock size={12} />
                    {item.time}
                  </span>
                </div>
              );
            })}
          </div>
        </div>

        {/* Right column */}
        <div className={styles.rightCol}>
          {/* Quick Actions */}
          <div className={styles.card}>
            <div className={styles.cardHeader}>
              <h2 className={styles.cardTitle}>Quick Actions</h2>
            </div>
            <div className={styles.quickGrid}>
              {quickActions.map((action) => {
                const Icon = action.icon;
                return (
                  <Link key={action.label} to={action.to} className={`${styles.quickCard} ${styles[`quick_${action.color}`]}`}>
                    <Icon size={24} stroke={1.6} />
                    <span>{action.label}</span>
                  </Link>
                );
              })}
            </div>
          </div>

          {/* Pending Messages */}
          <div className={styles.card}>
            <div className={styles.cardHeader}>
              <h2 className={styles.cardTitle}>Pending Messages</h2>
              <Link to="/messages" className={styles.seeAll}>See all</Link>
            </div>
            <div className={styles.msgList}>
              {unreadMessages.map((msg) => (
                <Link to="/messages" key={msg.id} className={styles.msgItem}>
                  <div className={styles.msgAvatar}>{msg.sender.charAt(0)}</div>
                  <div className={styles.msgInfo}>
                    <span className={styles.msgSender}>{msg.sender}</span>
                    <span className={styles.msgSubject}>{msg.subject}</span>
                  </div>
                  <span className={styles.unreadDot} />
                </Link>
              ))}
              {unreadMessages.length === 0 && (
                <p className={styles.emptyMsg}>No pending messages</p>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
