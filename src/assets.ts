import type { PortfolioEntry } from "./sections/works";
import { ICONS } from "./icons";

const TECH = {
  react: { label: "React", icon: ICONS.REACT },
  flutter: { label: "Flutter", icon: ICONS.FLUTTER },
  figma: { label: "Figma", icon: ICONS.FIGMA },
  css: { label: "CSS", icon: ICONS.CSS },
  html: { label: "HTML", icon: ICONS.HTML },
  django: { label: "Django", icon: ICONS.DJANGO },
  unity: { label: "Unity", icon: ICONS.UNITY },
  typescript: { label: "TypeScript", icon: ICONS.TYPESCRIPT },
};

// Most recent first (drives the timeline).
export const WORKS: PortfolioEntry[] = [
  {
    kind: "employer",
    companyName: "Squarespace",
    period: "Aug 2023 - Nov 2026",
    role: "Product Engineer",
    logo: ICONS.SQUARESPACE,
    description:
      "Product Engineer on the Layout & Styling team, building core website-editing features in Squarespace's Fluid Engine editor. Previously a Product Engineering Intern on the same team (May - Aug 2022). Also first responder to product incidents through the on-call rotation, using Sentry to diagnose and resolve issues.",
    projects: [
      {
        kind: "project",
        projectTitle: "Layers Panel",
        excerpt:
          "Owned the Layers Panel, giving editor users quick, accessible access to every block in a section.",
        period: "2023 - 2026",
        description:
          "Fully owned and implemented the Layers Panel, which gives users quick, accessible access to every block in a section. It is actively used by 211K accounts per month with ~880K monthly interactions, and most users return to it repeatedly.",
        techStack: [TECH.typescript, TECH.react, TECH.figma],
        galleryImages: [],
        projectType: "desktop",
      },
      {
        kind: "project",
        projectTitle: "Hide/Show Blocks",
        excerpt:
          "Built block visibility controls so editor users can hide and show blocks per breakpoint.",
        period: "2023 - 2026",
        description:
          "Fully owned and implemented the Layers Panel, which gives users quick, accessible access to every block in a section. It is actively used by 211K accounts per month with ~880K monthly interactions, and most users return to it repeatedly.",
        techStack: [TECH.typescript, TECH.react, TECH.figma],
        galleryImages: [],
        projectType: "desktop",
      },
      {
        kind: "project",
        projectTitle: "Link Editor Redesign",
        excerpt:
          "Redesigned the Link Editor used across 18 website-editing surfaces.",
        period: "2023 - 2026",
        description:
          "Delivered the redesign of the Link Editor, now used across 18 high-traffic website editing surfaces.",
        techStack: [TECH.typescript, TECH.react, TECH.figma],
        link: {
          label: "Learn more",
          href: "https://support.squarespace.com/hc/en-us/articles/206232858-Add-links-to-your-site",
        },
        galleryImages: [],
        projectType: "desktop",
      },
      {
        kind: "project",
        projectTitle: "Layout Suggestions & Layout Switcher",
        excerpt:
          "Helped build curated section layout suggestions and the Layout Switcher for editor users.",
        period: "2023 - 2026",
        description:
          "Contributed to Layout Suggestions and the Layout Switcher, used ~600K times per month by 187K+ monthly users. Collaborated closely with Product designers to implement curated, scalable section layout suggestions.",
        techStack: [TECH.typescript, TECH.react, TECH.figma],
        galleryImages: [],
        projectType: "desktop",
      },
      {
        kind: "project",
        projectTitle: "Stacks",
        excerpt:
          "Helped build Stacks, multi-block layouts with gap control and direct child resizing.",
        period: "2023 - 2026",
        description:
          "Helped deliver Stacks, with ~175K stacks created per month by ~40K users. Worked with a product manager and designers to implement editor fields, advanced gap control, and direct child resizing.",
        techStack: [TECH.typescript, TECH.react, TECH.figma],
        link: {
          label: "Learn more",
          href: "https://support.squarespace.com/hc/en-us/articles/46663474488205-Create-multi-block-layouts-with-Stacks",
        },
        galleryImages: [],
        projectType: "desktop",
      },
      {
        kind: "project",
        projectTitle: "Navigation Dropdown Icons",
        excerpt:
          "Shipped custom dropdown icons for navigation text across millions of sites.",
        period: "2023 - 2026",
        description:
          "Shipped custom dropdown icons for navigation text, available on millions of websites.",
        techStack: [TECH.typescript, TECH.react],
        galleryImages: [],
        projectType: "desktop",
      },
      {
        kind: "project",
        projectTitle: "Block Duplication",
        excerpt:
          "Internship project: built Block Duplication with backend and design partners.",
        period: "Summer 2022",
        description:
          "Internship project: worked alongside a sibling backend team and designers on Block Duplication, which was released soon after the internship and well received by customers.",
        techStack: [TECH.typescript, TECH.react],
        link: {
          label: "Learn more",
          href: "https://support.squarespace.com/hc/en-us/articles/206543627-Duplicating-pages-and-content#h_01HKNG2V56WXTRTGVTQSS005YH",
        },
        galleryImages: [],
        projectType: "desktop",
      },
    ],
  },
  {
    kind: "project",
    projectTitle: "OurCampus",
    period: "2020 - 2023",
    description:
      "Lead Developer for OurCampus, a student-run mobile app that acts as Wesleyan's 'Social Media' platform. It offers professor ratings, dining menus and events, and roughly ⅓ of the campus has engaged with it.",
    actionItems: [
      "Helped migrate the native apps to a single Flutter codebase",
      "Built on-campus dining menus, replacing slow-to-find menus on the school website",
      "Onboarded new team members with Flutter learning resources and examples",
    ],
    techStack: [TECH.react, TECH.flutter, TECH.css, TECH.figma],
    galleryImages: [
      "/images/ourcampus/1.png",
      "/images/ourcampus/2.png",
      "/images/ourcampus/3.png",
      "/images/ourcampus/4.png",
      "/images/ourcampus/5.png",
      "/images/ourcampus/6.png",
    ],
    projectType: "mobile",
  },
  {
    kind: "project",
    projectTitle: "Privacy Pioneer",
    period: "2020 - 2023",
    description:
      "Helped build Privacy Pioneer, a Firefox extension that reports to users what privacy information has been sent to companies through their web requests. Built under Wesleyan's privacy-tech-lab, primarily on the frontend with a focus on usability and accessibility.",
    actionItems: [
      "Learned JavaScript and React to work in the existing codebase",
      "Resolved frontend issues as they came up, with weekly team check-ins",
      "Polished the layout ahead of the research paper",
    ],
    techStack: [TECH.react, TECH.figma, TECH.css],
    link: {
      label: "View on GitHub",
      href: "https://github.com/privacy-tech-lab/privacy-pioneer",
    },
    galleryImages: [
      "/images/privacy_pioneer/1.png",
      "/images/privacy_pioneer/2.png",
      "/images/privacy_pioneer/3.png",
      "/images/privacy_pioneer/4.png",
      "/images/privacy_pioneer/5.png",
    ],
    projectType: "desktop",
  },
  {
    kind: "project",
    projectTitle: "Enigma",
    period: "Spring 2021",
    description:
      "A video game built with a team of fellow sophomores for elementary students. It was my first real taste of collaborating on a team, in an unstructured, hectic environment where we had to define our own roles, communication and meeting cadence as we went.",
    actionItems: [
      "Learned C# and Unity from scratch within a single semester",
      "Designed a game for a wide range of elementary students and planned how to market it",
      "Worked out team roles and workflow ourselves, across very different coding experience",
    ],
    techStack: [TECH.unity],
    link: {
      label: "View on GitHub",
      href: "https://github.com/Enigma-IDEA350/enigma",
    },
    galleryImages: [
      "/images/enigma/1.png",
      "/images/enigma/2.png",
      "/images/enigma/3.png",
      "/images/enigma/4.png",
    ],
    projectType: "desktop",
  },
];
