export type Category = "Infrastructure" | "Security tools" | "Web & 3D";

export const CATEGORIES: Category[] = ["Infrastructure", "Security tools", "Web & 3D"];

export interface Link {
  label: string;
  href: string;
}

export interface Section {
  heading: string;
  body: string[];
}

export interface Work {
  slug: string;
  title: string;
  category: Category;
  year: string;
  /** One line, shown on tiles and in metadata. */
  summary: string;
  /** Opening paragraph on the case page. */
  lede: string;
  role?: string;
  stack: string[];
  facts?: { label: string; value: string }[];
  sections: Section[];
  links: Link[];
  /** 3:2 thumbnail in /public/images/work. Tiles without one render as a terminal card. */
  image?: string;
  /** Representative command, shown on terminal cards and the case page. */
  command?: string;
  /** Optional rich media block rendered on the case page. */
  media?: "slides" | "diorama";
}

export const WORKS: Work[] = [
  {
    slug: "nibm-lab",
    title: "NIBM Campus Lab Platform",
    category: "Infrastructure",
    year: "2026",
    summary: "A self-hosted student lab on ESXi: 34 services behind one identity.",
    lede:
      "NIBM had no student lab server. On my own initiative as a Technical Assistant, I built one from an empty VM on the campus ESXi host and grew it into a secure, self-service platform: 34 containerised services, one identity per person, and no manual account juggling.",
    role: "Self-initiated · Architect, builder and operator",
    stack: [
      "VMware ESXi",
      "Ubuntu 24.04",
      "Docker Compose",
      "Authentik (OIDC / LDAP)",
      "Nginx Proxy Manager",
      "OpenResty Lua",
      "Qdrant",
      "Forgejo",
      "Uptime Kuma",
      "Restic",
    ],
    facts: [
      { label: "Services", value: "34" },
      { label: "Audit findings fixed", value: "22 / 22" },
      { label: "Offboarding", value: "< 2 min" },
    ],
    sections: [
      {
        heading: "One identity per person",
        body: [
          "Students register with their campus index number. Accounts stay inactive until an admin approves them, and group membership then grants access across Git, forums and file storage.",
          "Disabling one account ends that person's sessions across every service in under two minutes. Apps that keep their own logins only accept sign-ups that match the signed-in lab identity, enforced by a Lua guard in the proxy.",
        ],
      },
      {
        heading: "Scoped keys for vector storage",
        body: [
          "Students needed a vector database for AI coursework, but handing out the Qdrant master key would expose every collection. A self-service form and a Lua gateway now mint scoped, expiring keys (read-only, per collection or per project), so no student ever sees the master key.",
        ],
      },
      {
        heading: "Hardening",
        body: [
          "An internal audit raised 22 findings; all 22 are fixed. That work included closing Docker's iptables bypass of UFW, key-only SSH, forward-auth in front of every admin surface, pinned image digests and zero exposed backend ports.",
        ],
      },
      {
        heading: "Operations",
        body: [
          "Uptime Kuma probes, Beszel host metrics and ntfy push alerts cover the fleet. Nightly encrypted Restic snapshots go off-site, and the whole platform is defined as code in the repository.",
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
    slug: "filo",
    title: "filo-go",
    category: "Security tools",
    year: "2026",
    summary: "One Go binary in place of binwalk, file, ExifTool and strings.",
    lede:
      "A forensic analysis toolkit for malware analysts and incident responders. filo-go identifies, carves and inspects files from a single cross-platform binary with no Python or C runtime to install.",
    stack: ["Go", "Cross-platform", "Single static binary"],
    facts: [
      { label: "Language", value: "Go" },
      { label: "vs binwalk", value: "14–217× faster" },
      { label: "Licence", value: "Open source" },
    ],
    sections: [
      {
        heading: "What it does",
        body: [
          "Signature scanning, recursive extraction of embedded files and firmware images, entropy analysis to spot encrypted or compressed regions, hex views, string extraction, hashing and EXIF / XMP / IPTC metadata, all through one command-line interface.",
        ],
      },
      {
        heading: "Performance",
        body: [
          "On the measured corpus in the repository, filo-go runs 14× to 217× faster than binwalk. The benchmark script is included so the numbers can be reproduced.",
        ],
      },
    ],
    links: [{ label: "Repository", href: "https://github.com/supunhg/filo-go" }],
    command: "filo extract firmware.bin",
  },
  {
    slug: "nemue",
    title: "Nemue",
    category: "Security tools",
    year: "2026",
    summary: "Port scanning, fingerprinting and TLS auditing in one Rust binary.",
    lede:
      "Network reconnaissance usually chains several tools: a fast port scanner, Nmap for service versions, a web fuzzer, a TLS checker and glue scripts. Nemue does all of it in one memory-safe Rust binary, and serves the results to AI assistants over the Model Context Protocol.",
    stack: ["Rust", "Tokio", "Lua scripting", "MCP"],
    facts: [
      { label: "Top-1000 + services", value: "2.25× faster than Nmap" },
      { label: "Service signatures", value: "3,055+" },
      { label: "MCP tools", value: "9" },
    ],
    sections: [
      {
        heading: "Capabilities",
        body: [
          "Async SYN and UDP scanning, in-binary service and TCP/IP OS fingerprinting, web fuzzing, and an SSL/TLS audit. Results export as JSON, SARIF, HTML or PDF, with mappings to PCI-DSS, NIST, CIS and ISO 27001.",
        ],
      },
      {
        heading: "Built for automation",
        body: [
          "`nemue mcp` starts a Model Context Protocol server, so assistants such as Claude can run scans and read structured results directly, without screen-scraping terminal output.",
        ],
      },
    ],
    links: [{ label: "Repository", href: "https://github.com/supunhg/nemue" }],
    command: "nemue scan -p top1000 -V scanme.nmap.org",
  },
  {
    slug: "gtfobins-cli",
    title: "GTFOBins-CLI",
    category: "Security tools",
    year: "2025",
    summary: "Offline GTFOBins lookup: 366 binaries, 1,400+ techniques.",
    lede:
      "A fast, offline search tool over the GTFOBins catalogue for authorised privilege-escalation research. Look up a binary, filter by technique, audit the local system for exploitable SUID binaries, and export findings, all from the terminal.",
    stack: ["Python", "SQLite", ".deb packaging"],
    facts: [
      { label: "Binaries", value: "366" },
      { label: "Techniques", value: "1,400+" },
      { label: "Network needed", value: "None" },
    ],
    sections: [
      {
        heading: "Workflow",
        body: [
          "Search by binary or technique (`gtfo search find --technique suid`), audit the current host (`gtfo audit --suid-scan`), chain escalation paths, and export to HTML, JSON or Metasploit resource scripts for reporting.",
        ],
      },
    ],
    links: [{ label: "Repository", href: "https://github.com/supunhg/GTFOBins-CLI" }],
    command: "gtfo search find --technique suid",
  },
  {
    slug: "wren",
    title: "Wren",
    category: "Web & 3D",
    year: "2026",
    summary: "A product page you can play: a real-time 3D synthesizer in the browser.",
    lede:
      "A product page for a fictional eight-voice synth where the hero is the instrument itself. Every key plays through a Web Audio synth engine, patch cables hang with real physics, and scrolling opens an exploded view of the internals.",
    role: "Supercub template · Design, 3D and build",
    stack: ["Next.js", "Three.js", "cannon-es", "Web Audio", "Blender (Python)"],
    facts: [
      { label: "Model", value: "138 KB GLB" },
      { label: "Input", value: "Mouse, touch, keys A–K" },
    ],
    sections: [
      {
        heading: "Approach",
        body: [
          "The model is generated from Python in Blender, with ambient occlusion baked into vertex colours, then compressed with meshopt so the whole instrument ships in 138 KB.",
        ],
      },
    ],
    links: [{ label: "Live site", href: "https://supercub-wren.vercel.app/" }],
    image: "/images/work/wren.webp",
  },
  {
    slug: "mise",
    title: "Mise",
    category: "Web & 3D",
    year: "2026",
    summary: "Order-from-your-table restaurant ordering with an editorial menu.",
    lede:
      "A restaurant template for table-side ordering: diners scan, browse an editorial menu, order and pay from their phone. No waving, no waiting for the bill.",
    role: "Supercub template · Design and build",
    stack: ["Next.js", "Tailwind CSS", "Procedural glTF"],
    facts: [{ label: "Model", value: "129 KB GLB" }],
    sections: [
      {
        heading: "Approach",
        body: [
          "The menu reads like a magazine, while the order flow stays two taps deep. Decorative 3D ingredients are modelled procedurally in Blender and kept under 130 KB.",
        ],
      },
    ],
    links: [{ label: "Live site", href: "https://supercub-mise.vercel.app/" }],
    image: "/images/work/mise.webp",
  },
  {
    slug: "tidehouse",
    title: "Tidehouse",
    category: "Web & 3D",
    year: "2026",
    summary: "Boutique coastal stays with direct booking and a time-aware sky.",
    lede:
      "A direct-booking site for a small coastal property. The hero sky follows local time at the property, from dawn to night, and booking takes four steps, ending with a calendar file.",
    role: "Supercub template · Design and build",
    stack: ["Next.js", "Custom sun shaders", "iCal export"],
    facts: [{ label: "Model", value: "45 KB GLB" }],
    sections: [
      {
        heading: "Approach",
        body: [
          "Live conditions (local time, temperature, sea state) sit above the fold to sell the place before the price. Availability, guests and residence are one bar, not a multi-page form.",
        ],
      },
    ],
    links: [{ label: "Live site", href: "https://supercub-tidehouse.vercel.app/" }],
    image: "/images/work/tidehouse.webp",
  },
  {
    slug: "tempo",
    title: "Tempo",
    category: "Web & 3D",
    year: "2026",
    summary: "Movement-studio booking where you pick your exact spot on a 3D room map.",
    lede:
      "A class-booking site for a movement studio. Members choose a class, then pick their exact spot in a 3D model of the room, with waitlists when a class fills.",
    role: "Supercub template · Design and build",
    stack: ["Next.js", "Motion", "Three.js"],
    facts: [{ label: "Model", value: "69 KB GLB" }],
    sections: [
      {
        heading: "Approach",
        body: [
          "Four disciplines share one schedule. Spot-picking replaces the front-desk conversation, and the live countdown to the next class keeps the page useful on return visits.",
        ],
      },
    ],
    links: [{ label: "Live site", href: "https://supercub-tempo.vercel.app/" }],
    image: "/images/work/tempo.webp",
  },
  {
    slug: "diorama",
    title: "Security Lab Diorama",
    category: "Web & 3D",
    year: "2026",
    summary: "An interactive WebGL diorama of a security workspace, modelled in code.",
    lede:
      "A small isometric scene, a server rack, workstation, arcade cabinet and dish, built entirely from Blender Python scripts and rendered live with Three.js. Drag to orbit; hover any prop to identify it.",
    stack: ["Three.js", "Blender 5.2 (bpy)", "meshopt", "glTF"],
    facts: [
      { label: "Download", value: "329 KB" },
      { label: "Geometry", value: "78 meshes · 36K tris" },
    ],
    sections: [
      {
        heading: "Pipeline",
        body: [
          "Every mesh comes from a script (sclib.py), so the scene can be regenerated and tweaked like code. Ambient occlusion is baked into vertex attributes, and gltf-transform with meshopt quantisation brings it down to 329 KB.",
        ],
      },
    ],
    links: [],
    image: "/images/work/diorama.webp",
    media: "diorama",
  },
];

export function getWork(slug: string) {
  return WORKS.find((w) => w.slug === slug);
}

export const PROFILE = {
  name: "Supun Hewagamage",
  role: "Systems & security engineer",
  location: "Colombo, Sri Lanka",
  intro:
    "I build infrastructure, security tooling and interactive web products. Technical Assistant at NIBM and HND student in Network Security.",
  email: "sanchithahewagamage@gmail.com",
  github: "https://github.com/supunhg",
  linkedin: "https://www.linkedin.com/in/supunhewagamage",
};
