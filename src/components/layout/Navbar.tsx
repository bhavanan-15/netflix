import { Link } from 'react-router-dom';
import { useAuth } from '../../hooks/useAuth';
import styles from './Navbar.module.css';

export const Navbar = () => {
  const { isAuthenticated, user, logout } = useAuth();

  return (
    <nav className={styles.navbar}>
      <div className={styles.container}>
        <Link to="/" className={styles.logo}>
          Netflex
        </Link>

        {isAuthenticated && (
          <div className={styles.search}>
            <input
              type="text"
              placeholder="Search movies..."
              className={styles.searchInput}
              disabled
            />
          </div>
        )}

        <div className={styles.actions}>
          {isAuthenticated ? (
            <>
              <span className={styles.userEmail}>{user?.email}</span>
              <button onClick={logout} className={styles.logoutButton}>
                Logout
              </button>
            </>
          ) : (
            <>
              <Link to="/login" className={styles.loginButton}>
                Sign In
              </Link>
              <Link to="/signup" className={styles.signupButton}>
                Sign Up
              </Link>
            </>
          )}
        </div>
      </div>
    </nav>
  );
};
