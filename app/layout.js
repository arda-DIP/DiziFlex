import '@fortawesome/fontawesome-svg-core/styles.css';
import { config } from '@fortawesome/fontawesome-svg-core';
import './globals.css';
import Navbar from '@/components/Navbar';
config.autoAddCss = false;
export const metadata = { title: 'Sahne: Dizi ve Film', description: 'Dizi ve film platformu' };
export default function Layout({ children }) {
  return (
    <html lang="tr">
      <head><link href="https://fonts.googleapis.com/css2?family=Bricolage+Grotesque:wght@700;800&family=Figtree:wght@400;600&display=swap" rel="stylesheet" /></head>
      <body><Navbar /><main className="mx-auto max-w-6xl px-4 py-6">{children}</main></body>
    </html>
  );
}
