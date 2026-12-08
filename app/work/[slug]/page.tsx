import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { getWork, WORKS } from "@/lib/work";
import { ClassTag } from "@/components/report/Findings";
import { Terminal } from "@/components/report/Terminal";
import { EndOfReport } from "@/components/report/TopBar";
import { SlideDeck } from "@/components/work/SlideDeck";
import { DioramaViewer } from "@/components/work/DioramaViewer";

export const dynamicParams = false;

export function generateStaticParams() {
  return WORKS.map((w) => ({ slug: w.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const work = getWork(slug);
  if (!work) return {};
  return {
    title: `${work.id} ${work.title}`,
    description: work.summary,
    openGraph: work.image ? { images: [{ url: work.image, width: 1200, height: 800 }] } : undefined,
  };
}

/** Renders `inline code` spans inside plain copy. */
function Prose({ text }: { text: string }) {
  return <>{text.split(/(`[^`]+`)/g).map((part, i) => (part.startsWith("`") ? <code key={i}>{part.slice(1, -1)}</code> : part))}</>;
}

function Evidence({ slug }: { slug: string }) {
  const work = getWork(slug)!;
  if (work.media === "diorama") return <DioramaViewer poster={work.image} />;
  if (work.image && work.media !== "slides")
    return <Image src={work.image} alt={`${work.title} screenshot`} fill loading="eager" fetchPriority="high" sizes="(min-width:1360px) 1280px, 100vw" className="object-cover object-top" />;
  if (work.command) return <Terminal command={work.command} title={work.title} large />;
  return null;
}

export default async function WorkPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const work = getWork(slug);
  if (!work) notFound();

  const idx = WORKS.indexOf(work);
  const prev = WORKS[(idx - 1 + WORKS.length) % WORKS.length];
  const next = WORKS[(idx + 1) % WORKS.length];
  const hasEvidence = work.media === "diorama" || (work.image && work.media !== "slides") || work.command;

  return (
    <div className="mx-auto max-w-[1360px] px-3 pb-16 pt-8 sm:px-8 lg:pt-12">
      <Link href="/#findings" className="font-mono text-xs uppercase tracking-[0.08em] text-ink-2 hover:text-signal">
        ← Back to findings
      </Link>

      <article className="grain mt-4 border border-rule bg-sheet shadow-[0_30px_60px_-40px_rgba(0,0,0,0.25)]">
        <header className="px-5 pb-10 pt-6 sm:px-12 sm:pt-8">
          <div className="flex flex-wrap items-center justify-between gap-3 border-y border-rule py-2.5 font-mono text-[11px] uppercase tracking-[0.08em]">
            <span className="text-signal">Finding {work.id}</span>
            <ClassTag cls={work.cls} />
            <span className="text-ink-3">
              {work.lang} · {work.year}
            </span>
          </div>
          <h1 className="mt-8 text-[clamp(2.6rem,6vw,5rem)] font-semibold leading-[0.95] tracking-[-0.03em]">{work.title}</h1>
          {work.subtitle && <p className="mt-3 font-serif text-xl italic text-ink-2">{work.subtitle}</p>}
          <p className="mt-6 max-w-3xl text-xl leading-relaxed">{work.lede}</p>
        </header>

        {hasEvidence && (
          <figure className="border-y border-rule">
            <div className={`relative w-full overflow-hidden bg-ink ${work.image || work.media === "diorama" ? "aspect-[16/9] max-h-[70vh]" : "h-[220px]"}`}>
              <Evidence slug={work.slug} />
            </div>
            <figcaption className="px-5 py-2 font-mono text-[11px] uppercase tracking-[0.08em] text-ink-3 sm:px-12">
              Exhibit A — {work.media === "diorama" ? "live scene" : work.image ? "screenshot of the live build" : "representative command"}
            </figcaption>
          </figure>
        )}

        <div className="grid gap-12 px-5 py-12 sm:px-12 lg:grid-cols-[minmax(0,1fr)_280px]">
          <div className="prose-report max-w-[66ch]">
            {work.sections.map((s, i) => (
              <section key={s.heading} className={i ? "mt-10" : ""}>
                <h2 className="flex items-baseline gap-3 text-xl font-semibold tracking-tight">
                  <span className="font-mono text-sm font-normal text-signal">
                    {work.id.slice(3)}.{i + 1}
                  </span>
                  {s.heading}
                </h2>
                {s.body.map((p, j) => (
                  <p key={j} className="mt-3 leading-relaxed text-ink-2">
                    <Prose text={p} />
                  </p>
                ))}
              </section>
            ))}

            {work.media === "slides" && (
              <section className="mt-12">
                <h2 className="text-xl font-semibold tracking-tight">Presentation</h2>
                <SlideDeck />
              </section>
            )}
          </div>

          <aside className="space-y-8 lg:border-l lg:border-rule lg:pl-8">
            {work.links.length > 0 && (
              <ul className="space-y-2">
                {work.links.map((l) => (
                  <li key={l.href}>
                    <a href={l.href} target="_blank" rel="noreferrer" className="flex items-center justify-between border border-ink px-4 py-3 font-mono text-xs uppercase tracking-[0.08em] transition-colors hover:bg-ink hover:text-sheet">
                      {l.label} <span aria-hidden>↗</span>
                    </a>
                  </li>
                ))}
              </ul>
            )}

            {work.facts && (
              <dl className="divide-y divide-rule border-y border-rule">
                {work.facts.map((f) => (
                  <div key={f.label} className="py-3">
                    <dt className="font-mono text-[11px] uppercase tracking-[0.08em] text-ink-3">{f.label}</dt>
                    <dd className="mt-0.5 text-lg font-medium">{f.value}</dd>
                  </div>
                ))}
              </dl>
            )}

            {work.role && (
              <div>
                <h2 className="kicker">Role</h2>
                <p className="mt-1">{work.role}</p>
              </div>
            )}

            <div>
              <h2 className="kicker">Stack</h2>
              <ul className="mt-2 flex flex-wrap gap-1.5">
                {work.stack.map((s) => (
                  <li key={s} className="border border-rule px-2 py-0.5 text-sm">
                    {s}
                  </li>
                ))}
              </ul>
            </div>
          </aside>
        </div>

        <nav className="grid border-t border-rule sm:grid-cols-2">
          <Link href={`/work/${prev.slug}`} className="group px-5 py-6 transition-colors hover:bg-paper sm:px-12">
            <span className="font-mono text-[11px] uppercase tracking-[0.08em] text-ink-3">← {prev.id}</span>
            <span className="mt-1 block text-lg font-medium group-hover:text-signal">{prev.title}</span>
          </Link>
          <Link href={`/work/${next.slug}`} className="group border-t border-rule px-5 py-6 text-right transition-colors hover:bg-paper sm:border-l sm:border-t-0 sm:px-12">
            <span className="font-mono text-[11px] uppercase tracking-[0.08em] text-ink-3">{next.id} →</span>
            <span className="mt-1 block text-lg font-medium group-hover:text-signal">{next.title}</span>
          </Link>
        </nav>

        <EndOfReport />
      </article>
    </div>
  );
}
