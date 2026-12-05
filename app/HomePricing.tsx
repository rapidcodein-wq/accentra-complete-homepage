import styles from './HomePricing.module.css';

const roles = [
  {
    title: 'Bookkeeper',
    hourly: 12,
    linkLabel: 'Explore bookkeeping support',
    coverage: ['Transaction coding', 'Bank and credit card reconciliations', 'Accounts payable and receivable support'],
    href: '/services/accounting-bookkeeping',
  },
  {
    title: 'Senior Accountant',
    hourly: 15,
    linkLabel: 'Explore senior accounting',
    coverage: ['Month-end close', 'Journal entries and account schedules', 'Draft financial statements'],
    href: '/services/senior-accounting',
  },
  {
    title: 'Tax Preparer',
    hourly: 18,
    linkLabel: 'Explore tax preparation',
    perReturn: 65,
    coverage: ['Organized tax workpapers', 'Draft returns in your tax software (1040, 1065, 1120, 1120-S, etc.)', 'Open questions flagged for your firm’s review'],
    href: '/services/tax-preparation',
  },
];

export default function HomePricing() {
  return (
    <section className={`section wrap ${styles.section}`} id="pricing" aria-labelledby="pricing-title">
      <div className="section-heading">
        <div>
          <span className="eyebrow">PRICING</span>
          <h2 id="pricing-title">Accounting support by role</h2>
        </div>
        <p>Starting rates in USD for US CPA and accounting firms. We confirm the scope and rate before work begins.</p>
      </div>
      <table className={styles.grid} aria-labelledby="pricing-title">
        <thead>
          <tr>
            <th scope="col">Role</th>
            <th scope="col">Starting price</th>
            <th scope="col">What’s included</th>
          </tr>
        </thead>
        <tbody>
          {roles.map(({ title, hourly, perReturn, coverage, href, linkLabel }) => (
            <tr key={title}>
              <th scope="row">
                {title}
                <a className={styles.link} href={href}>{linkLabel}</a>
              </th>
              <td className={styles.rate}>
                <strong>${hourly}</strong> / hour
                {perReturn && <span> or from ${perReturn} per straightforward Form 1040</span>}
              </td>
              <td>
                <ul className={styles.coverage}>
                  {coverage.map((item) => <li key={item}>{item}</li>)}
                </ul>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
      <p className={styles.note}>We quote complex individual and business returns by scope. Your firm handles final review and filing.</p>
    </section>
  );
}
