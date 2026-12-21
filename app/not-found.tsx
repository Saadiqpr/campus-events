import Link from "next/link";

export default function NotFound() {
  return (
    <div className="detail">
      <div className="page-intro">
        <h1>Page not found</h1>
        <p>The page or event you’re looking for isn’t in the directory.</p>
      </div>
      <Link className="button button-dark" href="/events">Back to events <span aria-hidden="true">→</span></Link>
    </div>
  );
}
