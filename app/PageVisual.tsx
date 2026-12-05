// Select editorial artwork by subject. Policy pages use a text-only layout.
export default function PageVisual({subject, image, alt = ''}:{subject:string;image?:string;alt?:string}){
  if(/privacy|terms|do.not.sell/i.test(subject))return null;
  const editorial: [RegExp,string][]=[
    [/podcast/i,'podcast'], [/webinar/i,'webinar'], [/events/i,'events'], [/guide|insights/i,'guides'],
    [/security|access|confidential/i,'access'], [/cfo/i,'forecast'], [/engagement|scope/i,'scope'],
    [/handover|handoff|how it works|process/i,'handoff'], [/case.stud|testimonial/i,'review'],
    [/career|about|who we serve/i,'workshop'], [/faq|conversation|consultation/i,'conversation'],
    [/hire-dedicated-accountant/i,'review'], [/hire-dedicated-ap/i,'handoff'],
    [/hire-dedicated-ar/i,'review'], [/our services/i,'reception'],
  ];
  const scene=editorial.find(([pattern])=>pattern.test(subject));
  const art: [RegExp,string][]=[
    [/payable|payment/i,'accounts-payable-outsourcing-controls'],
    [/receivable|collections/i,'accounts-receivable-aging-review'],
    [/bank|reconcil/i,'bank-reconciliation-outstanding-items'],
    [/audit|evidence/i,'audit-support-pbc-tracker'],
    [/tax|busy season/i,'tax-season-capacity-planning'],
    [/report|month.end|close/i,'month-end-close-checklist-cpa-firms'],
    [/white.label|client communication/i,'white-label-client-communication'],
    [/staff|hire|career|recruit/i,'offshore-accountant-interview'],
    [/bookkeep|pilot/i,'bookkeeping-outsourcing-pilot'],
  ];
  const match=art.find(([pattern])=>pattern.test(subject));
  const src=image||(scene?'/images/editorial/'+scene[1]+'.webp':match?'/images/blog/'+match[1]+'.webp':/about|team|partner|contact|consultation|serve/i.test(subject)?'/images/team.webp':'/images/office.webp');
  return <img className="page-visual" src={src} width="960" height="540" alt={alt}/>;
}
