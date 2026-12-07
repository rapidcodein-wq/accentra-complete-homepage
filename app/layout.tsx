import type { Metadata } from "next";
import "./globals.css";
import VisitPopup from "./VisitPopup";
export const metadata: Metadata = {title:{default:"Accentra Accounting | Your Accounting Outsourcing Partner",template:"%s | Accentra Accounting"},description:"An extended accounting team for US CPA firms, accounting practices and bookkeeping businesses. Explore bookkeeping, tax preparation and offshore staffing.",icons:{icon:{url:"/favicon.svg",type:"image/svg+xml",sizes:"any"}}};

const resetScrollOnReload = `
  (() => {
    const navigation = performance.getEntriesByType('navigation')[0];
    if (navigation?.type !== 'reload') return;

    const previousRestoration = history.scrollRestoration;
    history.scrollRestoration = 'manual';

    window.addEventListener('pageshow', () => {
      requestAnimationFrame(() => {
        window.scrollTo({ top: 0, left: 0, behavior: 'instant' });
        history.scrollRestoration = previousRestoration;
      });
    }, { once: true });
  })();
`;

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <script dangerouslySetInnerHTML={{ __html: resetScrollOnReload }} />
      </head>
      <body>
        {children}
        <VisitPopup />
      </body>
    </html>
  );
}
