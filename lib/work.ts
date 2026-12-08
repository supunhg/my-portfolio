/**
 * Portfolio content, sourced from the CV (Dec 2026) and the public project READMEs.
 * The site is framed as an assessment report: projects are "findings", categories are "classes".
 */

export type WorkClass = "Offensive" | "Forensics" | "Infrastructure" | "Web";

export const CLASSES: { id: WorkClass; color: string; note: string }[] = [
  { id: "Offensive", color: "var(--sev-critical)", note: "Security tooling for authorised testing" },
  { id: "Forensics", color: "var(--sev-high)", note: "DFIR & malware triage" },
  { id: "Infrastructure", color: "var(--sev-medium)", note: "Hardened systems & identity" },
  { id: "Web", color: "var(--sev-info)", note: "Full-stack & real-time 3D" },
];

export const classColor = (c: WorkClass) => CLASSES.find((x) => x.id === c)!.color;

export interface Link {
  label: string;
  href: string;
}

export interface Section {
  heading: string;
  body: string[];
}

export interface Work {
  id: string;
  slug: string;
  title: string;
  subtitle?: string;
  cls: WorkClass;
  lang: string;
  year: string;
  summary: string;
  lede: string;
  role?: string;
  stack: string[];
  facts?: { label: string; value: string }[];
  sections: Section[];
  links: Link[];
  image?: string;
  /** Benign representative command for terminal previews (analysis / reference tools only). */
  command?: string;
  media?: "slides" | "diorama";
  featured?: boolean;
}

