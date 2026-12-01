"use client";

import Image from "next/image";
import type { Project } from "./data/projectData";
import { CodeWindow, HostPill } from "./CodeWindow";
import ScrambleText from "./ScrambleText";
import useCardTilt from "./useCardTilt";

type ProjectCardProps = {
  project: Project;
  /** Load the screenshot eagerly (only the first cards above the fold). */
  eager?: boolean;
};

/* Four cards per row from lg up, two from md, full width below. */
const IMAGE_SIZES =
  "(min-width: 1280px) 230px, (min-width: 1024px) calc(25vw - 80px), (min-width: 768px) calc(50vw - 110px), calc(100vw - 96px)";

export default function ProjectCard({ project, eager = false }: ProjectCardProps) {
  const { cellRef, tiltRef } = useCardTilt();

  return (
    <div ref={cellRef} className="project-cell h-full">
      <div ref={tiltRef} className="project-tilt h-full">
        <CodeWindow
          title={<HostPill url={project.liveUrl} />}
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
            <span aria-hidden="true" className="project-light" />
            {/* Mouse and keyboard only; hidden on coarse pointers. A sibling
                of the Live and Code buttons, never a wrapper around them. */}
            {project.liveUrl && (
              <a
                href={project.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`View ${project.title} live site (opens in a new tab)`}
                className="project-view-link focus-ring"
              >
                <span className="project-view-pill font-sans">View project</span>
              </a>
            )}
          </div>

          <h2 className="font-display text-[clamp(18px,1.3vw,22px)] leading-none text-[var(--text-primary)]">
            {project.title}
          </h2>
          <p className="line-clamp-2 font-sans text-[13px] leading-[1.45] text-[var(--text-muted)]">
            {project.description}
          </p>

          <ul aria-label="Tech stack" className="flex flex-wrap gap-[5px]">
            {project.tags.map((tag) => (
              <li key={tag} className="project-chip">
                {tag}
              </li>
            ))}
          </ul>

          {/* pt-0.5 tops the 8px body gap up to 10px. */}
          <div className="mt-auto flex flex-wrap gap-3 pt-0.5 font-sans">
            {project.liveUrl && (
              <a
                href={project.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="focus-ring hit-target btn-primary"
              >
                <ScrambleText text="Live" />
                <span className="sr-only"> {project.title} (opens in a new tab)</span>
              </a>
            )}
            {project.githubUrl && (
              <a
                href={project.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="focus-ring hit-target btn-secondary"
              >
                <ScrambleText text="Code" />
                <span className="sr-only"> {project.title} (opens in a new tab)</span>
              </a>
            )}
          </div>
        </CodeWindow>
      </div>
    </div>
  );
}
