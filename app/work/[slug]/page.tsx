import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { getWork, WORKS } from "@/lib/work";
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
    title: work.title,
    description: work.summary,
    openGraph: work.image ? { images: [{ url: work.image, width: 1200, height: 800 }] } : undefined,
  };
}

/** Renders `inline code` spans inside otherwise plain copy. */
function Prose({ text }: { text: string }) {
  return (
    <>
      {text.split(/(`[^`]+`)/g).map((part, i) =>
        part.startsWith("`") ? <code key={i}>{part.slice(1, -1)}</code> : part,
      )}
    </>
  );
}

export default async function WorkPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const work = getWork(slug);
  if (!work) notFound();

  const idx = WORKS.indexOf(work);
  const next = WORKS[(idx + 1) % WORKS.length];

  return (
    <article>
      {/* Hero media, full bleed like the grid: screenshots and the live 3D scene only */}
      {(work.media === "diorama" || (work.image && work.media !== "slides")) && (
        <div className="relative aspect-[16/9] max-h-[72vh] w-full overflow-hidden border-b border-line bg-tile">
          {work.media === "diorama" ? (
            <DioramaViewer poster={work.image} />
          ) : (
            <Image src={work.image!} alt={`${work.title} screenshot`} fill loading="eager" fetchPriority="high" sizes="100vw" className="object-cover object-top" />
          )}
        </div>
      )}

      <div className="mx-auto max-w-[1080px] px-6 py-12 sm:px-10 lg:py-16">
        <p className="text-sm text-faint">
          {work.category} · {work.year}
        </p>
        <h1 className="mt-2 text-4xl font-semibold tracking-tight sm:text-5xl">{work.title}</h1>

        <div className="mt-10 grid gap-12 lg:grid-cols-[minmax(0,1fr)_260px]">
          <div className="prose-work max-w-[64ch]">
            <p className="text-lg leading-relaxed sm:text-xl">{work.lede}</p>

            {work.sections.map((s) => (
              <section key={s.heading} className="mt-10">
                <h2 className="text-base font-semibold">{s.heading}</h2>
                {s.body.map((p, i) => (
                  <p key={i} className="mt-3 leading-relaxed text-muted">
                    <Prose text={p} />
                  </p>
                ))}
              </section>
            ))}

            {work.command && (
              <section className="mt-10">
                <h2 className="text-base font-semibold">Example</h2>
                <pre className="mt-3 overflow-x-auto bg-[var(--term)] px-5 py-4 font-mono text-sm text-[#e8e8e8]">
                  <span className="select-none text-[#ff5a1f]">$ </span>
                  {work.command}
                </pre>
              </section>
            )}

            {work.media === "slides" && (
              <section className="mt-10">
                <h2 className="text-base font-semibold">Presentation</h2>
                <SlideDeck />
              </section>
            )}
          </div>

          <aside className="space-y-8 text-sm lg:border-l lg:border-line lg:pl-8">
            {work.links.length > 0 && (
              <div>
                <h2 className="text-xs font-medium uppercase tracking-[0.08em] text-faint">Links</h2>
                <ul className="mt-2 space-y-1">
                  {work.links.map((l) => (
                    <li key={l.href}>
                      <a href={l.href} target="_blank" rel="noreferrer" className="text-fg underline decoration-line underline-offset-4 hover:text-accent hover:decoration-accent">
                        {l.label} ↗
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            )}

            {work.facts && (
              <dl className="space-y-3">
                {work.facts.map((f) => (
                  <div key={f.label}>
                    <dt className="text-xs font-medium uppercase tracking-[0.08em] text-faint">{f.label}</dt>
                    <dd className="mt-0.5 text-fg">{f.value}</dd>
                  </div>
                ))}
              </dl>
            )}

            {work.role && (
              <div>
                <h2 className="text-xs font-medium uppercase tracking-[0.08em] text-faint">Role</h2>
                <p className="mt-0.5">{work.role}</p>
              </div>
            )}

            <div>
              <h2 className="text-xs font-medium uppercase tracking-[0.08em] text-faint">Stack</h2>
              <p className="mt-0.5 leading-relaxed text-muted">{work.stack.join(" · ")}</p>
            </div>
          </aside>
        </div>

        <nav className="mt-20 flex items-center justify-between border-t border-line pt-6 text-sm">
          <Link href="/" className="text-muted hover:text-fg">
            ← All work
          </Link>
          <Link href={`/work/${next.slug}`} className="text-right hover:text-accent">
            <span className="block text-xs text-faint">Next</span>
            {next.title} →
          </Link>
        </nav>
      </div>
    </article>
  );
}
