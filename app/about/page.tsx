import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = { title: "About" };

export default function AboutPage() {
  return (
    <div className="detail">
      <div className="page-intro">
        <h1>About Campus Events</h1>
        <p>A student directory for finding activities, checking their schedule, and exploring what campus groups do.</p>
      </div>
      <div className="about-note">
        <h2>Sample event data</h2>
        <p>All listings in this CSC337 project are fictional. Use the events page to try the search and category filters.</p>
        <Link href="/events">Explore the directory <span aria-hidden="true">→</span></Link>
      </div>
    </div>
  );
}
