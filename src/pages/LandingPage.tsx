import { Link } from 'react-router-dom';
import styles from './LandingPage.module.css';

export const LandingPage = () => {
  return (
    <div className={styles.container}>
      <div className={styles.hero}>
        <h1 className={styles.title}>Unlimited movies, TV shows, and more</h1>
        <p className={styles.subtitle}>
          Watch anywhere. Cancel anytime.
        </p>
        <div className={styles.cta}>
          <Link to="/signup" className={styles.buttonPrimary}>
            Get Started
          </Link>
          <Link to="/login" className={styles.buttonSecondary}>
            Sign In
          </Link>
        </div>
      </div>
    </div>
  );
};
