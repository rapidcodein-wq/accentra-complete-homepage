'use client';
import {useState} from 'react';
import styles from './ArticleHero.module.css';

const initial = ['40','32','24','12','12'];
const labels = ['Complete files arriving','Current preparation capacity','Current review capacity','Extra drafts from a new preparer','Extra reviews from a new reviewer'];

export default function TaxStaffingCalculator(){
  const [values,setValues]=useState<string[]>(initial);
  const valid=values.every(value=>value.trim()!==''&&Number.isInteger(Number(value))&&Number(value)>=0&&Number(value)<=99999);
  const [files,prep,review,extraPrep,extraReview]=values.map(Number);
  const baseline=Math.min(files,prep,review);
  const withPreparer=Math.min(files,prep+extraPrep,review);
  const withReviewer=Math.min(files,prep,review+extraReview);
  return <div className={styles.staffingCalculator} aria-label="Weekly staffing calculator">
    <h3>Try your firm’s numbers</h3>
    <p>Enter returns per week for one type of work, such as routine 1040s. Starting figures are illustrative.</p>
    {labels.map((label,index)=><label key={label}>
      <span>{label}</span>
      <input type="number" inputMode="numeric" min={0} max={99999} step={1} required value={values[index]} onChange={event=>setValues(prev=>prev.map((value,i)=>i===index?event.target.value:value))}/>
    </label>)}
    <button type="button" className="button" onClick={()=>setValues([...initial])}>Reset example</button>
    <output aria-live="polite">
      {valid?<><div>Current weekly output <strong>{baseline} / week</strong></div>
      <div>With a preparer <strong>{withPreparer} (+{withPreparer-baseline})</strong></div>
      <div>With a reviewer <strong>{withReviewer} (+{withReviewer-baseline})</strong></div></>:<div>Enter a whole number from 0 to 99,999 in each box.</div>}
    </output>
    <p>Weekly output is the smallest of complete files, preparation slots and review slots. This estimate assumes steady flow, similar returns, no opening backlog and no further delays after review. It excludes training time and filing.</p>
  </div>;
}
