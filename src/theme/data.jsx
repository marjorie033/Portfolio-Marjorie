// import { HeroBottomSVG } from "../theme/data";
import knowyourtrash from "../assets/projects/know-your-trash.png";
import knowyourtrashmain from "../assets/projects/kyt-main.png";
import knowyourtrash2 from "../assets/projects/kyt-2.png";
import knowyourtrash3 from "../assets/projects/kyt-3.png";
import howtoswimyourfish from "../assets/projects/how-swim-your-fish.png";
import howtoswimyourfish2 from "../assets/projects/how-swim-2.png";
import howtoswimyourfish3 from "../assets/projects/how-swim-3.png";
import howtoswimyourfish4 from "../assets/projects/how-swim-4.png";

import anito from "../assets/projects/anito.png";
import anito2 from "../assets/projects/anito2.png";
import anito3 from "../assets/projects/anito3.png";
import anito4 from "../assets/projects/anito5.png";


import figma from '../assets/icons/Figma.svg';
import vs from '../assets/icons/VS.svg';
import aseprite from '../assets/icons/aseperite.svg';
import unity from '../assets/icons/unity.svg';
import wordpress from '../assets/icons/wordpress.svg';
import godot from '../assets/icons/Godot.svg';
import css from '../assets/icons/css.svg';
import photoshop from '../assets/icons/Photoshop.svg';
import illustrator from '../assets/icons/Illustrator.svg';
import react from '../assets/icons/React.svg';
import github from '../assets/icons/github.svg';
import html from '../assets/icons/html.svg';  

import thiana from '../assets/projects/thiana.png';
import nsf from '../assets/projects/nsf.png';
import curious from '../assets/projects/curious.png';
import itshotdogtime from '../assets/projects/itshotdogtime.png';
import remgloves from '../assets/projects/remgloves.png';

import whaloo from '../assets/projects/whalo.png';
import whaloo1 from '../assets/projects/whaloo.png';
import whaloo2 from '../assets/projects/Whaloo2.png';
import whaloo3 from '../assets/projects/whaloo4.png';

import rg1 from '../assets/projects/d1.jpg';
import rg2 from '../assets/projects/d2.jpg';
import rg3 from '../assets/projects/d3.jpg';
import rg4 from '../assets/projects/d4.jpg';
import rg5 from '../assets/projects/d5.jpg';
import rg6 from '../assets/projects/d6.jpg';
import rg7 from '../assets/projects/d7.jpg';
import rg8 from '../assets/projects/d9.jpg';

import cebutravelsupport from '../assets/projects/cebutravelsupport.png';

// ── Home | Tools Section ─────────────────────────────────────────────────────────────
export const tools = [
  { name: 'Figma',       icon: <img src={figma}        alt="Figma"        style={{ height: '1em', width: 'auto' }} /> },
  { name: 'VS Code',     icon: <img src={vs}           alt="VS Code"      style={{ height: '1em', width: 'auto' }} /> },
  { name: 'Aseprite',    icon: <img src={aseprite}    alt="Aseprite"     style={{ height: '1em', width: 'auto' }} /> },
  { name: 'Unity',       icon: <img src={unity}        alt="Unity"        style={{ height: '1em', width: 'auto' }} /> },
  { name: 'WordPress',   icon: <img src={wordpress}    alt="WordPress"    style={{ height: '1em', width: 'auto' }} /> },
  { name: 'Godot',       icon: <img src={godot}        alt="Godot"        style={{ height: '1em', width: 'auto' }} /> },
  { name: 'CSS',         icon: <img src={css}          alt="CSS"          style={{ height: '1em', width: 'auto' }} /> },
  { name: 'Photoshop',   icon: <img src={photoshop}    alt="Photoshop"    style={{ height: '1em', width: 'auto' }} /> },
  { name: 'Illustrator', icon: <img src={illustrator}  alt="Illustrator"  style={{ height: '1em', width: 'auto' }} /> },
  { name: 'React',       icon: <img src={react}        alt="React"        style={{ height: '1em', width: 'auto' }} /> },
  { name: 'Git',         icon: <img src={github}       alt="Git"          style={{ height: '1em', width: 'auto' }} /> },
  { name: 'HTML',        icon: <img src={html}         alt="HTML"         style={{ height: '1em', width: 'auto' }} /> },
]

