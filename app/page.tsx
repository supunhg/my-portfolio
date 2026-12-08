import Image from "next/image";
import Link from "next/link";
import { AsciiLock } from "@/components/report/AsciiLock";
import { CopyEmail } from "@/components/report/CopyEmail";
import { ClassTag, Findings } from "@/components/report/Findings";
import { Redact } from "@/components/report/Redact";
import { Toc } from "@/components/report/Toc";
import { EndOfReport } from "@/components/report/TopBar";
import { CERTIFICATIONS, CTF_PLATFORMS, EDUCATION, EXPERIENCE, METRICS, PROFILE, SKILLS, WORKS } from "@/lib/work";

function SectionHead({ id, no, title, note }: { id: string; no: string; title: string; note?: string }) {
  return (
    <header className="flex flex-wrap items-end justify-between gap-x-8 gap-y-2 border-b-2 border-ink pb-4">
      <h2 id={`${id}-title`} className="flex items-baseline gap-4 text-3xl font-semibold tracking-tight sm:text-[42px] sm:leading-none">
        <span className="font-mono text-base font-normal text-signal sm:text-lg">§{no}</span>
        {title}
      </h2>
      {note && <p className="max-w-md text-[15px] text-ink-2">{note}</p>}
    </header>
  );
}

const ISSUED = new Date().toLocaleDateString("en-GB", { day: "2-digit", month: "short", year: "numeric" });

