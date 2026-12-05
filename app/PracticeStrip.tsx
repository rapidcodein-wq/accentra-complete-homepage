'use client';

import { useEffect, useRef, useState } from 'react';
import { services } from './data';

const platforms = [
  ['QuickBooks Online', 'Xero', 'Sage', 'BILL', 'FreeAgent', 'Dext', 'NetSuite', 'Zoho Books', 'Expensify', 'Hubdoc'],
  ['Drake Tax', 'CCH Axcess', 'UltraTax CS', 'IRIS', 'TaxCalc', 'BrightPay', 'Karbon', 'Canopy', 'Excel', 'Google Sheets'],
];

const brandSites: Record<string, string> = {
  'QuickBooks Online': 'quickbooks.intuit.com', Xero: 'xero.com', Sage: 'sage.com',
  BILL: 'bill.com', FreeAgent: 'freeagent.com', Dext: 'dext.com',
  NetSuite: 'netsuite.com', Expensify: 'expensify.com',
  Hubdoc: 'hubdoc.com', 'Drake Tax': 'drakesoftware.com', 'CCH Axcess': 'wolterskluwer.com',
  'UltraTax CS': 'tax.thomsonreuters.com', IRIS: 'iris.co.uk', TaxCalc: 'taxcalc.com',
  BrightPay: 'brightpay.co.uk', Karbon: 'karbonhq.com', Canopy: 'getcanopy.com',
  Excel: 'excel.cloud.microsoft', 'Google Sheets': 'sheets.google.com',
};

const metrics = [
  [services.length, 'Core accounting services'],
  [platforms.flat().length, 'Featured software tools'],
  [2, 'Markets we support'],
] as const;

export default function PracticeStrip() {
  const band = useRef<HTMLDivElement>(null);
  const [progress, setProgress] = useState(1);
  useEffect(() => {
    if (!band.current || !window.IntersectionObserver || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    let frame = 0;
    const observer = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return;
      observer.disconnect();
      const start = performance.now();
      const tick = (now: number) => {
        const fraction = Math.min((now - start) / 1400, 1);
        setProgress(1 - (1 - fraction) ** 2);
        if (fraction < 1) frame = requestAnimationFrame(tick);
      };
      frame = requestAnimationFrame(tick);
    });
    observer.observe(band.current);
    return () => { observer.disconnect(); cancelAnimationFrame(frame); };
  }, []);
  return <>
    <div className="practice-metrics" ref={band}>
      <div className="wrap metric-grid">{metrics.map(([total, label]) =>
        <div key={label}><strong aria-hidden="true">{Math.round(total * progress)}</strong><span className="metric-reader">{total} </span><span>{label}</span></div>
      )}</div>
    </div>
    <section className="practice-tools" aria-labelledby="practice-tools-title">
      <span className="eyebrow">SOFTWARE EXPERTISE</span>
      <h2 id="practice-tools-title">We work in the tools <em>your firm uses.</em></h2>
      <p>From QuickBooks and Drake Tax to FreeAgent and IRIS, we work across the software US and UK accountants use every day.</p>
      <div className="tool-window">{platforms.map((row, i) =>
        <div className={'tool-track row-' + i} key={row[0]}>{[0, 1].map(copy =>
          <div className="tool-group" key={copy} aria-hidden={copy === 1 || undefined}>{row.map(name => <span key={name} className="brand-tile">{name === 'Zoho Books' ? <img src="/images/zoho-books.webp" width="116" height="41" alt="Zoho Books" loading="lazy"/> : <><img width="32" height="32" loading="lazy" alt="" src={`https://www.google.com/s2/favicons?domain=${brandSites[name]}&sz=128`} onError={e=>{e.currentTarget.hidden=true}}/>{name}</>}</span>)}</div>
        )}</div>
      )}</div>
    </section>
  </>;
}