export const WORKS: Work[] = [
  {
    id: "SH-01",
    slug: "nibm-lab",
    title: "NIBM Campus Lab Platform",
    cls: "Infrastructure",
    lang: "ESXi · Docker · Authentik",
    year: "2026",
    featured: true,
    summary: "34 containerised services behind one identity layer, zero exposed backend ports, 22 of 22 audit findings closed.",
    lede:
      "NIBM had no student lab server. During my industrial training I built one from an empty VM on the campus ESXi host, audited it, and grew it into a self-service platform: 34 Dockerised services, one identity per person, and zero exposed backend ports.",
    role: "Self-initiated · Architect, auditor and operator",
    stack: ["VMware ESXi", "Ubuntu 24.04", "Docker Compose", "Authentik (OIDC / LDAP)", "Nginx Proxy Manager", "OpenResty Lua", "Qdrant", "Forgejo", "Uptime Kuma", "Restic"],
    facts: [
      { label: "Services", value: "34" },
      { label: "Audit findings closed", value: "22 / 22" },
      { label: "Exposed backend ports", value: "0" },
      { label: "Offboarding", value: "< 2 min" },
    ],
    sections: [
      {
        heading: "One identity per person",
        body: [
          "Students register with their campus index number. Accounts stay inactive until an admin approves them; group membership then grants access across Git, forums and file storage.",
          "Disabling one account ends that person's sessions everywhere in under two minutes. Apps with their own logins only accept sign-ups that match the signed-in lab identity, enforced by a Lua guard in the proxy.",
        ],
      },
      {
        heading: "Scoped, expiring keys for Qdrant",
        body: [
          "Students needed a vector database for AI coursework, but the master key would expose every collection. A self-service form and a Lua proxy gateway mint scoped, expiring keys (read-only, per collection or per project), so no student ever handles the master key.",
        ],
      },
      {
        heading: "Audit and remediation",
        body: [
          "A security audit of the production lab raised 22 findings; all 22 are closed. Fixes included Docker's iptables bypass of UFW, key-only SSH, forward-auth in front of every admin surface, pinned image digests and removing every exposed backend port.",
        ],
      },
      {
        heading: "Operations",
        body: [
          "Uptime Kuma probes, Beszel host metrics and ntfy alerts cover the fleet, and nightly encrypted Restic snapshots go off-site. The design, identity model and security fixes are written up in a case study and whitepaper.",
        ],
      },
    ],
    links: [
      { label: "Repository", href: "https://github.com/supunhg/nibm-lab-infrastructure" },
      { label: "Case study (PDF)", href: "/docs/NIBM-Lab-Case-Study_Supun-Hewagamage.pdf" },
    ],
    image: "/images/work/nibm-lab.webp",
    media: "slides",
  },
  {
    id: "SH-02",
    slug: "filo",
    title: "Filo",
    subtitle: "Forensic Intelligence & Learning Operator",
    cls: "Forensics",
    lang: "Go",
    year: "2026",
    summary: "One Go binary in place of binwalk, file, strings and ExifTool, built for CTF forensics and malware triage.",
    lede:
      "A forensic binary engine for CTF file forensics and malware triage. Filo identifies, carves, repairs and explains files from one cross-platform binary, with evidence output you can actually read.",
    stack: ["Go", "Single static binary", "Cross-platform"],
    facts: [
      { label: "Replaces", value: "binwalk · file · strings · ExifTool" },
      { label: "vs binwalk", value: "14–217× faster" },
    ],
    sections: [
      {
        heading: "Capabilities",
        body: ["Entropy analysis, recursive extraction, signature matching, polyglot detection and file repair, plus hex views, strings, hashes and EXIF / XMP / IPTC metadata."],
      },
      {
        heading: "Performance",
        body: ["On the measured corpus in the repository, Filo runs 14× to 217× faster than binwalk. The benchmark script ships with the code so the numbers can be reproduced."],
      },
    ],
    links: [{ label: "Repository", href: "https://github.com/supunhg/filo-go" }],
    command: "filo analyze mystery.bin",
  },
  {
    id: "SH-03",
    slug: "nemue",
    title: "Nemue",
    cls: "Offensive",
    lang: "Rust",
    year: "2026",
    summary: "Network reconnaissance in one memory-safe Rust binary, built for speed in authorised assessments.",
    lede:
      "Recon usually chains several tools plus glue scripts. Nemue brings port scanning, service and OS fingerprinting and TLS auditing into one Rust binary for authorised assessments, and exposes structured results to AI assistants over the Model Context Protocol.",
    stack: ["Rust", "Tokio", "Lua scripting", "MCP"],
    facts: [
      { label: "Top-1000 + services", value: "2.25× faster than Nmap" },
      { label: "Service signatures", value: "3,055+" },
      { label: "MCP tools", value: "9" },
    ],
    sections: [
      {
        heading: "Design",
        body: ["Async Rust throughout, structured output (JSON, SARIF, HTML, PDF) instead of screen-scraped text, and compliance mappings so findings slot straight into a report."],
      },
    ],
    links: [{ label: "Repository", href: "https://github.com/supunhg/nemue" }],
    command: "nemue scan -p top1000 -V scanme.nmap.org",
  },
  {
    id: "SH-04",
    slug: "shellhooks",
    title: "ShellHooks-CLI",
    cls: "Offensive",
    lang: "Python",
    year: "2026",
    summary: "Offline payload generator for authorised penetration testing, covering 19 languages.",
    lede:
      "A command-line generator for authorised penetration tests and CTFs. It works fully offline, covers 19 languages and 66+ variants, and includes presets and an interactive mode for lab work.",
    stack: ["Python", "Interactive CLI"],
    facts: [
      { label: "Languages", value: "19" },
      { label: "Variants", value: "66+" },
    ],
    sections: [
      {
        heading: "Why",
        body: ["Lab and exam environments are often offline. A local, scriptable tool replaces copying snippets from web pages during an engagement."],
      },
    ],
    links: [{ label: "Repository", href: "https://github.com/supunhg/ShellHooks-CLI" }],
  },
  {
    id: "SH-05",
    slug: "coco",
    title: "CoCo",
    cls: "Offensive",
    lang: "Python",
    year: "2026",
    summary: "Compact covert-channel framework for authorised red-team exercises.",
    lede:
      "A small research framework for authorised red-team exercises, built to study how data moves over non-obvious protocols and what defenders should look for. It handles encrypted payloads and sessions on both ends.",
    stack: ["Python", "Networking"],
    sections: [
      {
        heading: "Why",
        body: ["Building the channel is the fastest way to learn how to detect it. The project doubles as a test harness for network monitoring rules."],
      },
    ],
    links: [{ label: "Repository", href: "https://github.com/supunhg/CoCo" }],
  },
  {
    id: "SH-06",
    slug: "gtfobins-cli",
    title: "GTFOBins-CLI",
    cls: "Offensive",
    lang: "Python",
    year: "2025",
    summary: "Fast offline privilege-escalation reference: 366 binaries and 1,400+ techniques.",
    lede:
      "An offline search tool over the public GTFOBins catalogue for authorised privilege-escalation research and system hardening reviews.",
    stack: ["Python", "SQLite", ".deb packaging"],
    facts: [
      { label: "Binaries", value: "366" },
      { label: "Techniques", value: "1,400+" },
    ],
    sections: [
      {
        heading: "Workflow",
        body: ["Search the catalogue by binary or technique, review a host's binaries during a hardening check, and export findings for a report."],
      },
    ],
    links: [{ label: "Repository", href: "https://github.com/supunhg/GTFOBins-CLI" }],
    command: "gtfo search vim --output json",
  },
  {
    id: "SH-07",
    slug: "seat",
    title: "SEAT",
    cls: "Web",
    lang: "Next.js · Postgres",
    year: "2026",
    summary: "Lecture attendance system for NIBM staff with role-based access, shipped during industrial training.",
    lede:
      "A staff-facing internal tool for recording per-session student attendance at NIBM Colombo. Designed and shipped during my placement, alongside a coursework submission platform.",
    role: "Internal · Design and build",
    stack: ["Next.js", "Postgres", "Role-based access control"],
    sections: [
      {
        heading: "Notes",
        body: ["Attendance is recorded per session, with access scoped by role. The source is private because the system is in use at the institute."],
      },
    ],
    links: [],
  },
  {
    id: "SH-08",
    slug: "wren",
    title: "Wren",
    cls: "Web",
    lang: "Three.js · Web Audio",
    year: "2026",
    summary: "A product page you can play: real-time 3D synth with Web Audio voices and physics patch cables.",
    lede:
      "A product page for a fictional eight-voice synth where the hero is the instrument itself. Every key plays through a Web Audio engine, patch cables hang with real physics, and scrolling opens an exploded view.",
    role: "Supercub template · Design, 3D and build",
    stack: ["Next.js", "Three.js", "cannon-es", "Web Audio", "Blender (Python)"],
    facts: [{ label: "Model", value: "138 KB GLB" }],
    sections: [{ heading: "Approach", body: ["Generated from Python in Blender with AO baked into vertex colours, then meshopt-compressed to 138 KB."] }],
    links: [{ label: "Live site", href: "https://supercub-wren.vercel.app/" }],
    image: "/images/work/wren.webp",
  },
  {
    id: "SH-09",
    slug: "mise",
    title: "Mise",
    cls: "Web",
    lang: "Next.js · glTF",
    year: "2026",
    summary: "Order-from-your-table restaurant ordering with an editorial menu.",
    lede: "A restaurant template for table-side ordering: diners scan, browse an editorial menu, order and pay from their phone.",
    role: "Supercub template · Design and build",
    stack: ["Next.js", "Tailwind CSS", "Procedural glTF"],
    facts: [{ label: "Model", value: "129 KB GLB" }],
    sections: [{ heading: "Approach", body: ["The menu reads like a magazine while the order flow stays two taps deep."] }],
    links: [{ label: "Live site", href: "https://supercub-mise.vercel.app/" }],
    image: "/images/work/mise.webp",
  },
  {
    id: "SH-10",
    slug: "tidehouse",
    title: "Tidehouse",
    cls: "Web",
    lang: "Next.js · Shaders",
    year: "2026",
    summary: "Boutique coastal stays with direct booking and a sky that follows local time.",
    lede: "A direct-booking site for a small coastal property. The hero sky follows local time at the property, and booking takes four steps, ending with a calendar file.",
    role: "Supercub template · Design and build",
    stack: ["Next.js", "Custom sun shaders", "iCal export"],
    facts: [{ label: "Model", value: "45 KB GLB" }],
    sections: [{ heading: "Approach", body: ["Live conditions sit above the fold; dates, guests and residence are one bar, not a multi-page form."] }],
    links: [{ label: "Live site", href: "https://supercub-tidehouse.vercel.app/" }],
    image: "/images/work/tidehouse.webp",
  },
  {
    id: "SH-11",
    slug: "tempo",
    title: "Tempo",
    cls: "Web",
    lang: "Next.js · Three.js",
    year: "2026",
    summary: "Movement-studio booking where you pick your exact spot on a 3D room map.",
    lede: "A class-booking site for a movement studio. Members pick a class, then their exact spot in a 3D model of the room, with waitlists when it fills.",
    role: "Supercub template · Design and build",
    stack: ["Next.js", "Motion", "Three.js"],
    facts: [{ label: "Model", value: "69 KB GLB" }],
    sections: [{ heading: "Approach", body: ["Spot-picking replaces the front-desk conversation; a live countdown keeps the page useful on return visits."] }],
    links: [{ label: "Live site", href: "https://supercub-tempo.vercel.app/" }],
    image: "/images/work/tempo.webp",
  },
  {
    id: "SH-12",
    slug: "diorama",
    title: "Security Lab Diorama",
    cls: "Web",
    lang: "Three.js · Blender",
    year: "2026",
    summary: "An interactive WebGL diorama of a security workspace, modelled entirely in code.",
    lede: "An isometric scene, a server rack, workstation, arcade cabinet and dish, built from Blender Python scripts and rendered live with Three.js. Drag to orbit; hover a prop to identify it.",
    stack: ["Three.js", "Blender 5.2 (bpy)", "meshopt", "glTF"],
    facts: [
      { label: "Download", value: "329 KB" },
      { label: "Geometry", value: "78 meshes · 36K tris" },
    ],
    sections: [{ heading: "Pipeline", body: ["Every mesh comes from a script, AO is baked into vertex attributes, and gltf-transform with meshopt brings the scene to 329 KB."] }],
    links: [],
    image: "/images/work/diorama.webp",
    media: "diorama",
  },
];