export default function Report() {
  const lead = WORKS.find((w) => w.featured)!;

  return (
    <div className="mx-auto max-w-[1360px] px-3 pb-16 pt-8 sm:px-8 lg:grid lg:grid-cols-[170px_minmax(0,1fr)] lg:gap-10 lg:pt-12">
      <Toc />

      <article className="grain border border-rule bg-sheet shadow-[0_1px_0_var(--rule),0_30px_60px_-40px_rgba(0,0,0,0.25)]">
        {/* ── Cover ─────────────────────────────────────────────── */}
        <section id="summary" aria-labelledby="summary-title" className="px-5 pb-12 pt-6 sm:px-12 sm:pt-8">
          <dl className="grid grid-cols-2 border-y border-rule font-mono text-[11px] uppercase tracking-[0.08em] sm:grid-cols-4">
            {[
              ["Document", "Practitioner profile"],
              ["Reference", "SH-2026-001"],
              ["Issued", ISSUED],
              ["Subject location", PROFILE.location],
            ].map(([k, v], i) => (
              <div key={k} className={`py-2.5 ${i % 2 ? "pl-4" : ""} ${i > 0 ? "sm:border-l sm:border-rule sm:pl-4" : ""} ${i < 2 ? "border-b border-rule sm:border-b-0" : ""}`}>
                <dt className="text-ink-3">{k}</dt>
                <dd className="mt-0.5 text-ink">{v}</dd>
              </div>
            ))}
          </dl>

          <div className="mt-10 grid items-center gap-10 lg:grid-cols-[minmax(0,1.25fr)_minmax(0,1fr)]">
            <div>
              <p className="kicker">Subject</p>
              <h1 id="summary-title" className="mt-3 text-[clamp(2.75rem,6.3vw,6rem)] font-semibold leading-[0.9] tracking-[-0.035em]">
                Supun
                <br />
                Hewagamage
              </h1>
              <p className="mt-5 font-serif text-xl italic text-ink-2 sm:text-2xl">Offensive security &amp; cybersecurity engineer.</p>

              <p className="mt-8 max-w-[34rem] text-lg leading-relaxed">
                Third-year Ethical Hacking &amp; Network Security undergraduate working mainly in <Redact>offensive security</Redact>. I learn by
                breaking things in CTFs, build <Redact delay={350}>my own security tooling</Redact>, and run{" "}
                <Redact delay={700}>hardened Linux infrastructure</Redact> for a campus full of students.
              </p>

              <div className="mt-8 flex flex-wrap items-center gap-3">
                <a href="#findings" className="bg-ink px-5 py-3 font-mono text-xs uppercase tracking-[0.08em] text-sheet transition-colors hover:bg-signal">
                  Read the findings ↓
                </a>
                <a href={PROFILE.github} target="_blank" rel="noreferrer" className="border border-ink px-5 py-3 font-mono text-xs uppercase tracking-[0.08em] transition-colors hover:bg-ink hover:text-sheet">
                  github.com/supunhg ↗
                </a>
              </div>
            </div>

            <div className="mx-auto w-full max-w-[460px] border border-rule bg-sheet p-4">
              <AsciiLock />
            </div>
          </div>

          {/* Key metrics */}
          <dl className="mt-14 grid grid-cols-2 border-t-2 border-ink lg:grid-cols-4">
            {METRICS.map((m, i) => (
              <div key={m.label} className={`border-b border-rule py-5 pr-4 lg:border-b-0 ${i % 2 ? "pl-4" : ""} ${i > 0 ? "lg:border-l lg:pl-5" : ""}`}>
                <dd className="text-4xl font-semibold tracking-tight tabular-nums sm:text-5xl">{m.value}</dd>
                <dt className="mt-2 max-w-[16rem] text-sm leading-snug text-ink-2">{m.label}</dt>
              </div>
            ))}
          </dl>
        </section>

        {/* ── 01 Engagement ─────────────────────────────────────── */}
        <section id="engagement" aria-labelledby="engagement-title" className="border-t border-rule px-5 py-14 sm:px-12">
          <SectionHead id="engagement" no="01" title="Engagement" note="Where the work happens day to day." />
          <div className="mt-8 grid gap-8 lg:grid-cols-[260px_minmax(0,1fr)]">
            <div>
              <p className="font-mono text-xs uppercase tracking-[0.08em] text-signal">{EXPERIENCE.period}</p>
              <h3 className="mt-2 text-xl font-semibold leading-snug tracking-tight">{EXPERIENCE.title}</h3>
              <p className="mt-1 text-ink-2">{EXPERIENCE.org}</p>
            </div>
            <ol className="divide-y divide-rule border-y border-rule">
              {EXPERIENCE.items.map((item, i) => (
                <li key={i} className="grid grid-cols-[44px_minmax(0,1fr)] gap-3 py-3.5">
                  <span className="font-mono text-[13px] text-ink-3">1.{i + 1}</span>
                  <span className="leading-relaxed">{item}</span>
                </li>
              ))}
            </ol>
          </div>
        </section>

        {/* ── 02 Findings ───────────────────────────────────────── */}
        <section id="findings" aria-labelledby="findings-title" className="border-t border-rule px-5 py-14 sm:px-12">
          <SectionHead id="findings" no="02" title="Findings" note="Projects, logged like an assessment. Hover a row for evidence, open it for the full write-up." />

          {/* Lead finding */}
          <Link href={`/work/${lead.slug}`} className="group mt-8 grid overflow-hidden border border-ink lg:grid-cols-[minmax(0,1.1fr)_minmax(0,1fr)]">
            <div className="relative aspect-[3/2] overflow-hidden bg-[#0b0d10] lg:aspect-auto">
              <Image src={lead.image!} alt="" fill sizes="(min-width:1024px) 50vw, 100vw" className="object-contain transition-transform duration-700 group-hover:scale-[1.03]" />
            </div>
            <div className="flex flex-col justify-between gap-8 p-6 sm:p-8">
              <div>
                <div className="flex items-center justify-between gap-4">
                  <span className="font-mono text-xs text-signal">{lead.id} · Lead finding</span>
                  <ClassTag cls={lead.cls} />
                </div>
                <h3 className="mt-4 text-3xl font-semibold leading-tight tracking-tight group-hover:text-signal">{lead.title}</h3>
                <p className="mt-3 leading-relaxed text-ink-2">{lead.lede}</p>
              </div>
              <div>
                <dl className="grid grid-cols-2 gap-px border border-rule bg-rule">
                  {lead.facts!.map((f) => (
                    <div key={f.label} className="bg-sheet p-3">
                      <dd className="text-2xl font-semibold tabular-nums">{f.value}</dd>
                      <dt className="font-mono text-[11px] uppercase tracking-[0.06em] text-ink-3">{f.label}</dt>
                    </div>
                  ))}
                </dl>
                <p className="mt-5 font-mono text-xs uppercase tracking-[0.08em]">Read the case study →</p>
              </div>
            </div>
          </Link>

          <div className="mt-12">
            <Findings />
          </div>
        </section>

        {/* ── 03 Arsenal ────────────────────────────────────────── */}
        <section id="arsenal" aria-labelledby="arsenal-title" className="border-t border-rule px-5 py-14 sm:px-12">
          <SectionHead id="arsenal" no="03" title="Arsenal" note="Tools, techniques and the ground I practise on." />
          <dl className="mt-8 divide-y divide-rule border-b border-rule">
            {SKILLS.map((s) => (
              <div key={s.group} className="grid gap-2 py-4 md:grid-cols-[240px_minmax(0,1fr)] md:gap-8">
                <dt className="font-mono text-xs uppercase tracking-[0.08em] text-ink-2 md:pt-1">{s.group}</dt>
                <dd className="leading-relaxed">{s.items}</dd>
              </div>
            ))}
          </dl>
          <div className="mt-8 flex flex-wrap items-center gap-3">
            <span className="kicker mr-2">Proving grounds</span>
            {CTF_PLATFORMS.map((p) => (
              <span key={p} className="border border-ink px-3 py-1.5 text-sm">
                {p}
              </span>
            ))}
          </div>
        </section>

        {/* ── 04 Credentials ────────────────────────────────────── */}
        <section id="credentials" aria-labelledby="credentials-title" className="border-t border-rule px-5 py-14 sm:px-12">
          <SectionHead id="credentials" no="04" title="Credentials" />
          <div className="mt-8 grid gap-12 lg:grid-cols-2">
            <div>
              <h3 className="kicker">Education</h3>
              <ol className="mt-4 border-l-2 border-ink">
                {EDUCATION.map((e) => (
                  <li key={e.title} className="relative pb-6 pl-6 last:pb-0">
                    <span className="absolute -left-[7px] top-2 h-3 w-3 border-2 border-ink bg-sheet" />
                    <p className="font-mono text-xs text-ink-3">
                      {e.period} · {e.org}
                    </p>
                    <p className="mt-1 text-lg font-medium leading-snug">{e.title}</p>
                    <p className={`text-sm ${e.status.startsWith("GPA") ? "font-medium text-signal" : "text-ink-2"}`}>{e.status}</p>
                  </li>
                ))}
              </ol>
            </div>
            <div>
              <h3 className="kicker">Certifications</h3>
              <ul className="mt-4 divide-y divide-rule border-y border-rule">
                {CERTIFICATIONS.map((c) => (
                  <li key={c.name} className="flex items-center justify-between gap-4 py-3">
                    <div>
                      <p className="font-medium">{c.name}</p>
                      <p className="text-sm text-ink-2">{c.detail}</p>
                    </div>
                    <span
                      className={`shrink-0 px-2 py-1 font-mono text-[10px] uppercase tracking-[0.08em] ${
                        c.status === "Held" ? "bg-ink text-sheet" : c.status === "In progress" ? "border border-ink" : "border border-dashed border-ink-3 text-ink-2"
                      }`}
                    >
                      {c.status}
                    </span>
                  </li>
                ))}
              </ul>
              <a href="/docs/NIBM-Lab-Case-Study_Supun-Hewagamage.pdf" target="_blank" rel="noreferrer" className="mt-6 flex items-center justify-between border border-ink p-4 transition-colors hover:bg-ink hover:text-sheet">
                <span>
                  <span className="block font-mono text-[11px] uppercase tracking-[0.08em] opacity-60">Technical writing</span>
                  <span className="font-medium">Campus lab case study &amp; whitepaper (PDF)</span>
                </span>
                <span aria-hidden>↗</span>
              </a>
            </div>
          </div>
        </section>

        {/* ── 05 Contact ────────────────────────────────────────── */}
        <section id="contact" aria-labelledby="contact-title" className="border-t border-rule px-5 py-14 sm:px-12">
          <SectionHead id="contact" no="05" title="Rules of engagement" />
          <div className="mt-8 grid gap-10 lg:grid-cols-[minmax(0,1.4fr)_minmax(0,1fr)]">
            <div>
              <p className="max-w-xl text-lg leading-relaxed">
                Open to offensive security, DFIR and security engineering roles, internships and collaborations. The fastest way in is email.
              </p>
              <div className="mt-6">
                <CopyEmail email={PROFILE.email} />
              </div>
              <div className="mt-6 flex flex-wrap gap-x-6 gap-y-2 font-mono text-sm">
                <a href={PROFILE.github} target="_blank" rel="noreferrer" className="underline decoration-rule underline-offset-4 hover:text-signal">
                  github.com/supunhg ↗
                </a>
                <a href={PROFILE.linkedin} target="_blank" rel="noreferrer" className="underline decoration-rule underline-offset-4 hover:text-signal">
                  linkedin.com/in/supunhewagamage ↗
                </a>
              </div>
            </div>
            <dl className="grid self-start gap-px border border-rule bg-rule text-[15px]">
              <div className="bg-sheet p-4">
                <dt className="font-mono text-[11px] uppercase tracking-[0.08em] text-ink-3">In scope</dt>
                <dd className="mt-1">Penetration testing · security tooling · DFIR · infrastructure hardening · full-stack and 3D web</dd>
              </div>
              <div className="bg-sheet p-4">
                <dt className="font-mono text-[11px] uppercase tracking-[0.08em] text-signal">Out of scope</dt>
                <dd className="mt-1">Anything without written authorisation.</dd>
              </div>
            </dl>
          </div>
        </section>

        <EndOfReport />
      </article>
    </div>
  );
}