export const toolCardBase = {
  background: '#e0d9d6',
  borderRadius: 10,
  display: 'flex',
  flexDirection: 'column',
  alignItems: 'center',
  justifyContent: 'center',
  gap: '4px',
  cursor: 'inherit',
  // transition: 'transform 0.18s, background 0.18s',
}

// ── Home | Projects Section ─────────────────────────────────────────────────────────────
// ── Projects data ─────────────────────────────────────────────────────────────
export const projects = [
  {
    title: 'Know Your Trash',
    description: 'An educational game about waste segregation, featuring intuitive gameplay that teaches players to properly sort trash. Served as Lead Artist, responsible for the game’s visual style and assets.',
    tags: ['Lead Artist', 'Unity'],
    status: 'Live',
    date: 'February 2026',
    accent: '#FFD341',
    image: knowyourtrash,
    link: 'https://settery.itch.io/know-your-trash',
  },
  {
    title: 'How to Swim your Fish',
    description: 'A fun underwater adventure game where players navigate a fish through obstacles and challenges. Served as Lead Artist, creating characters, environments, and visual assets',
    tags: ['Wire Framming', 'Godot', 'Lead Artist'],
    status: 'Live',
    date: 'February 2026',
    accent: '#7C6EEA',
    image: howtoswimyourfish,
    link: 'https://settery.itch.io/how-to-swim-your-fish',
  },
  {
    title: 'Thiana Guerra Photography',
    description: 'Contributed as the WordPress designer/dev for Thiana Guerra Photography, where I improved the overall user experience (UX) and developed all secondary pages. Worked alongside a senior developer responsible for the homepage and deployment.',
    tags: ['Wordpress', 'Web Designer/Developer'],
    status: 'Live',
    date: 'January 2026',
    accent: '#D85662',
    image: thiana,
    link: 'https://thianaguerraphoto.com/',
  },
  {
    title: 'Nature Spring Foundation',
    description: 'Contributed as a WordPress designer for the Nature’s Spring Foundation website, focusing on UI design, Responsiveness and layout, in collaboration with a senior developer responsible for deployment and publishing.',
    tags: ['Wordpress', 'Web Designer/Developer'],
    status: 'Live',
    date: 'January 2026',
    accent: '#FFD341',
    image: nsf,
    link: 'https://naturespringfoundation.org/',
  },
  {
    title: 'Anito',
    description: 'A Filipino mythology-inspired game where players guide a mortal child through a mystical world. Lead Artist and UI/UX designer creating characters and environments in Unity.',
    tags: ['Wire Framming', 'Unity', 'Lead Artist'],
    status: 'In Development',
    date: 'December 2025',
    accent: '#7C6EEA',
    image: anito,
  },
]

/* ─── Projects | Data ───────────────────────────────────────── */
export const navLinks = [
  { label: "All Projects", short: "All Projects" },
  { label: "Web Projects",    short: "Web" },
  { label: "Game Projects",   short: "Game" },
  { label: "Mobile Projects", short: "Mobile" },
];