export const getWork = (slug: string) => WORKS.find((w) => w.slug === slug);

export const PROFILE = {
  name: "Supun Hewagamage",
  role: "Offensive Security & Cybersecurity Engineer",
  location: "Wattala, Sri Lanka",
  email: "sanchithahewagamage@gmail.com",
  github: "https://github.com/supunhg",
  linkedin: "https://www.linkedin.com/in/supunhewagamage",
  site: "https://supun-portfolio-psi.vercel.app",
};

export const METRICS = [
  { value: "22/22", label: "audit findings closed on the production campus lab" },
  { value: "34", label: "services behind a single identity layer" },
  { value: "1,400+", label: "privilege-escalation techniques indexed offline" },
  { value: "50+", label: "repositories on GitHub" },
];

export const EXPERIENCE = {
  title: "Technical Assistant, Industrial Training",
  org: "National Institute of Business Management (NIBM), Colombo",
  period: "Jun 2026 – Dec 2026",
  items: [
    "Architected, audited and deployed the campus student lab platform on VMware ESXi: 34 Dockerised services behind a single Authentik identity layer, with no exposed backend ports.",
    "Closed all 22 findings from a security audit of the lab, and built a Lua proxy gateway that mints scoped, expiring API keys for the Qdrant vector database.",
    "Run Cisco networking practicals (CCNA ITN and SRWE) for several student batches, two days a week, alongside coursework and exam invigilation.",
    "Run lab operations across campus: Code::Blocks and GCC across 5 labs, MeshCentral across 7, a shared NAS for coursework uploads, machine resets, installs and student accounts.",
    "Designed and shipped two internal web platforms: SEAT, a lecture attendance system (Next.js, Postgres, role-based access), and a coursework submission platform.",
    "Prepared the Final Viva presentation covering the infrastructure and platform work.",
  ],
};

