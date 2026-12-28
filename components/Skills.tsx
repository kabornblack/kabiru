"use client";

import { motion } from "framer-motion";
import SkillStackShowcase, { type SkillCategory } from "./SkillStackShowcase";
import SectionHeading from "./SectionHeading";
import Container from "./Container";
import Connector, { StackedConnector } from "./Connector";
import { useReveal } from "./CodeWindow";

const skillCategories: SkillCategory[] = [
  {
    key: "frontend",
    label: "Frontend",
    title: "Frontend",
    subtitle: "Accessible, well-designed interfaces",
    description:
      "I build the screens people use, with React and TypeScript: cleanly organized, accessible, and fast enough to hold up in real use, not just in demos.",
    points: [
      "Responsive layouts for desktop, tablet and mobile",
      "Reusable interface components that catch mistakes early",
      "Accessibility, and the small details that make an interface feel right",
    ],
    items: [
      { name: "React", tier: "core" },
      {
        name: "TypeScript",
       
        tier: "core",
      },
      {
        name: "Next.js",
       
        tier: "core",
      },
      {
        name: "JavaScript",
       
        tier: "core",
      },
      {
        name: "Tailwind CSS",
       
        tier: "core",
      },
      {
        name: "Accessibility",
       
        tier: "core",
      },
      {
        name: "Component architecture",
       
        tier: "core",
      },
      {
        name: "HTML5",
       
        tier: "core",
      },
      {
        name: "CSS3",
       
        tier: "core",
      },
      {
        name: "SASS",
       
        tier: "core",
      },
      {
        name: "Bootstrap",
       
        tier: "additional",
      },
      {
        name: "Redux Toolkit",
       
        tier: "core",
      },
      {
        name: "Framer Motion",
       
        tier: "core",
      },
      {
        name: "Mobile-first UI",
       
        tier: "core",
      },
      {
        name: "Angular",
       
        tier: "additional",
      },
      {
        name: "Svelte",
       
        tier: "additional",
      },
    ],
  },
  {
    key: "backend",
    label: "Backend",
    title: "Backend",
    subtitle: "Secure services behind the product",
    description:
      "I design the behind-the-scenes services, sign-in systems and business rules that keep a product secure and ready for real users.",
    points: [
      "Designing the services that apps and websites talk to",
      "Sign-in, and controlling who can see and do what",
      "Turning business rules and routine tasks into automated workflows",
    ],
    items: [
      { name: "Node.js", tier: "core" },
      {
        name: "TypeScript",
       
        tier: "core",
      },
      {
        name: "Express.js",
       
        tier: "core",
      },
      {
        name: "REST API",
       
        tier: "core",
      },
      {
        name: "Supabase",
       
        tier: "core",
      },
      {
        name: "JWT Auth",
       
        tier: "core",
      },
      {
        name: "MongoDB",
       
        tier: "core",
      },
      {
        name: "PostgreSQL",
       
        tier: "core",
      },
      {
        name: "Docker",
       
        tier: "core",
      },
      {
        name: "Python",
       
        tier: "core",
      },
      {
        name: "FastAPI",
       
        tier: "core",
      },
      {
        name: "Clerk Auth",
       
        tier: "core",
      },
      {
        name: "File uploads",
       
        tier: "additional",
      },
      {
        name: "Webhooks",
       
        tier: "additional",
      },
    ],
  },
  {
    key: "database",
    label: "Database",
    title: "Database & Cloud",
    subtitle: "Storing data well and running it in the cloud",
    description:
      "I work with several kinds of databases, hosted backend platforms and cloud services, and I package apps so they deploy the same way every time.",
    points: [
      "Planning how data is organized in PostgreSQL, and querying it with SQL",
      "Hosted backend and file-storage services",
      "Packaging apps so they run the same everywhere (containers)",
    ],
    items: [
      {
        name: "PostgreSQL",
       
        tier: "core",
      },
      { name: "SQL", tier: "core" },
      {
        name: "Docker",
       
        tier: "core",
      },
      {
        name: "Cloudflare",
       
        tier: "core",
      },
      {
        name: "Firebase",
       
        tier: "core",
      },
      {
        name: "Prisma",
       
        tier: "core",
      },
      {
        name: "MySQL",
       
        tier: "additional",
      },
      {
        name: "MongoDB",
       
        tier: "additional",
      },
      {
        name: "Google Cloud",
       
        tier: "additional",
      },
    ],
  },
  {
    key: "ai",
    label: "AI",
    title: "AI & Automation",
    subtitle: "Engineering with AI, and automating routine work",
    description:
      "I use AI at every stage (planning, building, debugging, documenting and reviewing) while the important technical decisions stay with people.",
    points: [
      "Using AI to plan and build",
      "Organized workflows where several AI agents work on a task together",
      "Automating routine work, fixing bugs and writing documentation",
    ],
    items: [
      {
        name: "OpenAI",
       
        tier: "core",
      },
      {
        name: "Claude AI",
       
        tier: "core",
      },
      {
        name: "AI-assisted development",
       
        tier: "core",
      },
      {
        name: "Agentic workflows",
       
        tier: "core",
      },
      {
        name: "Prompt engineering",
       
        tier: "core",
      },
      {
        name: "Workflow automation",
       
        tier: "core",
      },
      {
        name: "Python",
       
        tier: "core",
      },
      {
        name: "Gemini AI",
       
        tier: "additional",
      },
    ],
  },
  {
    key: "web3",
    label: "Web3",
    title: "Web3",
    subtitle: "Solana products where a crypto wallet is the login",
    description:
      "I build Web3 products around wallet sign-in and on-chain loyalty rewards, designed to scale, mostly on Solana.",
    points: [
      "Signing in securely with a crypto wallet",
      "Connecting web pages to blockchain networks",
      "Designing the structure of decentralized apps",
    ],
    items: [
      {
        name: "Solana",
       
        tier: "core",
      },
      {
        name: "React",
       
        tier: "core",
      },
      {
        name: "Next.js",
       
        tier: "core",
      },
      {
        name: "Web3 Auth",
       
        tier: "core",
      },
      {
        name: "Ethereum",
       
        tier: "additional",
      },
      {
        name: "web3.js",
       
        tier: "additional",
      },
      {
        name: "Solidity",
       
        tier: "additional",
      },
      {
        name: "Alchemy",
       
        tier: "additional",
      },
      {
        name: "Hardhat",
       
        tier: "additional",
      },
      {
        name: "IPFS",
       
        tier: "additional",
      },
    ],
  },
  {
    key: "tools",
    label: "Tools",
    title: "Tools & Workflow",
    subtitle: "Shipping work and collaborating well",
    description:
      "I use modern tools and team practices to take a feature from planning through building, review and release, and keep improving it afterwards.",
    points: [
      "Working together with Git, including code reviews",
      "Automatic testing and release of every change (CI/CD)",
      "Documentation, and delivering across design, product and engineering teams",
    ],
    items: [
      { name: "Git", tier: "core" },
      {
        name: "GitHub",
       
        tier: "core",
      },
      {
        name: "Postman",
       
        tier: "core",
      },
      {
        name: "GitHub Actions",
       
        tier: "core",
      },
      {
        name: "Docker",
       
        tier: "core",
      },
      {
        name: "Figma",
       
        tier: "core",
      },
      {
        name: "Vercel",
       
        tier: "core",
      },
      {
        name: "Render",
       
        tier: "core",
      },
      {
        name: "Code Reviews",
       
        tier: "core",
      },
      {
        name: "CI/CD",
       
        tier: "core",
      },
      {
        name: "Technical Documentation",
       
        tier: "additional",
      },
      {
        name: "Agile Delivery",
       
        tier: "additional",
      },
      {
        name: "Product Collaboration",
       
        tier: "additional",
      },
      {
        name: "Sanity",
       
        tier: "additional",
      },
      {
        name: "Stripe",
       
        tier: "additional",
      },
      {
        name: "Google Analytics",
       
        tier: "additional",
      },
    ],
  },
];

