export const profile = {
  name: "Tristan Parrish",
  initials: "TP",
  title: "Cybersecurity, IAM & Software",
  tagline: "I build, support, and troubleshoot technical systems.",
  email: "tristan@parrish.work",
  // Canonical host for metadata and social previews. NEXT_PUBLIC_SITE_URL
  // overrides it, which is only useful for testing previews on another host.
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "https://parrish.work",
  linkedin: "https://www.linkedin.com/in/tristan-parrish",
  // The PDF in /public that the hero's download button serves. To update the
  // resume, replace that file and keep the name.
  resume: "/Tristan_Parrish_Resume.pdf",
  description:
    "Technical professional with experience across cybersecurity, identity and access management, enterprise support, and software development.",
  about: [
    "I'm a technical professional with experience across cybersecurity, identity and access management, enterprise support, and software development.",
    "Previously, I worked at KnowBe4, where I supported enterprise administrators and worked extensively with Microsoft Entra ID, Active Directory, Microsoft 365, Google Workspace, and other enterprise environments. My work included diagnosing authentication and application-access issues, troubleshooting SAML and OAuth 2.0 integrations, SCIM provisioning, Conditional Access, enterprise applications, permissions, and other identity-related configuration problems.",
    "I also run Parrish Design, where I design, build, deploy, and maintain websites and web applications for businesses. That work has given me hands-on experience with application development, APIs, authentication, databases, cloud infrastructure, monitoring, testing, and production troubleshooting.",
    "The common thread through both sides of my background is problem solving. I enjoy taking something that is not working, narrowing down the possible causes, finding the root issue, and building or implementing a reliable solution.",
  ],
  // Closes the About section, so the kind of role being sought is stated
  // near the top of the page and not only in Contact at the bottom.
  seeking:
    "I'm open to a full-time technical role where I can contribute to a team, continue developing deeper expertise, and take ownership of meaningful work.",
  contactIntro:
    "I'm open to full-time opportunities in cybersecurity, identity and access management, technical support and engineering, and software development.",
};

export const highlights = [
  {
    value: "Enterprise Identity",
    label:
      "Microsoft Entra ID, Active Directory, SAML, OAuth 2.0, SCIM, and Conditional Access",
  },
  {
    value: "Technical Support",
    label:
      "Enterprise troubleshooting, root-cause analysis, and technical documentation",
  },
  {
    value: "Software Development",
    label:
      "TypeScript, React, Next.js, PostgreSQL, APIs, and cloud infrastructure",
  },
  {
    value: "Bachelor's",
    label: "Degree in Cybersecurity",
  },
];

export const focusAreas = [
  {
    name: "Identity & Access Management",
    description:
      "Working with Microsoft Entra ID, Active Directory, enterprise applications, SAML, OAuth 2.0, SCIM provisioning, Conditional Access, permissions, and authentication.",
  },
  {
    name: "Technical Troubleshooting",
    description:
      "Diagnosing complex issues across identity, applications, APIs, integrations, cloud environments, networking, email, and production systems.",
  },
  {
    name: "Software Development",
    description:
      "Building reliable web applications with TypeScript, React, Next.js, PostgreSQL, APIs, automated testing, and monitoring.",
  },
  {
    name: "Systems & Integrations",
    description:
      "Connecting and supporting enterprise applications, cloud services, APIs, identity systems, third-party platforms, and production infrastructure.",
  },
];
