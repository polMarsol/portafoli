"use client";

import Image from "next/image";
import { ExternalLink, FileText, Lock } from "lucide-react";
import { useLanguage } from "@/contexts/LanguageContext";
import { GithubIcon } from "@/components/icons/SocialIcons";
import { projects, type Project } from "@/data/projects";
import StickySection from "./StickySection";

const linkClass = "flex min-h-[44px] items-center gap-1.5 text-xs font-mono transition-opacity hover:opacity-60";

function ProjectCard({ project, index }: { project: Project; index: number }) {
  const { d } = useLanguage();
  const copy = d.projects.items[project.id];
  const titleId = `project-${project.id}`;

  return (
    <article className="project-card flex flex-col" aria-labelledby={titleId}>
      <div
        className="relative mb-5 aspect-[4/3] overflow-hidden"
        style={{ backgroundColor: "var(--border-dark)" }}
        data-reveal="media"
      >
        <div className="project-img relative h-full w-full">
          <Image
            src={project.image}
            alt={copy.image_alt}
            fill
            sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
            className="object-cover"
            draggable={false}
          />
          <div
            aria-hidden="true"
            className="absolute inset-0"
            style={{
              background:
                "linear-gradient(180deg, rgba(12,12,11,0.06) 0%, rgba(12,12,11,0.14) 55%, rgba(12,12,11,0.45) 100%)",
            }}
          />
          <span
            className="absolute bottom-3 right-3 bg-black/40 px-1.5 py-0.5 font-mono text-[10px] uppercase tracking-[0.2em]"
            style={{ color: "rgba(245,245,243,0.9)" }}
          >
            {project.imageKind === "real"
              ? d.projects.real_photo
              : project.imageKind === "screenshot"
                ? d.projects.screenshot
                : d.projects.illustrative_photo}
          </span>
        </div>
        <div
          aria-hidden="true"
          className="project-overlay absolute inset-0 flex items-end p-5"
          style={{ backgroundColor: "rgba(12,12,11,0.6)" }}
        >
          <span
            className="border px-2 py-0.5 text-xs font-mono"
            style={{ borderColor: "var(--border-dark)", color: "var(--dark-text)" }}
          >
            {copy.context}
          </span>
        </div>
      </div>

      <div className="mb-3 flex items-center gap-3" data-reveal>
        <span aria-hidden="true" className="font-mono text-xs" style={{ color: "var(--muted-on-dark)" }}>
          {String(index + 1).padStart(2, "0")}
        </span>
        {project.featured && (
          <span
            className="border px-2 py-0.5 text-xs font-mono uppercase"
            style={{ borderColor: "var(--border-dark)", color: "var(--muted-on-dark)" }}
          >
            {d.projects.featured}
          </span>
        )}
      </div>

      <h3
        id={titleId}
        className="mb-1 font-display leading-tight"
        style={{ fontSize: "clamp(1.6rem, 3vw, 2.4rem)", color: "var(--dark-text)" }}
        data-reveal="title"
      >
        {copy.title}
      </h3>

      {/* Context is otherwise only visible on hover; keep it available to everyone. */}
      <p className="mb-3 font-mono text-xs" style={{ color: "var(--muted-on-dark)" }} data-reveal>
        {copy.context}
      </p>

      <p className="mb-4 flex-1 text-sm leading-relaxed" style={{ color: "var(--muted-on-dark)" }} data-reveal>
        {copy.description}
      </p>

      <ul className="mb-5 flex flex-wrap gap-2" data-reveal>
        {project.tags.map((tag) => (
          <li
            key={tag}
            className="border px-2 py-0.5 text-xs font-mono"
            style={{ borderColor: "var(--border-dark)", color: "var(--muted-on-dark)" }}
          >
            {tag}
          </li>
        ))}
      </ul>

      <div
        className="flex flex-wrap items-center gap-x-5 border-t pt-2"
        style={{ borderColor: "var(--border-dark)" }}
        data-reveal
      >
        {project.demo && (
          <a href={project.demo} target="_blank" rel="noopener noreferrer" className={linkClass} style={{ color: "var(--dark-text)" }}>
            <ExternalLink size={11} aria-hidden="true" /> {d.projects.view_demo}
            <span className="sr-only">
              — {copy.title} {d.a11y.new_tab}
            </span>
          </a>
        )}
        {project.thesis && (
          <a href={project.thesis} target="_blank" rel="noopener noreferrer" className={linkClass} style={{ color: "var(--dark-text)" }}>
            <FileText size={11} aria-hidden="true" /> {d.projects.view_thesis}
            <span className="sr-only">{d.a11y.new_tab}</span>
          </a>
        )}
        {project.repo ? (
          <a href={project.repo} target="_blank" rel="noopener noreferrer" className={linkClass} style={{ color: "var(--dark-text)" }}>
            <GithubIcon size={11} /> {d.projects.view_code}
            <span className="sr-only">
              — {copy.title} {d.a11y.new_tab}
            </span>
          </a>
        ) : (
          <span className="flex min-h-[44px] items-center gap-1.5 text-xs font-mono" style={{ color: "var(--muted-on-dark)" }}>
            <Lock size={11} aria-hidden="true" />
            {project.privateReason === "internship" ? d.projects.private_internship : d.projects.private_repo}
          </span>
        )}
      </div>
    </article>
  );
}

export default function Projects() {
  const { d } = useLanguage();

  return (
    <StickySection id="projects" number="03" title={d.projects.title} dark titleHold="md">
      <div className="grid max-w-6xl gap-x-10 gap-y-16 sm:grid-cols-2 lg:grid-cols-3">
        {projects.map((project, index) => (
          <ProjectCard key={project.id} project={project} index={index} />
        ))}
      </div>
    </StickySection>
  );
}