export default function Skills() {
  const reveal = useReveal();

  return (
    <section id="skills" aria-labelledby="skills-heading" className="section">
      <SectionHeading
        text="Skills"
        headingId="skills-heading"
      />
      <Container className="section-body">
        <div className="grid grid-cols-1 lg:grid-cols-[minmax(0,3fr)_minmax(0,2fr)] lg:items-center lg:gap-x-[var(--gap)]">
          {/* Top-aligned, a little below the panel's top edge. */}
          <motion.div
            className="lg:col-start-2 lg:row-start-1 lg:self-start"
            {...reveal(0)}
          >
            <p className="display-lede">
              <span className="block text-[var(--gold)]">Core strengths</span>
              <span className="relative block text-[var(--text-primary)]">
                and working knowledge.
                {/* Main panel → headline, centred on the white line's first
                    row; starts ~14px inside the box because the tilt pulls the
                    panel's visible right edge inward. */}
                <Connector
                  variant="horizontal"
                  length={40}
                  ghostFrom="end"
                  className="lede-connector lede-connector--card-first absolute top-[var(--lede-row-center)] right-full -translate-y-1/2"
                />
              </span>
            </p>
            <p className="body-copy mt-3 max-w-md">
              Across frontend, backend, database &amp; cloud, AI &amp;
              automation, Web3, and tools &amp; workflow.
            </p>
          </motion.div>

          <StackedConnector />

          <div className="lg:col-start-1 lg:row-start-1">
            <SkillStackShowcase categories={skillCategories} />
          </div>
        </div>
      </Container>
    </section>
  );
}
