"use client";

import { useState } from "react";
import { Project } from "@/types";
import { ChevronLeft, ChevronRight, ExternalLink } from "lucide-react";
import Image from "next/image";
import { TECH_ICON_MAP } from "@/data/skillIcons";
import { getImagePath } from "@/utils/basePath";

function GithubIcon({ size = 16 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor">
      <path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z" />
    </svg>
  );
}

function YoutubeIcon({ size = 16 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor">
      <path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z" />
    </svg>
  );
}

interface ProjectCardProps {
  project: Project;
  featuredHighlight?: boolean;
}

export default function ProjectCard({
  project,
  featuredHighlight = false,
}: ProjectCardProps) {
  const gallery =
    project.coverImages && project.coverImages.length > 0
      ? project.coverImages
      : project.coverImage
        ? [project.coverImage]
        : [];
  const [activeIndex, setActiveIndex] = useState(0);
  const hasGallery = gallery.length > 1;
  const activeImage = gallery[activeIndex] ?? null;

  const handlePrev = () => {
    setActiveIndex((prev) => (prev === 0 ? gallery.length - 1 : prev - 1));
  };

  const handleNext = () => {
    setActiveIndex((prev) => (prev === gallery.length - 1 ? 0 : prev + 1));
  };

  const statusClass =
    project.status === "DEPLOYED"
      ? "status-deployed"
      : project.status === "DEVELOPED"
        ? "status-developed"
        : project.status === "WIP"
          ? "status-wip"
          : "status-archived";

  const statusLabel =
    project.status === "DEPLOYED"
      ? "DEPLOYED"
      : project.status === "DEVELOPED"
        ? "DEVELOPED"
        : project.status === "WIP"
          ? "IN PROGRESS"
          : "RESEARCH";

  const bannerClass = featuredHighlight
    ? "project-banner project-banner-featured"
    : "project-banner";

  return (
    <div
      className={`project-card group${featuredHighlight ? " project-card-featured" : ""}`}
    >
      {/* ── Banner / Thumbnail ── */}
      <div className={bannerClass}>
        {activeImage ? (
          project.ambientBackdrop ? (
            <>
              {/* Ambient blurred backdrop fills edge space with zero dead bars */}
              <Image
                src={getImagePath(activeImage)}
                alt=""
                aria-hidden="true"
                width={featuredHighlight ? 1280 : 640}
                height={featuredHighlight ? 720 : 360}
                className="project-banner-backdrop"
              />
              {/* Full uncropped image */}
              <Image
                src={getImagePath(activeImage)}
                alt={
                  hasGallery
                    ? `${project.title} screenshot ${activeIndex + 1} of ${gallery.length}`
                    : `${project.title} banner`
                }
                width={featuredHighlight ? 1280 : 640}
                height={featuredHighlight ? 720 : 360}
                className="relative z-[1] w-full h-full object-contain object-center"
              />
            </>
          ) : (
            <Image
              src={getImagePath(activeImage)}
              alt={
                hasGallery
                  ? `${project.title} screenshot ${activeIndex + 1} of ${gallery.length}`
                  : `${project.title} banner`
              }
              width={featuredHighlight ? 1280 : 640}
              height={featuredHighlight ? 720 : 360}
              className={`w-full h-full ${
                project.containImage
                  ? "object-contain object-center"
                  : featuredHighlight
                    ? "object-cover object-top"
                    : "object-cover"
              }`}
            />
          )
        ) : (
          /* Generated dark banner with codename overlay */
          <div className="project-banner-fallback">
            <div className="project-banner-grid" />
            <span className="project-banner-codename">
              {project.codename}
            </span>
            {/* Accent corner marks */}
            <span className="project-banner-corner project-banner-corner-tl" />
            <span className="project-banner-corner project-banner-corner-br" />
          </div>
        )}

        {/* Multi-screenshot gallery controls */}
        {hasGallery && (
          <>
            <button
              type="button"
              onClick={handlePrev}
              className="project-carousel-btn project-carousel-btn-prev"
              aria-label={`Previous screenshot for ${project.title}`}
            >
              <ChevronLeft size={18} />
            </button>
            <button
              type="button"
              onClick={handleNext}
              className="project-carousel-btn project-carousel-btn-next"
              aria-label={`Next screenshot for ${project.title}`}
            >
              <ChevronRight size={18} />
            </button>
            <div className="project-carousel-footer">
              <div className="flex items-center gap-1.5">
                {gallery.map((src, idx) => (
                  <button
                    key={src}
                    type="button"
                    onClick={() => setActiveIndex(idx)}
                    aria-label={`Show screenshot ${idx + 1} for ${project.title}`}
                    className={`h-1 transition-all duration-200 cursor-pointer ${
                      idx === activeIndex
                        ? "w-6 bg-accent"
                        : "w-3 bg-foreground/30 hover:bg-foreground/60"
                    }`}
                  />
                ))}
              </div>
              <span className="font-mono text-[10px] tracking-widest text-accent bg-[#0d0d0d]/85 border border-border px-1.5 py-0.5">
                {String(activeIndex + 1).padStart(2, "0")}/
                {String(gallery.length).padStart(2, "0")}
              </span>
            </div>
          </>
        )}

        {/* Top-right link icons overlay */}
        <div className="project-banner-actions">
          {project.githubUrl && (
            <a
              href={project.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="project-action-btn"
              aria-label={`GitHub repository for ${project.title}`}
            >
              <GithubIcon size={20} />
            </a>
          )}
          {project.liveUrl && (
            <a
              href={project.liveUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="project-action-btn project-action-btn-cyan"
              aria-label={`Live demo for ${project.title}`}
            >
              <ExternalLink size={20} />
            </a>
          )}
        </div>
      </div>

      {/* ── Card Body ── */}
      <div className={featuredHighlight ? "p-6 md:p-8" : "p-5 md:p-6"}>
        {/* Codename + Featured + Status + Always-visible YouTube button */}
        <div className="flex flex-wrap items-center gap-3 mb-3">
          <span className="font-mono text-accent text-xs glow-green tracking-widest">
            {project.codename}
          </span>
          {featuredHighlight && (
            <span className="font-mono text-[10px] uppercase tracking-wider px-2 py-0.5 border border-accent-cyan/40 text-accent-cyan bg-accent-cyan/10">
              FEATURED
            </span>
          )}
          <span
            className={`font-mono text-[10px] uppercase tracking-wider px-2 py-0.5 border ${statusClass}`}
          >
            {statusLabel}
          </span>
          {project.youtubeUrl && (
            <a
              href={project.youtubeUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="project-youtube-btn ml-auto"
              aria-label={`Watch demo video for ${project.title} on YouTube`}
            >
              <YoutubeIcon size={14} />
              <span>DEMO</span>
            </a>
          )}
        </div>

        {/* Title */}
        <h3
          className={`font-heading font-bold text-foreground mb-2 group-hover:text-accent transition-colors duration-300 ${
            featuredHighlight ? "text-xl md:text-2xl" : "text-lg md:text-xl"
          }`}
        >
          {project.title}
        </h3>

        {/* Description */}
        <p
          className={`text-muted-light leading-relaxed mb-5 ${
            featuredHighlight ? "text-sm md:text-base max-w-4xl" : "text-sm"
          }`}
        >
          {project.description}
        </p>

        {/* Tech Stack with Icons */}
        <div className="flex flex-wrap gap-2">
          {project.tech.map((t) => {
            const iconUrl = TECH_ICON_MAP[t] ?? null;
            return (
              <span key={t} className="tech-pill">
                {iconUrl ? (
                  <Image
                    src={iconUrl}
                    alt={`${t} icon`}
                    width={20}
                    height={20}
                    className="tech-pill-icon"
                    unoptimized
                  />
                ) : (
                  <span className="w-2.5 h-2.5 bg-accent-cyan/60 inline-block flex-shrink-0" />
                )}
                {t}
              </span>
            );
          })}
        </div>
      </div>
    </div>
  );
}
