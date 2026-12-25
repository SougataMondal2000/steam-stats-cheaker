import styles from './Header.module.css'

export default function Header() {
  return (
    <header className={styles.header}>
      <div className={styles.left}>
        <svg width="28" height="28" viewBox="0 0 28 28" fill="none" aria-hidden="true">
          <circle cx="14" cy="14" r="13" fill="#1b2838" stroke="#4c6b8a" strokeWidth="1.5" />
          <path
            d="M14 5C8.48 5 4 9.48 4 15c0 3.83 2.13 7.17 5.28 8.9l2.1-4.32a3.25 3.25 0 1 1 3.96-4.06l4.46-2.13C18.73 9.12 16.62 5 14 5z"
            fill="#66c0f4"
          />
          <circle cx="12" cy="17" r="2.2" fill="#1b2838" />
          <circle cx="20" cy="10.5" r="1.8" fill="#c7d5e0" />
        </svg>
        <span className={styles.wordmark}>Steam</span>
        <span className={styles.separator}>/</span>
        <span className={styles.sub}>API Explorer</span>
      </div>
      <div className={styles.right}>
        <a
          href="https://steamcommunity.com/dev"
          target="_blank"
          rel="noopener noreferrer"
          className={styles.docsLink}
        >
          Steam Dev Docs ↗
        </a>
      </div>
    </header>
  )
}
