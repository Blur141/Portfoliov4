/**
 * ─────────────────────────────────────────────────────────────────────────────
 *  SITE CONTENT — edit everything here. Components only read from this file.
 * ─────────────────────────────────────────────────────────────────────────────
 *  • Text, links and lists can be changed freely.
 *  • Keep the exported names and keys (components rely on them).
 *  • CV file: put your PDF at /public/cv/Mohammed_Niyas_NF_CV.pdf
 */

/* ── Identity & contact ─────────────────────────────────────────────────── */

export const site = {
  name: "Mohammed Niyas NF",
  /** Shown top-left, one line each. */
  nameLines: ["Mohammed", "Niyas NF"],
  shortName: "Niyas",
  /** Giant footer wordmark. */
  wordmark: "NIYAS NF",
  role: "Linux Engineer — Infrastructure, Automation & Security",
  /** The two giant hero lines. */
  heroLines: ["Linux", "Engineer"],
  heroSub: "Infrastructure, Automation & Security",
  location: "Dubai, UAE",
  timeZone: "Asia/Dubai",
  timeZoneLabel: "GST",
  tagline: "I keep enterprise infrastructure stable, secure and automated.",
  status:
    "Open to Linux Engineer, Cloud Operations, DevOps/SRE, Virtualization and SOC Analyst roles in the UAE.",
  statusShort: "Open to work",
  email: "mohammedniyas654@gmail.com",
  linkedin: "https://linkedin.com/in/mohammedniyasnf",
  github: "https://github.com/Blur141",
  /** File lives in /public/cv/ — add the PDF yourself. */
  cv: "/cv/Mohammed_Niyas_NF_CV.pdf",
  cvFileName: "Mohammed_Niyas_NF_CV.pdf",
  seo: {
    title: "Mohammed Niyas NF — Linux Engineer | Dubai",
    description:
      "Linux Engineer in Dubai, UAE: Oracle Linux, RHEL, Ubuntu and Solaris administration, Bash & Ansible automation, OLVM virtualization, Apache/Tomcat and system hardening.",
    keywords: [
      "Linux Engineer",
      "Dubai",
      "UAE",
      "Oracle Linux",
      "RHEL",
      "Ansible",
      "Bash",
      "OLVM",
      "DevOps",
      "SRE",
      "SOC Analyst",
      "Mohammed Niyas NF",
    ],
  },
} as const;

/* ── Navigation (id must match a section id) ────────────────────────────── */

export const navItems = [
  { id: "about", label: "About", n: "01" },
  { id: "skills", label: "Skills", n: "02" },
  { id: "experience", label: "Experience", n: "03" },
  { id: "project", label: "Project", n: "04" },
  { id: "certifications", label: "Certifications", n: "05" },
  { id: "education", label: "Education", n: "06" },
  { id: "contact", label: "Contact", n: "07" },
] as const;

/* ── Marquee (two rows, opposite directions) ────────────────────────────── */

export const marqueeRows: string[][] = [
  ["Oracle Linux", "RHEL", "Solaris", "Ubuntu", "Ansible", "Bash", "OLVM", "Oracle VM", "ILOM", "Python"],
  ["Apache", "Tomcat", "AWS", "OCI", "Docker", "Podman", "SSL/TLS", "TCP/IP", "DNS", "ITIL", "systemd"],
];

/* ── About ──────────────────────────────────────────────────────────────── */

export const about = {
  label: "About",
  body:
    "Linux Engineer with 2+ years of experience supporting enterprise Oracle Linux, Ubuntu and Oracle Solaris environments for multiple client organisations across the UAE. I automate operations with Bash and Ansible, manage OLVM/OVM virtualization, configure Apache and Tomcat, and keep systems secure through hardening and patch management. Currently pursuing an MSc in Information Security, with a UX/UI design background that helps me build tools people actually enjoy using.",
  facts: [
    { key: "Based in", value: "Dubai, UAE" },
    { key: "Experience", value: "2+ years" },
    { key: "Platforms", value: "Oracle Linux, Ubuntu, Oracle Solaris" },
    { key: "Studying", value: "MSc Information Security" },
  ],
};

/* ── Skills ─────────────────────────────────────────────────────────────── */

export type SkillGroup = { name: string; items: string[] };

export const skills = {
  label: "Skills",
  heading: "Skills",
  groups: [
    {
      name: "Linux & Unix",
      items: ["Oracle Linux", "RHEL", "Ubuntu Server", "Oracle Solaris", "systemd", "YUM/DNF/APT", "filesystems", "cron", "SSH"],
    },
    { name: "Automation", items: ["Ansible", "Bash", "Shell scripting", "Python"] },
    { name: "Virtualization", items: ["OLVM", "Oracle VM (OVM)", "ILOM", "VMware (basic)"] },
    {
      name: "Web servers",
      items: ["Apache HTTP Server", "Apache Tomcat", "SSL/TLS & wildcard certificate management"],
    },
    { name: "Cloud & containers", items: ["AWS", "Oracle Cloud Infrastructure (OCI)", "Docker", "Podman (basic)"] },
    {
      name: "Security & operations",
      items: [
        "System hardening",
        "Patch management",
        "Incident management",
        "Root cause analysis",
        "Monitoring",
        "ITIL",
        "Strygo ITSM",
      ],
    },
    { name: "Networking", items: ["TCP/IP", "DNS", "DHCP", "NFS", "FTP", "Network troubleshooting"] },
    { name: "Frontend & design", items: ["HTML", "CSS", "JavaScript", "React", "Figma", "Adobe XD"] },
  ] satisfies SkillGroup[],
};

