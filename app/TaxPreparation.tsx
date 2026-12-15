import { ArrowRight, Check, ChevronDown, FileCheck2, FolderOpen, MessageSquareText } from 'lucide-react';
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

const questions = [
  ['Can we start with a few returns?', 'Yes. Choose a small batch that reflects your normal workload. Agree on the checklist and review date first, then use the feedback from your reviewer to plan the next batch.'],
  ['How quickly can we get a draft back?', 'We agree on a delivery date after checking the return mix, document readiness and reviewer availability. If a missing item affects that date, we flag it for your team.'],
  ['Can you work in our tax software?', 'Share the software name, version and access requirements when you contact us. We confirm compatibility and permissions before accepting the batch.'],
  ['Who contacts the client and files the return?', 'Your firm handles client conversations, technical decisions, final review, signing and filing. We send questions to your designated contact and update drafts based on your feedback.'],
  ['How should we share taxpayer information?', 'Use the first call to describe the work without sharing taxpayer records. Before granting access, confirm the team location, required permissions, client consents and approved document channel with your compliance lead.'],
  ['What happens if a corrected form arrives?', 'Identify the replacement document in the shared file. We update the affected draft and workpaper, then flag the change for your reviewer. Your firm decides how to handle any return already filed.'],
];

const packageItems = [
  [FileCheck2, 'Draft return', 'Prepared in the software agreed with your team.'],
  [FolderOpen, 'Supporting workpapers', 'Schedules that point back to the source documents.'],
  [MessageSquareText, 'Open questions', 'Missing records and decisions for your reviewer.'],
] as const;

export default function TaxPreparation() {
  return (
    <>
      <section className={styles.hero}>
        <img src="/images/blog/outsource-1040-tax-preparation-pilot.webp" alt="" fetchPriority="high" />
        <div className={`wrap ${styles.intro}`}>
          <a href="/services">Services</a> / Tax preparation
          <h1>Tax preparation outsourcing for US CPA firms</h1>
          <p>When complete files are waiting for a preparer, send us a batch. We’ll prepare the drafts and workpapers so your team can focus on review and client decisions.</p>
          <div className={styles.actions}>
            <a className="button" href={inquiry}>Discuss your tax workload <ArrowRight size={18} /></a>
            <a href="#tax-checklist">See the checklist <ChevronDown size={16} /></a>
          </div>
        </div>
      </section>
      <section className={`wrap ${styles.scope}`} aria-label="Returns we help prepare">
        <dl className={styles.returnGrid}>
          {returns.map(([form, entity]) => <div key={form}><dt>Form {form}</dt><dd>{entity}</dd></div>)}
        </dl>
      </section>
      <section className={`wrap ${styles.sample}`}>
        <div>
          <span className="eyebrow">FROM PREPARATION TO REVIEW</span>
          <h2>What comes back with each draft?</h2>
          <p>A reviewer shouldn’t have to reopen every source file to figure out what’s missing. We organize the support and flag questions for your team.</p>
          <a className="textlink" href="/blogs/outsourcing-tax-preparation-in-us">See how a ten-return batch works →</a>
        </div>
        <div className={styles.package}>
          {packageItems.map(([Icon, title, detail]) => (
            <div key={title}><Icon aria-hidden="true" size={24} /><div><h3>{title}</h3><p>{detail}</p></div></div>
          ))}
          <p><strong>Sample reviewer note</strong><br />The organizer lists two brokerage accounts. We received a tax statement for one. Can your team confirm whether the second account closed?</p>
        </div>
      </section>
      <section className={styles.tint} id="tax-checklist">
        <div className="wrap">
          <h2>Tax prep handoff checklist</h2>
          <p>Include the tax year, forms, states, deadlines, reviewer instructions and known gaps. We’ll confirm the scope before you share records through your approved channel.</p>
          <div className={styles.checklists}>
            {checklists.map(({ title, items }) => (
              <div className={styles.panel} key={title}>
                <h3>{title}</h3>
                <ul className={styles.checklist}>
                  {items.map(item => <li key={item}><Check size={18} aria-hidden="true" /><span>{item}</span></li>)}
                </ul>
              </div>
            ))}
          </div>
          <a className="textlink" href="/blogs/tax-document-collection-checklist-cpa-firms">View a sample document tracker →</a>
        </div>
      </section>
      <section className={`wrap ${styles.process}`}>
        <h2>How your first batch works</h2>
        <ol className={styles.workflow}>
          {workflow.map(([title, description]) => <li key={title}><h3>{title}</h3><p>{description}</p></li>)}
        </ol>
      </section>
      <section className={styles.pricing}>
        <div className="wrap">
          <div>
            <h2>Tax preparation pricing</h2>
            <p>From <strong>$18 per hour</strong> or <strong>$65 per straightforward Form 1040</strong>.</p>
            <p>We quote business and complex individual returns after reviewing the scope.</p>
          </div>
          <a className="button" href={inquiry}>Get a quote for your batch <ArrowRight size={18} /></a>
        </div>
      </section>
      <section className={`wrap ${styles.faq}`}>
        <div><h2>Questions from CPA firms</h2><a className="textlink" href="/security">Review our access and security guidance →</a></div>
        <div>
          {questions.map(([question, answer]) => (
            <details key={question}>
              <summary>{question}<ChevronDown size={20} aria-hidden="true" /></summary>
              <p>{answer}</p>
            </details>
          ))}
        </div>
      </section>
    </>
  );
}

