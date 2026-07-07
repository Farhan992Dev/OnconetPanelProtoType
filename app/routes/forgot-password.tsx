import { useState } from "react";
import { Link } from "react-router";
import { IconMail, IconArrowLeft, IconLoader2, IconCircleCheck } from "@tabler/icons-react";
import styles from "./forgot-password.module.css";

export default function ForgotPassword() {
  const [email, setEmail] = useState("");
  const [loading, setLoading] = useState(false);
  const [sent, setSent] = useState(false);
  const [error, setError] = useState("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email) {
      setError("Please enter your email address.");
      return;
    }
    setError("");
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      setSent(true);
    }, 1200);
  };

  return (
    <div className={styles.page}>
      <div className={styles.card}>
        <div className={styles.logoRow}>
          <div className={styles.logoIcon}>N</div>
          <span className={styles.logoName}>Nexus Admin</span>
        </div>

        {sent ? (
          <div className={styles.successState}>
            <div className={styles.successIcon}>
              <IconCircleCheck size={48} stroke={1.5} />
            </div>
            <h2 className={styles.successTitle}>Check your inbox</h2>
            <p className={styles.successText}>
              We've sent a password reset link to <strong>{email}</strong>. Check your inbox and follow the instructions.
            </p>
            <Link to="/login" className={styles.backBtn}>
              <IconArrowLeft size={16} />
              Back to Login
            </Link>
          </div>
        ) : (
          <>
            <div className={styles.header}>
              <h2 className={styles.title}>Forgot Password</h2>
              <p className={styles.subtitle}>Enter your email and we'll send you a link to reset your password.</p>
            </div>

            {error && <div className={styles.errorBox}>{error}</div>}

            <form className={styles.form} onSubmit={handleSubmit}>
              <div className={styles.formGroup}>
                <label className={styles.label}>Email Address</label>
                <div className={styles.inputWrapper}>
                  <IconMail size={16} className={styles.inputIcon} />
                  <input
                    className={styles.input}
                    type="email"
                    placeholder="admin@example.com"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                  />
                </div>
              </div>

              <button type="submit" className={styles.submitBtn} disabled={loading}>
                {loading ? (
                  <>
                    <IconLoader2 size={16} className={styles.spinner} />
                    Sending...
                  </>
                ) : (
                  "Send verification code"
                )}
              </button>
            </form>

            <Link to="/login" className={styles.backLink}>
              <IconArrowLeft size={15} />
              Back to Login
            </Link>
          </>
        )}
      </div>
    </div>
  );
}
