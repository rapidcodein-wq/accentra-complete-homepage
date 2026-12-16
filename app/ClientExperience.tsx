import styles from './ClientExperience.module.css';

export default function ClientExperience() {
  return (
    <section className={`wrap ${styles.section}`} aria-labelledby="client-experience-title">
      <div className={styles.experience}>
        <div>
          <span className="eyebrow">OUR EXPERIENCE</span>
          <h2 id="client-experience-title">Experienced hands behind your firm.</h2>
          <p>We bring hands-on experience in the work that fills a CPA firm’s week. Closing the books, preparing tax workpapers, reconciling accounts, and flagging questions before review.</p>
          <dl className={styles.metrics}>
            <div><dt>Years of team experience</dt><dd>10+</dd></div>
            <div><dt>Clients supported by our team</dt><dd>67</dd></div>
            <div><dt>Accentra founded</dt><dd>2021</dd></div>
          </dl>
          <a className="textlink" href="/about">Meet Accentra Accounting</a>
        </div>
        <figure>
          <img src="/images/editorial/accounting-experience.webp" width="1200" height="675" alt="Colleagues reviewing printed charts around a table" loading="lazy" />
          <figcaption>Illustrative photo by <a href="https://www.pexels.com/photo/people-discuss-about-graphs-and-rates-3184292/">fauxels on Pexels</a></figcaption>
        </figure>
      </div>
    </section>
  );
}
