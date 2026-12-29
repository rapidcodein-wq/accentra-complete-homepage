import Image from 'next/image';
import {ready} from '../../lib/discovery/server.mjs';

export const dynamic = 'force-dynamic';

export const metadata = {
  title: 'Book a discovery call',
  description: 'Schedule a complimentary 30-minute conversation with Accentra Accounting.',
  alternates: {canonical: 'https://www.accentraaccounting.com/book-a-meeting'}
};

export default function BookingPage() {
  if (ready()) {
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
      .callPage .callCard{width:min(720px,92%);margin:auto;border:1px solid #e2e7f2;background:#fff;box-shadow:0 14px 35px #101b340a;border-radius:20px;padding:clamp(24px,5vw,56px);text-align:center;line-height:1.65}
      .callPage .callCard a{display:inline-block;margin-top:16px;background:#2747ed;color:white;border-radius:10px;padding:12px 20px}
      .callPage .callHelp{text-align:center;margin:18px 8px}
      @media(max-width:760px){.callPage .callRow{min-height:66px}.callPage img{width:150px;height:auto}.callPage h1{margin:20px 8px}}
    `}</style>
    <div className="callTop"><div className="callRow">
      <a href="/"><Image src="/images/logo.svg" alt="Accentra Accounting" width={188} height={47} unoptimized /></a>
      <a href="/contact">Contact us</a>
    </div></div>
    <h1>Let’s talk about <span>your firm.</span></h1>
    <section className="callCard">
      <h2>Arrange your discovery call</h2>
      <p>Online scheduling is temporarily unavailable. Contact us to find a suitable time for a complimentary 30-minute call.</p>
      <a href="/contact">Contact us to arrange a call</a>
      <p className="callHelp">Or email <a style={{background:'none',color:'#2747ed',padding:0,margin:0}} href="mailto:hello@accentraaccounting.com">hello@accentraaccounting.com</a></p>
    </section>
  </main>
}
