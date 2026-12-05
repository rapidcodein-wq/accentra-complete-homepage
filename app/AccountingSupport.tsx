import { Check } from 'lucide-react';
import styles from './TaxPreparation.module.css';

const pages = {
  bookkeeping: {
    label: 'BOOKKEEPING SUPPORT FOR CPA FIRMS',
    title: 'Keep client books current between closes.',
    intro: 'We code transactions, reconcile bank and credit card accounts, and help track bills and invoices. Your team gets a clear list of anything that needs a decision.',
    image: '/images/editorial/home-books.webp',
    checklist: [
      ['Access and starting balances', ['Approved access to the ledger and document folders', 'Chart of accounts and coding rules', 'Last reconciled balances and the periods in scope']],
      ['Records for the period', ['Bank and credit card statements', 'Bills, invoices, receipts, and payment records', 'Payroll summaries and details for unusual transactions']],
    ],
    workflow: [
      ['Agree on the files and cadence', 'Choose a client file and confirm the period, coding rules, reporting deadlines, and where we should log questions.'],
      ['Update and reconcile', 'We code transactions, match payments to bills and invoices, reconcile balances, and flag missing support or unclear entries.'],
      ['Send a review summary', 'Your team receives an updated ledger, reconciliation summaries, and an open-items list. Your firm approves any changes that need judgment and authorizes payments.'],
    ],
    rate: 12,
    pricing: 'We confirm the client count, transaction volume, and cadence before work begins.',
  },
  senior: {
    label: 'SENIOR ACCOUNTING SUPPORT FOR CPA FIRMS',
    title: 'Move month-end close to review.',
    intro: 'Get help with close schedules, draft journal entries, and financial statements. Your reviewer gets the supporting detail and a clear view of what’s still open.',
    image: '/images/editorial/home-review.webp',
    checklist: [
      ['Close instructions', ['Close calendar, checklist, and reporting deadlines', 'Prior-period workpapers and reporting templates', 'Accounting policies and journal entry approval rules']],
      ['Current-period records', ['Trial balance and general ledger detail', 'Bank reconciliations and AP/AR aging reports', 'Payroll, fixed asset, debt, accrual, and prepaid schedules as applicable']],
    ],
    workflow: [
      ['Scope a first close', 'Agree on the entity, accounts, due dates, and who approves adjustments. Start with one period or an agreed set of accounts.'],
      ['Prepare schedules and draft entries', 'We tie schedules to the ledger, draft adjustments with supporting detail, and flag variances or unresolved balances for your team.'],
      ['Hand back a close package', 'Your reviewer gets reconciliations, draft journal entries, draft financial statements, and open items. Your firm approves adjustments and authorizes release of reports.'],
    ],
    rate: 15,
    pricing: 'We confirm the number of entities, close timetable, and reporting scope before work begins.',
  },
} as const;

export default function AccountingSupport({ role }: { role: keyof typeof pages }) {
  const page = pages[role];
  const service = role === 'senior' ? 'Senior Accounting' : 'Accounting & Bookkeeping';
  const inquiry = '/contact?service=' + encodeURIComponent(service);
  return (
    <>
      <section className={styles.hero}>
        <div className={`wrap ${styles.split}`}>
          <div>
            <a className="breadcrumb" href="/services">Services</a>
            <span className="eyebrow">{page.label}</span>
            <h1>{page.title}</h1>
            <p>{page.intro}</p>
            <div className={styles.actions}>
              <a className="button" href={inquiry}>Discuss your workload</a>
              <a className="textlink" href="#handoff-checklist">See the handoff checklist</a>
            </div>
          </div>
          <img src={page.image} alt="" fetchPriority="high" />
        </div>
      </section>
      <div className={`wrap ${styles.content}`}>
        <section id="handoff-checklist" aria-labelledby="checklist-title">
          <h2 id="checklist-title">What to send us</h2>
          <p>Share the relevant records through your firm’s approved channel and note any known gaps before we start.</p>
          <div className={styles.checklists}>
            {page.checklist.map(([title, items]) => (
              <div className={styles.panel} key={title}>
                <h3>{title}</h3>
                <ul className={styles.checklist}>
                  {items.map((item) => <li key={item}><Check size={18} aria-hidden="true" /><span>{item}</span></li>)}
                </ul>
              </div>
            ))}
          </div>
        </section>
        <section aria-labelledby="review-workflow">
          <h2 id="review-workflow">How the work reaches your reviewer</h2>
          <ol className={styles.workflow}>
            {page.workflow.map(([title, description]) => <li key={title}><h3>{title}</h3><p>{description}</p></li>)}
          </ol>
        </section>
        <section className={styles.pricing} aria-labelledby="service-pricing">
          <div>
            <h2 id="service-pricing">{role === 'senior' ? 'Senior accounting' : 'Bookkeeping'} pricing</h2>
            <p><strong>From ${page.rate}/hour in USD.</strong></p>
            <p>{page.pricing}</p>
          </div>
          <a className="button" href={inquiry}>Discuss a first engagement</a>
        </section>
      </div>
    </>
  );
}
