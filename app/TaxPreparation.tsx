import { Check } from 'lucide-react';
import styles from './TaxPreparation.module.css';

const inquiry = '/contact?service=Tax%20Preparation';

const returns = [
  ['1040', 'Individuals'],
  ['1065', 'Partnerships'],
  ['1120-S', 'S corporations'],
  ['1120', 'C corporations'],
];

const checklists = [
  {
    title: 'Individual returns',
    items: [
      'Prior-year federal and state returns and your current-year organizer',
      'Applicable income records (W-2s, 1099s, Schedule K-1s, etc.)',
      'Records supporting deductions, credits, and estimated payments',
      'Business or rental income and expense records, where applicable',
    ],
  },
  {
    title: 'Business returns',
    items: [
      'Prior-year returns, workpapers, and depreciation schedules',
      'Year-end trial balance, general ledger, P&L, and balance sheet',
      'Fixed asset additions and disposals, loans, payroll, and applicable state records',
      'Ownership changes, contributions, distributions, and partner or shareholder details',
    ],
  },
];

const workflow = [
  ['Agree on the scope', 'Start with a sample batch. We confirm return types, deadlines, your software, and what your reviewer expects to see.'],
  ['Prepare and flag questions', 'We organize source documents, prepare the draft in your approved software, and log missing items or questions for your team.'],
  ['Hand back a review package', 'You receive the draft return, supporting workpapers, and the open-items list. We work through your reviewer’s notes before your firm signs and files.'],
];

export default function TaxPreparation() {
  return (
    <>
      <section className={styles.hero}>
        <div className={`wrap ${styles.split}`}>
          <div>
            <a className="breadcrumb" href="/services">Services</a>
            <span className="eyebrow">US TAX PREPARATION FOR CPA FIRMS</span>
            <h1>Outsourced tax preparation for CPA firms</h1>
            <p>Get help with seasonal tax prep or a recurring backlog. Send us your source documents and preparation checklist. We’ll return draft returns, organized workpapers, and a list of open questions. Your firm handles final review, signing, and filing.</p>
            <div className={styles.actions}>
              <a className="button" href={inquiry}>Discuss your tax workload</a>
              <a className="textlink" href="#tax-checklist">See the handoff checklist</a>
            </div>
          </div>
          <img src="/images/blog/outsource-1040-tax-preparation-pilot.webp" alt="Accounting team reviewing tax documents" fetchPriority="high" />
        </div>
      </section>
      <div className={`wrap ${styles.content}`}>
        <section aria-labelledby="return-types">
          <h2 id="return-types">Returns we help prepare</h2>
          <dl className={styles.returnGrid}>
            {returns.map(([form, entity]) => <div key={form}><dt>Form {form}</dt><dd>{entity}</dd></div>)}
          </dl>
          <p>Tell us which federal forms and state returns you need help with. We confirm the scope before you send the first batch.</p>
        </section>

        <section id="tax-checklist" aria-labelledby="checklist-title">
          <h2 id="checklist-title">Tax prep handoff checklist</h2>
          <p>For every batch, include the tax year, return types, states, deadlines, your reviewer’s instructions, and any known missing items. Share documents through your firm’s approved channel.</p>
          <div className={styles.checklists}>
            {checklists.map(({ title, items }) => (
              <div className={styles.panel} key={title}>
                <h3>{title}</h3>
                <ul className={styles.checklist}>
                  {items.map((item) => <li key={item}><Check size={18} aria-hidden="true" /><span>{item}</span></li>)}
                </ul>
              </div>
            ))}
          </div>
        </section>

        <section aria-labelledby="tax-workflow">
          <h2 id="tax-workflow">What happens between intake and review</h2>
          <ol className={styles.workflow}>
            {workflow.map(([title, description]) => <li key={title}><h3>{title}</h3><p>{description}</p></li>)}
          </ol>
        </section>

        <section className={styles.pricing} aria-labelledby="tax-pricing">
          <div>
            <h2 id="tax-pricing">Tax prep pricing</h2>
            <p><strong>From $18/hour or $65 per straightforward Form 1040.</strong></p>
            <p>We quote business returns and complex individual returns after reviewing the scope.</p>
          </div>
          <a className="button" href={inquiry}>Scope a first batch</a>
        </section>
      </div>
    </>
  );
}