export const projectsData = [
  {
    title: "Know Your Trash",
    category: "Game",
    tags: "UI design - User research - Unity Engine",
    image: knowyourtrash,
    description: "A sorting game that teaches players to classify waste correctly through fun, fast-paced gameplay.",
    path: "/project/know-your-trash"
  },
  {
    title: "How to Swim Your Fish",
    category: "Game",
    tags: "UI design - User research - Godot Engine",
    image: howtoswimyourfish,
    description: "An underwater platformer where players steer a fish through hazard-filled levels, built in Godot with pixel art and hand-crafted stage design.",
    path: "/project/how-to-swim-your-fish"
  },
  {
    title: "Anito",
    category: "Game",
    tags: "UI designer - Lead Artist - Unity Engine",
    image: anito,
    description: "A Filipino mythology-inspired 2D game where a mortal child journeys through a spirit world. Served as Lead Artist and UI designer in Unity.",
    path: "/project/anito"
  },
  {
    title: "Thiana Guerra Photography",
    category: "Web",
    tags: "Web Developer - Layout - Wordpress",
    image: thiana,
    description: "A professional photography portfolio site built on WordPress. Designed and developed secondary pages with a focus on clean layout and seamless UX.",
    path: "https://thianaguerraphoto.com/"
  },
  {
    title: "Nature Spring Foundation",
    category: "Web",
    tags: "Web Developer/Designer - Wordpress",
    image: nsf,
    description: "A nonprofit foundation website on WordPress, featuring a responsive layout and structured content to communicate the organization's mission clearly.",
    path: "https://naturespringfoundation.org/"
  },
  {
    title: "Curious Music",
    category: "Web",
    tags: "Web Developer/Designer - Wordpress",
    image: curious,
    description: "A music discovery website built on WordPress with an editorial layout designed to spotlight artists and showcase new releases.",
    path: "https://curiousmusic333.com/"
  },
  {
    title: "It's Hotdog Time",
    category: "Web",
    tags: "Web Developer/Designer - Layout - Wordpress",
    image: itshotdogtime,
    description: "A food brand website built on WordPress with bold visuals and a playful layout that reflects the brand's energetic personality.",
    path: "https://itshotdogtime.ca/"
  },
  {
    title: "Cebu Travel Support",
    category: "Web",
    tags: "Web Developer/Designer - Layout - Wordpress",
    image: cebutravelsupport,
    description: "A travel website for Cebu, designed to showcase local attractions and provide useful information for Japanese tourists.",
    path: "https://cebutravelsupport.com/"
  },
  {
    title: "Whaloo",
    category: "Mobile",
    tags: "Mobile Front-End - UI/UX - Flutter",
    image: whaloo,
    description: "A Flutter mobile app with a clean, intuitive UI focused on smooth navigation and a polished cross-platform user experience.",
    path: "/project/whaloo"
  },
  {
    title: "RemGlove",
    category: "Mobile",
    tags: "Mobile Front-End - Thesis Project - Flutter",
    image: remgloves,
    description: "A thesis project bridging hardware and software — a smart glove with embedded sensors paired with a Flutter app for assistive gesture-based control.",
    path: "/project/remgloves"
  },
];

/* ─── Projects Pages ───────────────────────────────────────── */
/* ─── Know  Your Trash ─────────────────────────── */
export const projectData = {
  title: "Know Your Trash",
  subtitle: "Interactive Game Development",
  tags: ["2D Pixelated", "Deployed"],
  description:
    "A sorting game that teaches players to classify waste correctly through fun, fast-paced gameplay. Designed with bright, readable UI and progressive difficulty to keep players engaged while learning proper waste segregation habits.",
  meta: [
    { label: "Date", value: "February 2026" },
    { label: "Type", value: "Game App" },
    { label: "Role", value: "Designer" },
    { label: "Status", value: "Live" },
  ],
  technologies: [
    { name: "Unity", color: "#15141F" },
    { name: "C#", color: "#15141F" },
    { name: "Figma", color: "#15141F" },
    { name: "Aseprite", color: "#15141F" },
  ],
  mainImage: knowyourtrashmain,
  thumbnails: [
    knowyourtrashmain,
    knowyourtrash2,
    knowyourtrash3,
    knowyourtrash,
  ],
  github: "https://github.com/marjorie033",
  liveUrl: "https://settery.itch.io/know-your-trash",
};

