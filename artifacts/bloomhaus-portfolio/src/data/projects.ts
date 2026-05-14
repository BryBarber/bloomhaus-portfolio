export interface TimelineItem {
  date: string;
  title: string;
  description: string;
}

export interface StatItem {
  value: string;
  label: string;
}

export interface FaqItem {
  question: string;
  answer: string;
}

export interface Testimonial {
  quote: string;
  author: string;
  title: string;
}

export interface Project {
  id: number;
  name: string;
  tagline: string;
  platform: string;
  color: string;
  image: string;
  year?: string;
  role?: string[];
  overview?: string;
  challenge?: string;
  solution?: string;
  stats?: StatItem[];
  timeline?: TimelineItem[];
  techStack?: string[];
  faq?: FaqItem[];
  testimonial?: Testimonial;
  gallery?: string[];
}

export const projects: Project[] = [
  {
    id: 1,
    name: "GrocerAI",
    tagline: "Smart meal planning that makes grocery shopping a seamless experience.",
    platform: "Mobile",
    color: "#BEFF6E",
    image: "/images/project-1.png",
    year: "2024",
    role: ["Product Design", "iOS Development", "AI Integration"],
    overview:
      "GrocerAI reimagines the weekly grocery run by weaving together AI-powered meal planning, a live pantry tracker, and one-tap store routing into a single elegant experience. We built this for the family that's tired of forgetting oat milk and ending up with three jars of tahini.",
    challenge:
      "Grocery apps have tried and failed for years because they treat shopping as a logistics problem. Users don't want another checklist — they want to feel in control without thinking too hard. The challenge was to make intelligence feel invisible.",
    solution:
      "We designed GrocerAI around a 'pantry brain' concept — a persistent understanding of what you have, what you're low on, and what you love to cook. The AI doesn't suggest meals in a vacuum; it works backward from your fridge. The result is a planning flow that takes under 90 seconds.",
    stats: [
      { value: "24K+", label: "Active users" },
      { value: "4.9★", label: "App Store rating" },
      { value: "6 wks", label: "Concept to launch" },
      { value: "3×", label: "Repeat weekly usage" },
    ],
    timeline: [
      {
        date: "Jan 2024",
        title: "Discovery & Research",
        description:
          "Conducted 18 user interviews with families and meal-prep enthusiasts to identify the biggest pain points in weekly grocery planning.",
      },
      {
        date: "Feb 2024",
        title: "Concept & Architecture",
        description:
          "Defined the 'pantry brain' model and mapped the core AI pipeline from ingredient data to meal suggestion ranking.",
      },
      {
        date: "Mar 2024",
        title: "Design & Prototype",
        description:
          "Built a high-fidelity Figma prototype across 40+ screens. Ran two rounds of usability testing before writing a single line of code.",
      },
      {
        date: "Apr–May 2024",
        title: "Development & QA",
        description:
          "Shipped in React Native with a custom Node.js backend. Integrated OpenAI for recipe generation and built a real-time pantry sync layer.",
      },
      {
        date: "Jun 2024",
        title: "Launch",
        description:
          "Soft-launched on the App Store to a waitlist of 2,400. Hit 10K downloads within the first 3 weeks organically.",
      },
    ],
    techStack: ["React Native", "TypeScript", "Node.js", "OpenAI API", "Firebase", "Expo"],
    faq: [
      {
        question: "How long did the project take from start to launch?",
        answer:
          "Six weeks from first discovery call to App Store approval. We moved fast by front-loading user research and making decisions early — the design was locked before development started.",
      },
      {
        question: "How does the AI meal planning actually work?",
        answer:
          "We use a fine-tuned prompt pipeline on top of GPT-4 that factors in pantry inventory, dietary preferences, and recent meal history. Suggestions are ranked by ingredient overlap to minimize waste.",
      },
      {
        question: "What was the biggest unexpected challenge?",
        answer:
          "Pantry syncing. Users add items in wildly inconsistent ways ('2% milk' vs 'milk (low fat)' vs 'dairy') — we built a lightweight normalization layer to unify these into a canonical ingredient graph.",
      },
    ],
    testimonial: {
      quote:
        "We handed them a half-baked idea and they handed us back a product our users can't stop talking about. The speed without sacrificing craft is unreal.",
      author: "Marcus L.",
      title: "Co-founder, GrocerAI",
    },
    gallery: ["/images/project-1.png", "/images/project-1.png"],
  },
  {
    id: 2,
    name: "Bloom",
    tagline: "Virtual staging & listing photo enhancer.",
    platform: "Mobile",
    color: "#C9A6FF",
    image: "/images/project-2.png",
    year: "2023",
    role: ["Product Design", "iOS Development", "AI/ML Integration"],
    overview:
      "Bloom gives real estate agents and homeowners the ability to virtually stage any room in seconds using AI. Upload a photo, select a style, and get a professionally staged render — no furniture rental, no photographer, no waiting.",
    stats: [
      { value: "8K+", label: "Listings enhanced" },
      { value: "4.7★", label: "App Store rating" },
      { value: "40%", label: "Faster listing prep" },
    ],
    techStack: ["React Native", "Swift", "Python", "Stable Diffusion", "AWS Lambda"],
  },
  {
    id: 3,
    name: "VIZI",
    tagline: "The most analog (but digital) collage & vision board builder.",
    platform: "Mobile",
    color: "#FFB3D1",
    image: "/images/project-3.png",
    year: "2023",
    role: ["Product Design", "iOS & Android", "Animation"],
    overview:
      "VIZI is a vision board and collage tool that feels like tearing pages from a magazine — tactile, expressive, and deeply personal. We obsessed over the physics of dragging and layering elements so the digital experience mirrors the analog pleasure of cutting and pasting.",
    stats: [
      { value: "30K+", label: "Boards created" },
      { value: "4.8★", label: "App Store rating" },
      { value: "22min", label: "Avg session length" },
    ],
    techStack: ["React Native", "Reanimated 3", "Skia", "TypeScript", "Cloudinary"],
    gallery: ["/images/project-3.png", "/images/project-3.png"],
  },
  {
    id: 4,
    name: "HypeLink",
    tagline: "More than just a link-in-bio builder.",
    platform: "Web + Mobile",
    color: "#A6D8FF",
    image: "/images/project-4.png",
    year: "2024",
    role: ["Full-Stack Development", "Product Design", "Analytics"],
    overview:
      "HypeLink is a creator tool that transforms the standard link-in-bio page into a fully branded micro-site with built-in analytics, storefronts, and media embeds. We built it for creators who want their link page to work as hard as they do.",
    stats: [
      { value: "15K+", label: "Active creators" },
      { value: "2.1M", label: "Monthly link clicks" },
      { value: "60%", label: "Higher CTR vs competitors" },
    ],
    techStack: ["Next.js", "TypeScript", "Prisma", "PostgreSQL", "Vercel", "Stripe"],
    testimonial: {
      quote:
        "HypeLink replaced three other tools I was paying for. The analytics alone are worth it.",
      author: "Destiny R.",
      title: "Content Creator, 280K followers",
    },
  },
  {
    id: 5,
    name: "LoomaAgent",
    tagline: "Conversational dashboard builder, insight analyst, and AI agent.",
    platform: "Web",
    color: "#C9A6FF",
    image: "/images/project-5.png",
    year: "2024",
    role: ["Product Design", "Front-End Engineering", "AI Integration"],
    overview:
      "LoomaAgent lets non-technical teams build live data dashboards by having a conversation. Describe what you want to see, and the AI scaffolds the charts, pulls from connected data sources, and auto-refreshes on a schedule.",
    challenge:
      "Business intelligence tools are powerful but notoriously hard to learn. The average Tableau onboarding takes 3+ days. We needed to compress that into a natural-language conversation.",
    solution:
      "We designed a chat-first interface where the AI is the primary builder and the canvas is the output. Users never touch a config panel — they describe what they want, review a preview, and confirm. Iteration happens in plain English.",
    stats: [
      { value: "5min", label: "Avg dashboard build time" },
      { value: "98%", label: "Query success rate" },
      { value: "12×", label: "Faster than traditional BI" },
    ],
    techStack: ["React", "TypeScript", "LangChain", "OpenAI", "D3.js", "Supabase"],
  },
  {
    id: 6,
    name: "QUE",
    tagline: "Your guide for finding vibey hangouts, to-die-for eats, exclusive lounges and favored food trucks.",
    platform: "Mobile",
    color: "#FFB3D1",
    image: "/images/project-6.png",
    year: "2023",
    role: ["Product Design", "iOS Development", "Data & Recommendations"],
    overview:
      "QUE is the discovery app for people who refuse to go somewhere basic. Curated by real tastemakers and filtered by vibe — not Yelp stars — it surfaces the spots that feel right for tonight.",
    stats: [
      { value: "500+", label: "Curated venues" },
      { value: "18K+", label: "App installs" },
      { value: "4.6★", label: "App Store rating" },
    ],
    techStack: ["React Native", "TypeScript", "Node.js", "MongoDB", "Google Maps API"],
  },
  {
    id: 7,
    name: "ASL Live",
    tagline: "Learn American Sign Language through guided lessons.",
    platform: "Mobile",
    color: "#A6D8FF",
    image: "/images/project-7.png",
    year: "2023",
    role: ["Product Design", "iOS Development", "Computer Vision"],
    overview:
      "ASL Live uses the device camera to give real-time feedback on hand signs as you learn them. Forget watching videos and guessing if you did it right — ASL Live tells you instantly, making practice feel like a conversation.",
    stats: [
      { value: "92%", label: "Sign recognition accuracy" },
      { value: "11K+", label: "Active learners" },
      { value: "5★", label: "Accessibility rating" },
    ],
    techStack: ["React Native", "MediaPipe", "TensorFlow Lite", "TypeScript", "Firebase"],
  },
  {
    id: 8,
    name: "CurbVision",
    tagline: "Simplify door-to-door remodel sales with AI-remodel previews & contact form.",
    platform: "Web",
    color: "#BEFF6E",
    image: "/images/project-8.png",
    year: "2024",
    role: ["Product Design", "Front-End Engineering", "AI Integration"],
    overview:
      "CurbVision arms remodeling sales reps with an AI tool that takes a photo of a customer's home and renders what it would look like after the project is complete — on the doorstep, in real time. Close rates went up. Objections went down.",
    stats: [
      { value: "3×", label: "Increase in close rate" },
      { value: "15sec", label: "Render time" },
      { value: "200+", label: "Sales reps onboarded" },
    ],
    timeline: [
      {
        date: "Q1 2024",
        title: "Client Brief & Discovery",
        description:
          "Worked with the client to map out the door-to-door sales flow and identify where visual proof would have the biggest impact on conversion.",
      },
      {
        date: "Q1 2024",
        title: "AI Model Selection & Testing",
        description:
          "Evaluated 4 image generation pipelines for speed and realism before settling on a fine-tuned inpainting model optimized for architectural renders.",
      },
      {
        date: "Q2 2024",
        title: "Web App Development",
        description:
          "Built a mobile-responsive web app that reps can open on-site. Camera capture, AI render, and contact form all within 30 seconds.",
      },
      {
        date: "Q2 2024",
        title: "Pilot & Rollout",
        description:
          "Piloted with 20 reps across two regions. After 3× close rate improvement, expanded to full 200-rep team within 6 weeks.",
      },
    ],
    techStack: ["Next.js", "TypeScript", "Replicate API", "AWS S3", "Vercel"],
  },
  {
    id: 9,
    name: "HypeSync",
    tagline: "Skip complicated bluetooth pairing and simply share audio & video between devices.",
    platform: "Mobile",
    color: "#A6D8FF",
    image: "/images/project-9.png",
    year: "2023",
    role: ["Product Design", "iOS & Android", "Real-Time Networking"],
    overview:
      "HypeSync solves the party problem: you want the same audio playing on every device in the room without Bluetooth headaches. Open the app on any device, join a room by proximity, and you're synced — no accounts, no pairing, no lag.",
    stats: [
      { value: "<50ms", label: "Sync latency" },
      { value: "8 devices", label: "Simultaneous sync" },
      { value: "4.8★", label: "App Store rating" },
    ],
    techStack: ["React Native", "WebRTC", "TypeScript", "Node.js", "Redis"],
  },
  {
    id: 10,
    name: "Feedly",
    tagline: "Multi-profile management / Algorithm vault.",
    platform: "Mobile",
    color: "#C9A6FF",
    image: "/images/project-10.png",
    year: "2024",
    role: ["Product Design", "iOS Development", "Algorithm Design"],
    overview:
      "Feedly lets you manage multiple social identities from one place and — more importantly — vault the algorithm states of each profile so you can restore the exact content feed you had before you went down a rabbit hole.",
    stats: [
      { value: "6", label: "Platforms supported" },
      { value: "20K+", label: "Profiles managed" },
      { value: "78%", label: "Users report less doom-scrolling" },
    ],
    techStack: ["React Native", "TypeScript", "OAuth2", "PostgreSQL", "Node.js"],
  },
  {
    id: 11,
    name: "ChatLingual",
    tagline: "Conversational language learning by actually speaking.",
    platform: "Mobile",
    color: "#FFB3D1",
    image: "/images/project-11.png",
    year: "2024",
    role: ["Product Design", "iOS Development", "AI/NLP"],
    overview:
      "ChatLingual replaces drills with real conversations. You pick a scenario — a coffee shop, a job interview, a first date — and speak your way through it with an AI conversation partner who corrects, encourages, and adapts to your level.",
    stats: [
      { value: "14 langs", label: "Supported languages" },
      { value: "4.9★", label: "App Store rating" },
      { value: "3×", label: "Faster fluency vs flashcards" },
    ],
    techStack: ["React Native", "TypeScript", "Whisper API", "GPT-4", "Expo", "Firebase"],
    faq: [
      {
        question: "What languages does it support?",
        answer:
          "ChatLingual currently supports 14 languages including Spanish, French, Mandarin, Japanese, Portuguese, German, Italian, Arabic, Korean, Hindi, Russian, Dutch, Polish, and Turkish. More are added quarterly.",
      },
      {
        question: "How does it know my level?",
        answer:
          "The first conversation is a natural-language level assessment. The AI asks open-ended questions and evaluates vocabulary range, grammar accuracy, and fluency to place you on a CEFR scale. It re-assesses silently every 5 sessions.",
      },
      {
        question: "Can I practice specific scenarios?",
        answer:
          "Yes — Scenario Mode lets you choose from 80+ real-world situations across travel, business, dating, shopping, and daily life. You can also describe a custom scenario and the AI will generate it on the fly.",
      },
    ],
  },
  {
    id: 12,
    name: "Fractal",
    tagline: "Smart time-block task assistant.",
    platform: "Mobile + Web",
    color: "#BEFF6E",
    image: "/images/project-12.png",
    year: "2024",
    role: ["Product Design", "React Native", "Web App", "AI Integration"],
    overview:
      "Fractal is a calendar-first task manager that uses AI to schedule your to-do list for you. Add tasks in plain language, tell it your energy levels and hard commitments, and Fractal fills your week with blocks that actually match how you work.",
    stats: [
      { value: "85%", label: "Tasks completed on time" },
      { value: "3.2hrs", label: "Avg time saved per week" },
      { value: "19K+", label: "Active users" },
    ],
    techStack: [
      "React Native",
      "Next.js",
      "TypeScript",
      "OpenAI",
      "Google Calendar API",
      "Supabase",
    ],
  },
];
