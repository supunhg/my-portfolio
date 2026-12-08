import type { Metadata } from "next";
import { PROFILE } from "@/lib/work";

export const metadata: Metadata = {
  title: "About",
  description: `About ${PROFILE.name}: education, skills and contact.`,
};

const EDUCATION = [
  {
    title: "HND in Network Security",
    org: "NIBM · Ethical Hacking & Network Security",
    note: "In progress",
  },
  {
    title: "Diploma in Computer System Design",
    org: "National Institute of Business Management (NIBM)",
    note: "GPA 3.83 / 4.0",
  },
];

const SKILLS: { group: string; items: string[] }[] = [
  {
    group: "Systems",
    items: ["Linux (Ubuntu, Debian, Alpine)", "VMware ESXi", "Docker & Compose", "ZeroTier", "systemd, PKI"],
  },
  {
    group: "Security",
    items: ["Authentik (OIDC / LDAP)", "Forward-auth reverse proxies", "Scoped API key design", "Hardening & audit remediation", "Encrypted backups (Restic)"],
  },
  {
    group: "Languages",
    items: ["Go", "Rust", "Python", "TypeScript"],
  },
  {
    group: "Graphics & web",
    items: ["Next.js", "Three.js / WebGL", "Blender Python (bpy)", "Web Audio API", "glTF + meshopt pipelines"],
  },
];

export default function AboutPage() {
  return (
    <div className="mx-auto max-w-[1080px] px-6 py-12 sm:px-10 lg:py-20">
      <h1 className="text-4xl font-semibold tracking-tight sm:text-5xl">About</h1>

      <div className="mt-10 max-w-[64ch] space-y-5 text-lg leading-relaxed">
        <p>
          I&apos;m a systems and security engineer based in {PROFILE.location}. I work as a Technical Assistant at
          the National Institute of Business Management, where I designed and run the campus student lab platform,
          and I&apos;m studying for an HND in Network Security.
        </p>
        <p className="text-muted">
          My work sits where infrastructure, security and interface meet: identity-first platforms, fast
          single-binary security tools in Go and Rust, and web products that use real-time 3D without becoming
          slow. I treat everything I build as a target first.
        </p>
      </div>

      <div className="mt-16 grid gap-12 md:grid-cols-2">
        <section>
          <h2 className="text-xs font-medium uppercase tracking-[0.08em] text-faint">Education</h2>
          <ul className="mt-4 space-y-5">
            {EDUCATION.map((e) => (
              <li key={e.title}>
                <p className="font-medium">{e.title}</p>
                <p className="text-sm text-muted">{e.org}</p>
                <p className="text-sm text-faint">{e.note}</p>
              </li>
            ))}
          </ul>
        </section>

        <section>
          <h2 className="text-xs font-medium uppercase tracking-[0.08em] text-faint">Certifications</h2>
          <p className="mt-4 font-medium">OSCP · CEH · eJPT</p>
          <p className="text-sm text-muted">In preparation</p>
        </section>
      </div>

      <section className="mt-16">
        <h2 className="text-xs font-medium uppercase tracking-[0.08em] text-faint">Skills</h2>
        <div className="mt-4 grid gap-8 border-t border-line pt-6 sm:grid-cols-2 lg:grid-cols-4">
          {SKILLS.map((s) => (
            <div key={s.group}>
              <h3 className="font-medium">{s.group}</h3>
              <ul className="mt-2 space-y-1 text-sm text-muted">
                {s.items.map((i) => (
                  <li key={i}>{i}</li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </section>

      <section className="mt-16 border-t border-line pt-8">
        <h2 className="text-xs font-medium uppercase tracking-[0.08em] text-faint">Contact</h2>
        <p className="mt-4 max-w-[56ch] text-muted">
          Open to infrastructure, security engineering and product work.
        </p>
        <ul className="mt-4 space-y-1">
          <li>
            <a href={`mailto:${PROFILE.email}`} className="underline decoration-line underline-offset-4 hover:text-accent hover:decoration-accent">
              {PROFILE.email}
            </a>
          </li>
          <li>
            <a href={PROFILE.github} target="_blank" rel="noreferrer" className="underline decoration-line underline-offset-4 hover:text-accent hover:decoration-accent">
              github.com/supunhg ↗
            </a>
          </li>
          <li>
            <a href={PROFILE.linkedin} target="_blank" rel="noreferrer" className="underline decoration-line underline-offset-4 hover:text-accent hover:decoration-accent">
              linkedin.com/in/supunhewagamage ↗
            </a>
          </li>
        </ul>
      </section>
    </div>
  );
}
