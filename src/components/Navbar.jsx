import React, { useEffect, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import styles from '../styles/Navbar.module.css';

const Navbar = () => {
  const location = useLocation();
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 30);
    };
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <nav
      className={`${styles.navbar} ${scrolled ? styles.scrolled : ''}`}
      role="navigation"
      aria-label="Primary navigation"
    >
      <div className={styles.logo}>HERNANDEZ</div>
      <div>
        <Link
          to="/"
          className={location.pathname === '/' ? styles.active : ''}
        >
          Home
        </Link>
        <Link
          to="/contact"
          className={location.pathname === '/contact' ? styles.active : ''}
        >
          Contact
        </Link>
      </div>
    </nav>
  );
};

export default Navbar;