/* ─── How To Swim Your Fish ─────────────────────────── */
export const projectData2 = {
  title: "How To Swim Your Fish",
  subtitle: "Interactive Game Development",
  tags: ["2D Pixelated", "Deployed"],
  description:
    "An underwater platformer built in Godot where players guide a fish through obstacle-filled levels. Crafted with pixel art environments, tight controls, and hand-designed stages that ramp up in challenge.",
  meta: [
    { label: "Date", value: "February 2026" },
    { label: "Type", value: "Game App" },
    { label: "Role", value: "Designer" },
    { label: "Status", value: "Live" },
  ],
  technologies: [
    { name: "Unity", color: "#15141F" },
    { name: "C#", color: "#15141F" },
    { name: "Figma", color: "#15141F" },
    { name: "Aseprite", color: "#15141F" },
  ],
  mainImage: howtoswimyourfish2,
  thumbnails: [
    howtoswimyourfish2,
    howtoswimyourfish3,
    howtoswimyourfish,
    howtoswimyourfish4,
  ],
  github: "https://github.com/marjorie033",
  liveUrl: "https://settery.itch.io/know-your-trash",
};

/* ─── 👻 Anito Page ─────────────────────────── */
export const projectData3 = {
  title: "Anito",
  subtitle: "Interactive Game Development",
  tags: ["2D Pixelated", "In Development"],
  description:
    "A Filipino mythology-inspired 2D action game where a mortal child navigates a world of spirits and ancient lore. Served as Lead Artist and UI/UX designer — responsible for character art, environments, and the overall visual direction in Unity.",
  meta: [
    { label: "Date", value: "August 2025" },
    { label: "Type", value: "Game App" },
    { label: "Role", value: "Designer" },
    { label: "Status", value: "Live" },
  ],
  technologies: [
    { name: "Unity", color: "#15141F" },
    { name: "C#", color: "#15141F" },
    { name: "Figma", color: "#15141F" },
    { name: "Aseprite", color: "#15141F" },
  ],
  mainImage: anito,
  thumbnails: [
    anito,
    anito2,
    anito3,
    anito4,
  ],
  github: "https://github.com/marjorie033",
  liveUrl: "https://settery.itch.io/know-your-trash",
};

/* ─── 👻 Whaloo Page ─────────────────────────── */
export const projectData4 = {
  title: "Whaloo",
  subtitle: "Mobile Productivity App Design & Development",
  tags: ["UI/UX Design", "Flutter", "Mobile Development"],
  description:
    "Designed and prototyped a mobile productivity application focused on improving students' study habits and time management. Developed an intuitive user interface, created the app's mascot and branding, and built reusable Flutter components to support efficient development and a consistent user experience.",
  meta: [
    { label: "Date", value: "February 2025" },
    { label: "Type", value: "Mobile App" },
    { label: "Role", value: "Frontend Dev" },
    { label: "Status", value: "Ongoing" },
  ],
  technologies: [
    { name: "Flutter", color: "#15141F" },
    { name: "Dart", color: "#15141F" },
    { name: "Figma", color: "#15141F" },
    { name: "Adobe Illustrator", color: "#15141F" },
  ],
  mainImage: whaloo,
  thumbnails: [
    whaloo,
    whaloo1,
    whaloo2,
    whaloo3,
  ],
  github: "https://github.com/settery7/whaloo",
  // liveUrl: "https://settery.itch.io/know-your-trash",
};


/* ─── 👻 Remgloves Page ─────────────────────────── */
export const projectData5 = {
  title: "RemGlove",
subtitle: "Assistive Gesture-Based Control System",
tags: ["Flutter", "Dart", "Assistive Technology"],
description:
  "A thesis project integrating a sensor-equipped smart glove with a Flutter mobile application for assistive gesture-based control. Developed the mobile front-end to interpret real-time sensor data and translate physical hand gestures into actionable on-screen commands.",
  meta: [
    { label: "Date", value: "August 2025" },
    { label: "Type", value: "Mobile App" },
    { label: "Role", value: "Frontend Dev" },
    { label: "Status", value: "Ongoing" },
  ],
  technologies: [
    { name: "Flutter", color: "#15141F" },
    { name: "Dart", color: "#15141F" },
    { name: "Figma", color: "#15141F" },
    { name: "Adobe Illustrator", color: "#15141F" },
  ],
  mainImage: rg1,
  thumbnails: [
    rg1,
    rg2,
    rg3,
    rg4,
    rg5,
    rg6,
    rg7,
    rg8,
  ],
  github: "https://github.com/marjorie033/RemGloves",
  // liveUrl: "https://settery.itch.io/know-your-trash",
};