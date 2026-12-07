import styles from './SampleDeliverables.module.css';

export default function SampleDeliverables() {
  return (
    <div className={styles.page}>
      <section className={`wrap ${styles.intro}`}>
        <h1>Sample accounting deliverables</h1>
        <p>See the files and open questions your team could receive at review. Both samples use fictional data.</p>
        <div className={styles.jumps}>
          <a href="#monthly-close">Monthly close review ↓</a>
          <a href="#tax-handoff">Tax preparation handoff ↓</a>
        </div>
      </section>
      <div className={`wrap ${styles.samples}`}>
        <article id="monthly-close" className={styles.card} aria-labelledby="close-title">
          <header className={styles.cardHead}>
            <div><h2 id="close-title">Monthly close review</h2><p>Harbor Studio LLC · October 2026</p></div>
            <span className={styles.status}>1 item to resolve</span>
          </header>
          <div className={styles.body}>
            <table>
              <caption>Reconciliation summary</caption>
              <thead><tr><th scope="col">Account</th><th scope="col">Statement balance</th><th scope="col">Review status</th></tr></thead>
              <tbody>
                <tr><th scope="row">Operating checking</th><td>$24,860.00</td><td>Tied to ledger</td></tr>
                <tr><th scope="row">Business savings</th><td>$8,500.00</td><td>Tied to ledger</td></tr>
                <tr><th scope="row">Business credit card</th><td>$3,420.00</td><td>Payment to trace</td></tr>
              </tbody>
            </table>
            <div className={styles.note}>
              <h3>Reviewer action</h3>
              <p>The card statement shows a <strong>$480 payment on October 29</strong>. October bank activity does not show a match. Ask for the payment confirmation and check whether it cleared in November before approving any adjustment.</p>
            </div>
          </div>
        </article>
        <article id="tax-handoff" className={styles.card} aria-labelledby="tax-title">
          <header className={styles.cardHead}>
            <div><h2 id="tax-title">Tax preparation handoff</h2><p>Sample individual return · Form 1040</p></div>
            <span className={styles.status}>Draft for review</span>
          </header>
          <div className={styles.body}>
            <table>
              <caption>Workpaper index</caption>
              <thead><tr><th scope="col">Reference</th><th scope="col">Workpaper</th><th scope="col">Review status</th></tr></thead>
              <tbody>
                <tr><th scope="row">WP-01</th><td>Draft Form 1040</td><td>Ready for review</td></tr>
                <tr><th scope="row">WP-02</th><td>Income tie-out</td><td>Agrees to source forms</td></tr>
                <tr><th scope="row">WP-03</th><td>Estimated tax payments</td><td>Confirmation needed</td></tr>
              </tbody>
            </table>
            <div className={styles.note}>
              <h3>Reviewer action</h3>
              <p>Confirm the <strong>September estimated payment</strong> with the client and update the draft if the amount differs. Your firm completes final review and filing.</p>
            </div>
          </div>
        </article>
        <section className={styles.next} aria-labelledby="samples-next">
          <div><h2 id="samples-next">Have a review format you already use?</h2><p>Tell us what your reviewer needs back for the first close or tax batch.</p></div>
          <a className="button" href="/contact">Discuss your workflow</a>
        </section>
      </div>
    </div>
  );
}