/* ── Experience ─────────────────────────────────────────────────────────── */

export type Role = { title: string; company: string; place: string; period: string; points: string[] };

export const experience = {
  label: "Experience",
  heading: "Experience",
  roles: [
    {
      title: "Linux Engineer",
      company: "Gerab System Solutions",
      place: "Dubai, UAE",
      period: "Aug 2024 — Present",
      points: [
        "Administer Oracle Linux, Ubuntu and Oracle Solaris servers across multiple client infrastructures: users and access, systemd services, patching, package management and filesystems",
        "Handle SOC- and NOC-raised incidents through the Strygo ITSM portal, from triage and troubleshooting to resolution within SLA",
        "Configure and maintain Apache HTTP Server and Apache Tomcat, including SSL/TLS wildcard certificate renewals",
        "Automate routine operations with Bash and Ansible, reducing manual effort and improving configuration consistency",
        "Monitor server health and performance, perform root cause analysis and help reduce MTTR",
        "Manage OLVM, Oracle VM and ILOM virtualization platforms, including VM lifecycle and resource optimisation",
        "Apply system hardening, patch management and standardised secure baselines; maintain documentation and change records following ITIL",
      ],
    },
    {
      title: "UX/UI Designer",
      company: "Freelance",
      place: "Remote, India",
      period: "Jan 2023 — Jul 2024",
      points: [
        "Designed responsive, user-centred interfaces for mobile and web client projects",
        "Built wireframes and prototypes in Figma and Adobe XD; conducted UX research and persona building",
        "Worked with developers and stakeholders to turn business goals into intuitive user flows, with a focus on accessibility and consistency",
      ],
    },
  ] satisfies Role[],
};

/* ── Featured project: ORION IDS ────────────────────────────────────────── */

export const project = {
  label: "Featured project",
  name: "ORION IDS",
  subtitle: "Real-Time Network Intrusion Detection System",
  context: "MSc Information Security capstone",
  points: [
    "Python (Scapy, FastAPI) backend with stateful detection of ARP spoofing, SYN floods, port scanning and DNS anomalies",
    "Live packet streaming over WebSockets to a React dashboard with sub-100 ms latency",
    "SQLite persistence and automated traffic classification for historical analysis",
  ],
  detects: ["ARP spoofing", "SYN floods", "Port scanning", "DNS anomalies"],
  stack: ["Python", "Scapy", "FastAPI", "WebSockets", "React", "SQLite"],
  link: "https://github.com/Blur141",
  linkLabel: "View on GitHub",
};

/* ── Certifications ─────────────────────────────────────────────────────── */

export type Cert = { name: string; issuer: string; date?: string };

export const certifications = {
  label: "Certifications",
  heading: "Certifications",
  items: [
    { name: "AWS Certified Cloud Practitioner", issuer: "Amazon Web Services" },
    { name: "Oracle Cloud Infrastructure 2025 Certified Foundations Associate", issuer: "Oracle", date: "Jul 2025" },
    { name: "Oracle Cloud Infrastructure 2025 Certified AI Foundations Associate", issuer: "Oracle", date: "Sep 2025" },
    { name: "Red Hat Automation TDP: Seller", issuer: "Red Hat", date: "Nov 2026" },
    { name: "Red Hat Virtualization TDP: Seller", issuer: "Red Hat", date: "Nov 2026" },
    { name: "Linux Administration: The Complete Linux Bootcamp", issuer: "Udemy", date: "Oct 2024" },
    { name: "Professional Bootcamp in UX/UI Design", issuer: "DesignBoat UI/UX School", date: "Jan 2023" },
  ] satisfies Cert[],
};

/* ── Education & languages ──────────────────────────────────────────────── */

export const education = {
  label: "Education",
  heading: "Education",
  items: [
    {
      degree: "MSc Information Security",
      school: "Indira Gandhi National Open University (IGNOU)",
      period: "Jul 2025 — Jul 2027",
      status: "In progress",
    },
    {
      degree: "Bachelor of Computer Applications (BCA)",
      school: "Brindavan College, Bangalore",
      period: "2019 — 2022",
      status: "Completed",
    },
  ],
  languages: [
    { name: "English", level: "Professional" },
    { name: "Malayalam", level: "Native" },
    { name: "Tamil", level: "Conversational" },
    { name: "Hindi", level: "Basic" },
  ],
};

/* ── Contact ────────────────────────────────────────────────────────────── */

export const contact = {
  label: "Contact",
  heading: "Let's talk.",
};
