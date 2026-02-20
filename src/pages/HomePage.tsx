import styles from './HomePage.module.css';

export const HomePage = () => {
  return (
    <main className={styles.page}>
      <section className={styles.header}>
        <h1 className={styles.title}>Welcome Back!</h1>
        <p className={styles.subtitle}>
          Browse your favorite movies and TV shows.
        </p>
      </section>

      <section className={styles.content}>
        <div className={styles.placeholder}>
          <h2>Featured</h2>
          <p>Movie content will appear here soon...</p>
        </div>

        <div className={styles.placeholder}>
          <h2>Continue Watching</h2>
          <p>Your watch history will appear here...</p>
        </div>
      </section>
    </main>
  );
};
