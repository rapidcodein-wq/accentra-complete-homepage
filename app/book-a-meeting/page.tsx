import Image from 'next/image';

export const metadata = {
  title: 'Book a discovery call',
  description: 'Schedule a complimentary 30-minute conversation with Accentra Accounting.',
  alternates: {canonical: 'https://www.accentraaccounting.com/book-a-meeting'}
};

const booking='https://accentraaccounting.zohobookings.in/506947000000027045';
const calendar='https://accentraaccounting.zohobookings.in/portal-embed#/506947000000027045';

export default function BookingPage() {
  if (process.env.DISCOVERY_ENABLED==='true') {
    return <iframe title="Book an Accentra Accounting discovery call" src="/discovery/index.html" style={{display:'block',border:0,width:'100%',height:'100dvh'}}/>;
  }
  return <main className="callPage">
    <style>{`
      .callPage{min-height:100dvh;background:#f4f6fb;color:#101b34;font-family:'DM Sans',sans-serif;padding-bottom:26px}
      .callPage .callTop{background:white;border-bottom:1px solid #e2e7f2}
      .callPage .callRow{width:min(1160px,94%);margin:auto;display:flex;align-items:center;justify-content:space-between;min-height:80px}
      .callPage a{color:#2747ed;font-size:15px;font-weight:700}
      .callPage a:hover{text-decoration:underline}
      .callPage h1{font:700 clamp(26px,3.5vw,40px)/1.2 Manrope,sans-serif;letter-spacing:-.04em;text-align:center;margin:32px 12px 22px;color:#101b34}
      .callPage h1 span{color:#2747ed}
      .callPage iframe{display:block;width:min(1160px,96%);margin:auto;border:1px solid #e2e7f2;background:#fff;box-shadow:0 14px 35px #101b340a;border-radius:20px;height:clamp(740px,82dvh,980px)}
      .callPage .callHelp{text-align:center;margin:18px 8px}
      @media(max-width:760px){.callPage .callRow{min-height:66px}.callPage img{width:150px;height:auto}.callPage iframe{height:90dvh;min-height:650px;border-radius:12px}.callPage h1{margin:20px 8px}}
    `}</style>
    <div className="callTop"><div className="callRow">
      <a href="/"><Image src="/images/logo.svg" alt="Accentra Accounting" width={188} height={47} unoptimized /></a>
      <a href="/contact">Contact us</a>
    </div></div>
    <h1>Let’s talk about <span>your firm.</span></h1>
    <iframe title="Choose a time for a free 30-minute Discovery Call via Zoho Meeting" src={calendar} />
    <p className="callHelp"><a href={booking} target="_blank" rel="noopener noreferrer">Open the calendar in a new tab</a></p>
  </main>
}
