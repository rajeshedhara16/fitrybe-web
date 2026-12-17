import Link from "next/link";

export default function NotFound() {
  return (
    <div className="wrap doc">
      <h1>That page isn’t here</h1>
      <p className="doc-lede">The link may be old or mistyped.</p>
      <p>
        <Link href="/">Go to the home page</Link> or <Link href="/support">get help</Link>.
      </p>
    </div>
  );
}
