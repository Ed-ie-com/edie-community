import Link from "next/link";
import type { ReactNode } from "react";

export function LegalPage({
  kicker,
  title,
  updated,
  intro,
  children,
}: {
  kicker: string;
  title: string;
  updated?: string;
  intro: ReactNode;
  children: ReactNode;
}) {
  return (
    <main className="min-h-screen bg-slate-100 px-5 py-8">
      <article className="mx-auto max-w-3xl rounded-md border border-slate-200 bg-white p-6 shadow-sm">
        <p className="text-sm font-medium uppercase tracking-[0.18em] text-teal-700">{kicker}</p>
        <h1 className="mt-3 text-4xl font-semibold tracking-normal text-slate-950">{title}</h1>
        {updated ? <p className="mt-2 text-sm text-slate-500">Effective {updated}</p> : null}
        <div className="mt-4 space-y-3 leading-7 text-slate-700">{intro}</div>
        <div className="mt-6 space-y-6 text-sm leading-6 text-slate-700">{children}</div>
        <Link
          className="mt-8 inline-flex rounded-md border border-slate-300 px-4 py-2 text-sm font-semibold text-slate-700 transition hover:border-teal-500 hover:text-teal-800"
          href="/"
        >
          Back to Ed.ie
        </Link>
      </article>
    </main>
  );
}

export function LegalSection({
  id,
  title,
  children,
}: {
  id?: string;
  title: string;
  children: ReactNode;
}) {
  return (
    <section className="scroll-mt-6" id={id}>
      <h2 className="text-lg font-semibold text-slate-950">{title}</h2>
      <div className="mt-2 space-y-2">{children}</div>
    </section>
  );
}

export function LegalList({ children }: { children: ReactNode }) {
  return <ul className="list-disc space-y-1 pl-5">{children}</ul>;
}

export function LegalLink({ href, children }: { href: string; children: ReactNode }) {
  const className = "font-semibold text-teal-700 underline decoration-teal-300 underline-offset-4 hover:text-teal-900";
  return href.startsWith("/") ? (
    <Link className={className} href={href}>{children}</Link>
  ) : (
    <a className={className} href={href}>{children}</a>
  );
}
