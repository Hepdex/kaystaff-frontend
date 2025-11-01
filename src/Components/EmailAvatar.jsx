import styles from "../Styles/EmailAvatar.module.css";

export default function EmailAvatar({ email }) {
  if (!email) return null;

  const firstLetter = email.charAt(0).toUpperCase();

  return (
    <div className={styles.wrapper}>
      <div className={styles.circle}>{firstLetter}</div>
      <span className={styles.email}>{email}</span>
    </div>
  );
}