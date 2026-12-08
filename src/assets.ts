import type { PortfolioEntry } from "./sections/works";

const CLOUDINARY_BASE = "https://res.cloudinary.com/ewatu3u9/video/upload";
const cloudVideo = (id: string) =>
  `${CLOUDINARY_BASE}/f_auto,q_auto/${id}.mp4`;
const cloudThumb = (id: string) =>
  `${CLOUDINARY_BASE}/f_auto,q_auto,w_240/${id}.jpg`;

export const EXPERIENCE: { period: string; company: string; role: string }[] = [
  { period: "2023 - 2026", company: "Squarespace", role: "Product Engineer" },
  {
    period: "2021 - 2023",
    company: "Wesleyan University",
    role: "Research Assistant, Privacy Tech Lab",
  },
];

// Most recent first (drives the timeline).
export const WORKS: PortfolioEntry[] = [
  {
    kind: "employer",
    companyName: "Squarespace",
    period: "Aug 2023 - Nov 2026",
    projects: [
      {
        kind: "project",
        projectTitle: "Stacks",
        excerpt:
          "I was a part of the team that launched Stacks, which allowed users to group blocks in a flex based layout. This contributed to a larger initiative of giving pro users the ability to create more responsive layouts and expressive.",
        period: "2026",
        actionItems: [
          "Implemented editor fields for configuring Stacks",
          "Built advanced gap control and direct child resizing",
          "175k new stacks created monthly",
        ],
        link: {
          label: "Learn more",
          href: "https://support.squarespace.com/hc/en-us/articles/46663474488205-Create-multi-block-layouts-with-Stacks",
        },
        galleryMedia: [
          {
            src: cloudVideo("stack_creation"),
            thumbnailSrc: cloudThumb("stack_creation"),
            aspectRatio: "16/9",
            type: "video",
          },
          {
            src: cloudVideo("stack-inline-resizing"),
            thumbnailSrc: cloudThumb("stack-inline-resizing"),
            aspectRatio: "16/9",
            type: "video",
          },
          {
            src: cloudVideo("stack_inline_gap_control"),
            thumbnailSrc: cloudThumb("stack_inline_gap_control"),
            aspectRatio: "16/9",
            type: "video",
          },
          {
            src: cloudVideo("stack_freestyle"),
            thumbnailSrc: cloudThumb("stack_freestyle"),
            aspectRatio: "16/9",
            type: "video",
          },
        ],
        projectType: "desktop",
      },
      {
        kind: "project",
        projectTitle: "Layers Panel",
        excerpt:
          "I was the sole developer responsible for the Layers Panel, an interface that provides a quick, accessible way access to every block in a section. I worked closely with our teams designer to deliver this feature that was very well received by our pro users",
        period: "2025",
        actionItems: [
          "Owned the feature end to end, from implementation to launch",
          "Gave users quick, accessible access to every block in a section",
          "Reached 211K accounts per month with ~880K monthly interactions",
        ],
        galleryMedia: [{
          type: 'image',
          src: "/images/layers_panel/1.png"
        },
        {
          type: 'image',
          src: "/images/layers_panel/2.png"
        },
        {
          src: cloudVideo("layers_panel"),
          aspectRatio: "16/9",
          type: "video",
          thumbnailSrc: cloudThumb("layers_panel")
        },],
        projectType: "desktop",
      },
      {
        kind: "project",
        projectTitle: "Hide/Show Blocks",
        excerpt:
          "Built block visibility controls so editor users can hide and show blocks per breakpoint.",
        period: "2025",
        galleryMedia: [],
        projectType: "desktop",
      },
      {
        kind: "project",
        projectTitle: "Navigation Dropdown Icons",
        excerpt:
          "Custom navigation dropdowns adds the ability to change the icon next to drop down folders of the navigation bar. This was done to improved expressibility and allow customers to have an icon that fit their branding.",
        period: "2025",
        actionItems: [
          "Worked directly with backend engineer to ensure that the feature worked with our data model",
          "Future proofed the feature to align with upcoming requirements",
          "Available across millions of Squarespace sites"
        ],
        galleryMedia: [
          {
            aspectRatio: "756/431",
            type: "video",
            src: cloudVideo("custom_dropdowns"),
            thumbnailSrc: cloudThumb("custom_dropdowns"),
          },
        ],
        projectType: "desktop",
      },
      {
        kind: "project",
        projectTitle: "Layout Suggestions & Layout Switcher",
        excerpt:
          "Helped build curated section layout suggestions and the Layout Switcher for editor users.",
        period: "2024",
        actionItems: [
          "Worked closely with product designers on curated, scalable layout suggestions",
          "Contributed to a feature used ~600K times per month by 187K+ users",
        ],
        galleryMedia: [],
        projectType: "desktop",
      },
      {
        kind: "project",
        projectTitle: "Link Editor Redesign",
        excerpt:
          "Redesigned the Link Editor used across 18 website-editing surfaces.",
        period: "2023",
        actionItems: [
          "Delivered the full redesign of the Link Editor",
          "Rolled it out across 18 high-traffic editing surfaces",
        ],
        link: {
          label: "Learn more",
          href: "https://support.squarespace.com/hc/en-us/articles/206232858-Add-links-to-your-site",
        },
        galleryMedia: [],
        projectType: "desktop",
      },
    ],
  },
  {
    kind: "project",
    projectTitle: "OurCampus",
    excerpt:
      "OurCampus was a mobile app made for students by students to serve as a one stop shop for campus information. We provided students with professor reviews, a platform to see and post campus events and a notification system (SpotCheck) that alerted students when a class was available during drop/add period.",
    period: "2020 - 2024",
    actionItems: [
      "Joined my sophomore year (2020) as a frontend developer and became the lead full stack developer my junior year",
      "Migrated the stack from Flutter to React Native to enable OTA updates and ease onboarding for new student developers",
      "Launched fundraising and advertising campaigns",
    ],
    galleryMedia: [
      { type: "image", src: "/images/ourcampus/1.png" },
      { type: "image", src: "/images/ourcampus/2.png" },
      { type: "image", src: "/images/ourcampus/3.png" },
      { type: "image", src: "/images/ourcampus/4.png" },
      { type: "image", src: "/images/ourcampus/5.png" },
      { type: "image", src: "/images/ourcampus/6.png" },
    ],
    projectType: "mobile",
  },
  {
    kind: "project",
    projectTitle: "Privacy Pioneer",
    excerpt:
      "I built the frontend UI of a Firefox extension that shows what data your web requests send to companies and what companies are collecting it. This was part of a research project aimed at increasing user awareness and agency of their online privacy.",
    period: "2020",
    actionItems: [
      "First opportunity to apply JavaScript and React to a functional product",
      "Resolved frontend issues as they came up, with weekly team check-ins",
      "Polished the layout ahead of a research paper that was submitted to several conferences",
    ],
    link: {
      label: "View on GitHub",
      href: "https://github.com/privacy-tech-lab/privacy-pioneer",
    },
    galleryMedia: [
      { type: "image", src: "/images/privacy_pioneer/1.png" },
      { type: "image", src: "/images/privacy_pioneer/2.png" },
      { type: "image", src: "/images/privacy_pioneer/3.png" },
      { type: "image", src: "/images/privacy_pioneer/4.png" },
      { type: "image", src: "/images/privacy_pioneer/5.png" },
    ],
    projectType: "desktop",
  },
  {
    kind: "project",
    projectTitle: "Enigma",
    excerpt:
      "I worked with a team of students to build a Unity puzzle game, inspired by Alan Turing, that teaches elementary students to code with blocks. This was for a video game design course taught by Professor Christopher Weaver who founded Bethesda Softworks.",
    period: "2021",
    actionItems: [
      "Designed and implemented the game's core mechanics and user interface",
      "Built a block-code framework with reusable block families and level prefabs, so new levels and functionality were quick to add",
      "Playtested with local elementary students: about 70% called it fun, and 13 of 21 5th graders rated it fun or better",
    ],
    link: {
      label: "View on GitHub",
      href: "https://github.com/Enigma-IDEA350/enigma",
    },
    galleryMedia: [
      {
        type: "embed",
        src: "/enigma/index.html",
        thumbnailSrc: "/images/enigma/enigma_main.png",
        posterLabel: "Play the game",
        aspectRatio: "16/9",
        desktopOnly: true,
      },
      { type: "image", src: "/images/enigma/1.png" },
      { type: "image", src: "/images/enigma/2.png" },
      { type: "image", src: "/images/enigma/3.png" },
      { type: "image", src: "/images/enigma/4.png" },
    ],
    projectType: "desktop",
  },
];
