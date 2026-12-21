import type { Metadata } from "next";
import Link from "next/link";
import { connection } from "next/server";
import "./globals.css";

export const metadata: Metadata = {
  title: { default: "Campus Events", template: "%s · Campus Events" },
  description: "A student event directory for exploring sample campus activities.",
};

const navigation = [
  { href: "/", label: "Home" },
  { href: "/events", label: "Events" },
  { href: "/about", label: "About" },
];

export default async function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  await connection();

  return (
    <html lang="en">
      <body>
        <a className="skip-link" href="#main">Skip to content</a>
        <header className="site-header">
          <div className="shell header-inner">
            <Link className="brand" href="/">
              <span className="brand-mark" aria-hidden="true">CE</span>
              Campus Events
            </Link>
            <nav aria-label="Main navigation">
              {navigation.map(({ href, label }) => (
                <Link key={href} href={href}>{label}</Link>
              ))}
            </nav>
          </div>
        </header>
        <main id="main" className="shell site-main">{children}</main>
        <footer className="site-footer">
          <div className="shell footer-inner">
            <span>Saad Iqbal · SP24-BCS-086</span>
            <span>CSC337 Advanced Web Technologies</span>
          </div>
        </footer>
      </body>
    </html>
  );
}
