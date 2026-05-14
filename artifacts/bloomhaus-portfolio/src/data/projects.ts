export interface Project {
  id: number;
  name: string;
  tagline: string;
  platform: string;
  color: string;
  image: string;
}

export const projects: Project[] = [
  {
    id: 1,
    name: "GrocerAI",
    tagline: "Smart meal planning that makes grocery shopping a seamless experience.",
    platform: "Mobile",
    color: "#BEFF6E",
    image: "/images/project-1.png",
  },
  {
    id: 2,
    name: "Bloom",
    tagline: "Virtual staging & listing photo enhancer.",
    platform: "Mobile",
    color: "#C9A6FF",
    image: "/images/project-2.png",
  },
  {
    id: 3,
    name: "VIZI",
    tagline: "The most analog (but digital) collage & vision board builder.",
    platform: "Mobile",
    color: "#FFB3D1",
    image: "/images/project-3.png",
  },
  {
    id: 4,
    name: "HypeLink",
    tagline: "More than just a link-in-bio builder.",
    platform: "Web + Mobile",
    color: "#A6D8FF",
    image: "/images/project-4.png",
  },
  {
    id: 5,
    name: "LoomaAgent",
    tagline: "Conversational dashboard builder, insight analyst, and AI agent.",
    platform: "Web",
    color: "#C9A6FF",
    image: "/images/project-5.png",
  },
  {
    id: 6,
    name: "QUE",
    tagline: "Your guide for finding vibey hangouts, to-die-for eats, exclusive lounges and favored food trucks.",
    platform: "Mobile",
    color: "#FFB3D1",
    image: "/images/project-6.png",
  },
  {
    id: 7,
    name: "ASL Live",
    tagline: "Learn American Sign Language through guided lessons.",
    platform: "Mobile",
    color: "#A6D8FF",
    image: "/images/project-7.png",
  },
  {
    id: 8,
    name: "CurbVision",
    tagline: "Simplify door-to-door remodel sales with AI-remodel previews & contact form.",
    platform: "Web",
    color: "#BEFF6E",
    image: "/images/project-8.png",
  },
  {
    id: 9,
    name: "HypeSync",
    tagline: "Skip complicated bluetooth pairing and simply share audio & video between devices.",
    platform: "Mobile",
    color: "#A6D8FF",
    image: "/images/project-9.png",
  },
  {
    id: 10,
    name: "Feedly",
    tagline: "Multi-profile management / Algorithm vault.",
    platform: "Mobile",
    color: "#C9A6FF",
    image: "/images/project-10.png",
  },
  {
    id: 11,
    name: "ChatLingual",
    tagline: "Conversational language learning by actually speaking.",
    platform: "Mobile",
    color: "#FFB3D1",
    image: "/images/project-11.png",
  },
  {
    id: 12,
    name: "Fractal",
    tagline: "Smart time-block task assistant.",
    platform: "Mobile + Web",
    color: "#BEFF6E",
    image: "/images/project-12.png",
  },
];
