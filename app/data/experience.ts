export type Role = {
  company: string;
  title: string;
  period: string;
  location: string;
  summary: string;
  bullets: string[];
};

export const roles: Role[] = [
  {
    company: "Parrish Design",
    title: "Founder & Web Developer",
    period: "September 2022 – Present",
    location: "Remote",
    summary:
      "Design, build, deploy, and maintain production websites and web applications for businesses, selecting technologies based on project requirements.",
    bullets: [
      "Build client websites primarily with Next.js or Astro and integrate CMS platforms, forms, APIs, authentication, payment systems, and third-party services as needed.",
      "Developed two larger web applications with full-stack functionality using technologies including Next.js, PostgreSQL, Supabase, and Cloudflare.",
      "Diagnose production issues involving application code, APIs, authentication, hosting, DNS, integrations, and deployment.",
      "Implement project-specific testing, validation, monitoring, and CI/CD using tools including Vitest, Zod, Sentry, and GitHub Actions.",
      "Use AI-assisted development for research, implementation, debugging, code review, and repetitive work while independently validating production functionality.",
    ],
  },
  {
    company: "KnowBe4",
    title: "Core Support Technician",
    period: "July 2024 – April 2026",
    location: "Clearwater, Florida",
    summary:
      "Supported enterprise administrators across identity, authentication, email, directory, and KnowBe4 platform environments.",
    bullets: [
      "Worked extensively in Microsoft Entra ID with users, groups, roles, enterprise applications, authentication, permissions, and application access.",
      "Supported KnowBe4 integrations using Entra enterprise applications, group assignments, SCIM provisioning, SAML authentication, and OAuth 2.0.",
      "Diagnosed Conditional Access, sign-in, permissions, consent, app registration, service principal, and related configuration issues.",
      "Used PowerShell and Microsoft 365 administrative tools to investigate configuration and make changes while resolving customer issues.",
      "Diagnosed Active Directory and LDAP/LDAPS integration failures involving connectivity, SSL/TLS, permissions, and authentication.",
      "Ranked #1 company-wide in ticket resolutions for two consecutive months, received 200+ positive customer reviews, and maintained a 100% positive rating throughout 2025 and 2026 until departure.",
    ],
  },
  {
    company: "Camandras",
    title: "Smart Home Technician",
    period: "February 2021 – July 2024",
    location: "Tampa, Florida",
    summary:
      "Installed, configured, automated, and supported network-connected smart home systems across short-term rental properties.",
    bullets: [
      "Installed and configured smart home technology.",
      "Diagnosed hardware, connectivity, configuration, and integration issues.",
      "Implemented conditional automation workflows and if-then based smart events.",
      "Created technical documentation and usage guides for installed systems.",
    ],
  },
];

export const education = {
  school: "St. Petersburg College",
  degree: "Bachelor's Degree in Cybersecurity",
  period: "January 2021 – December 2025",
  location: "St. Petersburg, Florida",
  note: "Member of the TitanSec Cybersecurity Club.",
  areasOfStudy: [
    "Cybersecurity",
    "Networking",
    "Security Assessment",
    "Security Auditing",
  ],
};
