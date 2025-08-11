import React from 'react';
import styles from '../styles/Home.module.css';

const phoneNumber = '+15065551234';

const Home = () => {
  const handleCallClick = () => {
    window.location.href = `tel:${phoneNumber}`;
  };

  return (
    <main className={styles.main} role="main">
      <div className={styles.tagline}>Lawncare &amp; More — Lubbock, TX</div>
      <h1>Reliable, Professional Landscaping Services</h1>
      <p>
        From lawn maintenance and irrigation to expert hardscaping, we
        deliver precision and care on every project. Locally owned and deeply
        committed to the Lubbock community.
      </p>
      <button
        className={styles.ctaBtn}
        onClick={handleCallClick}
        aria-label="Call Hernandez Lawncare"
        type="button"
      >
        (506) 555-1234
      </button>

      <section className={styles.contact} aria-label="Contact Information">
        <p>
          <strong>Services:</strong> Lawn Maintenance, Landscaping,
          Irrigation, Hardscaping
        </p>
        <p>
          <strong>Service Area:</strong> Lubbock and surrounding communities
        </p>
        <p>
          <strong>Email:</strong>{' '}
          <a href="mailto:info@hernandezlawncare.com">
            info@hernandezlawncare.com
          </a>
        </p>
      </section>
    </main>
  );
};

export default Home;