export const SKILLS: { group: string; items: string }[] = [
  { group: "Offensive security", items: "Penetration testing, red-team fundamentals, OWASP Top 10, exploitation, privilege escalation, authentication and access-control flaws, input-validation and file-handling vulnerabilities" },
  { group: "Security tooling", items: "Nmap, Burp Suite, Metasploit (lab), Wireshark, tcpdump, custom CLI tooling" },
  { group: "DFIR & malware analysis", items: "Digital forensics, incident response, binary and static analysis, artifact triage, file and log inspection, SOC Tier 1 fundamentals" },
  { group: "Networking & systems", items: "TCP/IP, subnetting, routing, firewalls, pfSense, proxies, Linux and Windows internals, CCNA (ITN / SRWE / ENSA)" },
  { group: "Infrastructure", items: "VMware ESXi, Docker and Compose, systemd, Authentik (OIDC / LDAP), reverse proxies and forward-auth, PKI / mutual TLS, ZeroTier, Restic" },
  { group: "Programming", items: "Python, Go, Rust, Bash, Java, TypeScript / JavaScript (Next.js)" },
];

export const CTF_PLATFORMS = ["Hack The Box", "TryHackMe", "PicoCTF", "CyberDefenders"];

export const EDUCATION = [
  { title: "BSc (Hons) Ethical Hacking & Network Security", org: "NIBM", period: "2024 – 2028", status: "In progress" },
  { title: "HND in Network Engineering", org: "NIBM", period: "2025 – 2026", status: "In progress" },
  { title: "Diploma in Network Engineering", org: "NIBM", period: "2024 – 2025", status: "GPA 3.83" },
];

export const CERTIFICATIONS: { name: string; detail: string; status: "Held" | "In progress" | "Preparing" }[] = [
  { name: "Cisco CCNA", detail: "ITN · SRWE · ENSA", status: "Held" },
  { name: "Red Hat RHCSA", detail: "RH124 · RH134", status: "Held" },
  { name: "Associate Data Engineer", detail: "DataCamp", status: "Held" },
  { name: "CyberOps Associate", detail: "Cisco", status: "In progress" },
  { name: "OSCP · eJPT · CEH", detail: "Offensive certifications", status: "Preparing" },
];
