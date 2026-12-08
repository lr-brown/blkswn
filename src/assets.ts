import type { PortfolioEntry } from "./sections/works";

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
          "I was a part of the team that launched Stacks, which allowed users to group blocks in a flex based layout. This contributed to a larger initiative of giving pro users the ability to create more responsive layouts.",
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
            src: "/media/videos/stack_creation.mp4",
            thumbnailSrc: "/media/videos/stack_creation.webp",
            aspectRatio: "16/9",
            type: "video",
          },
          {
            src: "/media/videos/stack-inline-resizing.mp4",
            thumbnailSrc: "/media/videos/stack-inline-resizing.webp",
            aspectRatio: "16/9",
            type: "video",
          },
          {
            src: "/media/videos/stack_inline_gap_control.mp4",
            thumbnailSrc: "/media/videos/stack_inline_gap_control.webp",
            aspectRatio: "16/9",
            type: "video",
          },
          {
            src: "/media/videos/stack_freestyle.mp4",
            thumbnailSrc: "/media/videos/stack_freestyle.webp",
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
          "I was the sole developer responsible for the Layers Panel, an interface that provides a quick, accessible way to access every block in a section. I worked closely with our teams designer to deliver this feature that was very well received by our pro users",
        period: "2025",
        actionItems: [
          "Owned the feature end to end, from implementation to launch",
          "Gave users quick, accessible access to every block in a section",
          "Reached 211K accounts per month with ~880K monthly interactions",
        ],
        galleryMedia: [{
          type: 'image',
          src: "/media/images/layers_panel/1.webp"
        },
        {
          type: 'image',
          src: "/media/images/layers_panel/2.webp"
        },
        {
          src: "/media/videos/layers_panel.mp4",
          thumbnailSrc: "/media/videos/layers_panel.webp",
          aspectRatio: "16/9",
          type: "video",
        },],
        projectType: "desktop",
      },
      {
        kind: "project",
        projectTitle: "Hide/Show Blocks",
        actionItems: [
          'Owned both the rendering and the user interface for the Hide/Show Blocks feature',
          'Extended the layers panel to support the feature',

        ],
        excerpt:
          "Hide/Show Blocks lets users hide blocks per breakpoint. I built it with two other engineers as part of a larger push toward pro workflows, replacing a tedious workaround users had long requested a fix for.",
        period: "2025",
        galleryMedia: [{
          type: 'video',
          aspectRatio: "16/9",
          src: '/media/videos/hide_show.mp4',
          thumbnailSrc: '/media/videos/hide_show.webp',
        }],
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
            src: "/media/videos/custom_dropdowns.mp4",
            thumbnailSrc: "/media/videos/custom_dropdowns.webp",
          },
        ],
        projectType: "desktop",
      },
      {
        kind: "project",
        projectTitle: "Link Editor Redesign",
        excerpt:
          "One of my first major projects at Squarespace as a full-time engineer was redesigning the Link Editor, a bulky modal that made link editing clunky and disjointed. I also packaged and implemented the new editor across a variety of editing surfaces.",
        period: "2023",
        actionItems: [
          "Created a reusable Link Editor package that could be easily integrated across different editing surfaces and repos",
          "Rolled it out across 18 high-traffic editing surfaces",
          "Collaborated with several teams to coordinate the rollout of the new Link Editor across the platform"
        ],
        link: {
          label: "Learn more",
          href: "https://support.squarespace.com/hc/en-us/articles/206232858-Add-links-to-your-site",
        },
        galleryMedia: [
          { type: "image", src: "/media/images/link_editor/1.webp" },
          { type: "image", src: "/media/images/link_editor/2.webp" },
          { type: "image", src: "/media/images/link_editor/3.webp" },
          { type: "image", src: "/media/images/link_editor/4.webp" },
          { type: "image", src: "/media/images/link_editor/5.webp" },
          { type: "image", src: "/media/images/link_editor/6.webp" },
        ],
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
      { type: "image", src: "/media/images/ourcampus/1.webp" },
      { type: "image", src: "/media/images/ourcampus/2.webp" },
      { type: "image", src: "/media/images/ourcampus/3.webp" },
      { type: "image", src: "/media/images/ourcampus/4.webp" },
      { type: "image", src: "/media/images/ourcampus/5.webp" },
      { type: "image", src: "/media/images/ourcampus/6.webp" },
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
      { type: "image", src: "/media/images/privacy_pioneer/1.webp" },
      { type: "image", src: "/media/images/privacy_pioneer/2.webp" },
      { type: "image", src: "/media/images/privacy_pioneer/3.webp" },
      { type: "image", src: "/media/images/privacy_pioneer/4.webp" },
      { type: "image", src: "/media/images/privacy_pioneer/5.webp" },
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
        thumbnailSrc: "/media/images/enigma/enigma_main.webp",
        posterLabel: "Play the game",
        aspectRatio: "16/9",
        desktopOnly: true,
      },
      { type: "image", src: "/media/images/enigma/1.webp" },
      { type: "image", src: "/media/images/enigma/2.webp" },
      { type: "image", src: "/media/images/enigma/3.webp" },
      { type: "image", src: "/media/images/enigma/4.webp" },
    ],
    projectType: "desktop",
  },
];
