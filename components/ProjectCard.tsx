"use client";

import Image from "next/image";
import { FaGithub } from "react-icons/fa";
import type { Project } from "./data/projectData";
import { CodeWindow, HostPill } from "./CodeWindow";
import Pin3D from "./Pin3D";

type ProjectCardProps = {
  project: Project;
  /** Load the screenshot eagerly (only the first cards above the fold). */
  eager?: boolean;
};

/* Four cards per row from lg up, two from md, full width below. */
const IMAGE_SIZES =
  "(min-width: 1280px) 230px, (min-width: 1024px) calc(25vw - 80px), (min-width: 768px) calc(50vw - 110px), calc(100vw - 96px)";

/**
 * One link per card. The title is the real link; its ::after stretches over
 * the whole card (see .project-link), so the card is clickable without an
 * anchor wrapped around other content. The source link sits above that
 * overlay (.project-source) and is the card's only other control.
 */
export default function ProjectCard({ project, eager = false }: ProjectCardProps) {
  return (
    <Pin3D label={project.title} className="h-full">
      <div className="project-tilt h-full">
        <CodeWindow
          title={
            <>
              <HostPill url={project.liveUrl} />
              {project.githubUrl && (
                <a
                  href={project.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`${project.title} source on GitHub (opens in a new tab)`}
                  className="project-source focus-ring hit-target"
                >
                  <FaGithub className="h-4 w-4" aria-hidden="true" />
                </a>
              )}
            </>
          }
          className="project-card flex h-full flex-col"
          bodyClassName="flex flex-1 flex-col gap-2"
        >
          <div className="project-card-media relative aspect-[16/10] overflow-hidden rounded-[var(--radius-sm)] bg-[var(--ink-900)]">
            <Image
              src={project.image}
              alt={`${project.title} project screenshot`}
              fill
              loading={eager ? "eager" : "lazy"}
              sizes={IMAGE_SIZES}
              className="object-cover object-top"
            />
            {/* Visual cue only: the link is the title. */}
            <span aria-hidden="true" className="project-open-marker">
              <svg
                viewBox="0 0 12 12"
                width="22"
                height="22"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.2"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <path d="M3.5 8.5l5-5M4 3.5h4.5V8" />
              </svg>
            </span>
            <span aria-hidden="true" className="project-arrow">
              <svg
                viewBox="0 0 12 12"
                width="12"
                height="12"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.6"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <path d="M3.5 8.5l5-5M4 3.5h4.5V8" />
              </svg>
            </span>
          </div>

          <h2 className="font-display text-[clamp(18px,1.3vw,22px)] leading-none text-[var(--text-primary)]">
            <a
              href={project.liveUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="project-link"
            >
              {project.title}
              <span className="sr-only"> (opens in a new tab)</span>
            </a>
          </h2>
          <p className="line-clamp-2 font-sans text-[13px] leading-[1.45] text-[var(--text-muted)]">
            {project.description}
          </p>

          {/* Pinned to the bottom, so a row of cards ends on one line. */}
          <ul aria-label="Tech stack" className="mt-auto flex flex-wrap gap-[5px]">
            {project.tags.map((tag) => (
              <li key={tag} className="project-chip">
                {tag}
              </li>
            ))}
          </ul>
        </CodeWindow>
      </div>
    </Pin3D>
  );
}
