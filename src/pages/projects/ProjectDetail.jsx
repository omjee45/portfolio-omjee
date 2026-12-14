import React, { useEffect, useMemo, useState } from "react";
import { Navigate, useParams } from "react-router-dom";
import { projectBySlug } from "../../data/projectIndex";
import { EMAIL } from "../../data/site";
import {
  Bullet,
  BulletList,
  Card,
  ChainDiagram,
  ExternalLink,
  FOCUS,
  ProjectPage,
  Prose,
  Section,
  StatRow,
  StatTile,
} from "../../components/project/ProjectKit";
import Redacted from "../../components/project/Redacted";
import ShotGallery, { hasProjectShots } from "../../components/project/Shot";
import ArchitectureDiagram from "../../components/project/ArchitectureDiagram";
import VideoFacade from "../../components/project/VideoFacade";

function getHost(url) {
  if (!url) return "";
  try {
    return new URL(url).host;
  } catch {
    return "";
  }
}

export default function ProjectDetail({ slug: propSlug }) {
  const params = useParams();
  const slug = propSlug || params.slug;
  const project = projectBySlug(slug);

  const [progress, setProgress] = useState(0);
  const [activeId, setActiveId] = useState("");

  useEffect(() => {
    const onScroll = () => {
      const doc = document.documentElement;
      const total = doc.scrollHeight - doc.clientHeight;
      setProgress(total > 0 ? Math.min(Math.max(window.scrollY / total, 0), 1) : 0);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const hasShots = project ? hasProjectShots(project.slug) : false;
  const isPrivate = project?.status === "private";
  const hasFactStrip = Boolean(
    project && (project.role || project.event || project.date || project.stack?.length)
  );
  const hasVisual = Boolean(hasShots || project?.architecture?.nodes?.length);
  const hasProblemSolution = Boolean(project?.problem || project?.solution);
  const hasLinks = Boolean(project?.repo || project?.live || isPrivate);

  const toc = useMemo(() => {
    if (!project) return [];
    const items = [];
    if (project.overview) items.push({ id: "sec-overview", label: "Overview" });
    if (hasVisual) items.push({ id: "sec-visual", label: hasShots ? "Gallery" : "Architecture" });
    if (project.video) items.push({ id: "sec-video", label: "Walkthrough" });
    if (hasProblemSolution) items.push({ id: "sec-problem", label: "Problem / Solution" });
    if (project.flow?.length) items.push({ id: "sec-flow", label: "How it works" });
    if (project.redacted?.length) items.push({ id: "sec-redacted", label: "Undisclosed" });
    if (project.decisions?.length) items.push({ id: "sec-decisions", label: "Key decisions" });
    if (project.impact?.length) items.push({ id: "sec-impact", label: "Impact" });
    if (project.learned?.length) items.push({ id: "sec-learned", label: "Learned" });
    if (hasLinks) items.push({ id: "sec-links", label: "Links" });
    return items;
  }, [project, hasVisual, hasShots, hasProblemSolution, hasLinks]);

  useEffect(() => {
    if (toc.length === 0) return undefined;
    const observers = [];
    toc.forEach(({ id }) => {
      const el = document.getElementById(id);
      if (!el) return;
      const io = new IntersectionObserver(
        ([entry]) => {
          if (entry.isIntersecting) setActiveId(id);
        },
        { rootMargin: "-20% 0px -65% 0px", threshold: 0 }
      );
      io.observe(el);
      observers.push(io);
    });
    return () => observers.forEach((io) => io.disconnect());
  }, [toc]);

  if (!project) {
    return <Navigate to="/" replace />;
  }

  const mailtoWalkthrough = `mailto:${EMAIL}?subject=${encodeURIComponent(
    `Walkthrough request: ${project.name}`
  )}`;

  const primaryAction = project.live ? (
    <ExternalLink href={project.live} primary>
      Open Live Demo
    </ExternalLink>
  ) : project.repo ? (
    <ExternalLink href={project.repo} primary>
      View Source
    </ExternalLink>
  ) : isPrivate ? (
    <a
      href={mailtoWalkthrough}
      className={`inline-flex items-center gap-2 rounded-[2px] border border-[color:var(--neon)] px-5 py-3 font-code text-[11px] uppercase tracking-[0.22em] text-[color:var(--neon)] shadow-[0_0_18px_-6px_var(--neon)] transition-colors hover:bg-[var(--neon)] hover:text-void ${FOCUS}`}
    >
      <span>Ask for a walkthrough</span>
      <span aria-hidden="true">↗</span>
    </a>
  ) : null;

  return (
    <ProjectPage
      slug={project.slug}
      tagline={project.tagline || project.summary}
      tags={project.stack || []}
    >
      {/* Thin neon scroll-progress bar at top of viewport */}
      <div
        aria-hidden="true"
        className="pointer-events-none fixed left-0 right-0 top-0 z-50 h-[2px] bg-paper/5"
      >
        <div
          className="h-full origin-left bg-[var(--neon)] shadow-[0_0_10px_var(--neon)] transition-transform duration-75"
          style={{ transform: `scaleX(${progress})` }}
        />
      </div>

      {/* Primary action + fact strip */}
      {(primaryAction || project.deploymentNote || hasFactStrip) && (
        <div className="mb-16 space-y-6 border-y border-paper/10 py-6">
          {primaryAction && <div className="flex flex-wrap gap-3">{primaryAction}</div>}
          {project.deploymentNote && (
            <p className="max-w-[68ch] border-l-2 border-[color:var(--neon)]/70 pl-4 text-sm leading-6 text-bone">
              {project.deploymentNote}
            </p>
          )}
          {hasFactStrip && (
            <dl className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
              {project.role && (
                <div>
                  <dt className="font-code text-[10px] uppercase tracking-[0.2em] text-dust">Role</dt>
                  <dd className="mt-1 text-sm text-bone">{project.role}</dd>
                </div>
              )}
              {project.event && (
                <div>
                  <dt className="font-code text-[10px] uppercase tracking-[0.2em] text-dust">
                    Event / Context
                  </dt>
                  <dd className="mt-1 text-sm text-bone">{project.event}</dd>
                </div>
              )}
              {project.date && (
                <div>
                  <dt className="font-code text-[10px] uppercase tracking-[0.2em] text-dust">Date</dt>
                  <dd className="mt-1 text-sm text-bone">{project.date}</dd>
                </div>
              )}
              {project.stack?.length > 0 && (
                <div>
                  <dt className="font-code text-[10px] uppercase tracking-[0.2em] text-dust">Stack</dt>
                  <dd className="mt-1 font-code text-xs text-bone">{project.stack.join(" · ")}</dd>
                </div>
              )}
            </dl>
          )}
        </div>
      )}

      {/* Main content + sticky desktop "On this page" mini-nav */}
      <div className="xl:grid xl:grid-cols-[minmax(0,1fr)_12rem] xl:gap-12">
        <div className="min-w-0">
          {project.overview && (
            <div id="sec-overview" className="scroll-mt-16">
              <Section label="Overview">
                <Prose>
                  <p>{project.overview}</p>
                </Prose>
              </Section>
            </div>
          )}

          {hasVisual && (
            <div id="sec-visual" className="scroll-mt-16">
              <Section label={hasShots ? "Gallery" : "Architecture"}>
                {hasShots ? (
                  <ShotGallery
                    slug={project.slug}
                    host={getHost(project.live || project.repo)}
                  />
                ) : (
                  <ArchitectureDiagram
                    architecture={project.architecture}
                    neon={project.neon}
                  />
                )}
              </Section>
            </div>
          )}

          {project.video && (
            <div id="sec-video" className="scroll-mt-16">
              <Section label="Walkthrough">
                <VideoFacade url={project.video} title={`${project.name} walkthrough`} />
              </Section>
            </div>
          )}

          {hasProblemSolution && (
            <div id="sec-problem" className="scroll-mt-16">
              <Section label="Problem & Solution">
                <div className="grid gap-6 md:grid-cols-2">
                  {project.problem && (
                    <Card title="Problem">
                      <p>{project.problem}</p>
                    </Card>
                  )}
                  {project.solution && (
                    <Card title="Solution">
                      <p>{project.solution}</p>
                    </Card>
                  )}
                </div>
              </Section>
            </div>
          )}

          {project.flow?.length > 0 && (
            <div id="sec-flow" className="scroll-mt-16">
              <Section label="How It Works">
                <ChainDiagram steps={project.flow} />
              </Section>
            </div>
          )}

          {project.redacted?.length > 0 && (
            <div id="sec-redacted" className="scroll-mt-16">
              <Section
                label="Undisclosed"
                intro="This repository is private and still in active development. Internal architecture details are redacted until a public release."
              >
                <Redacted items={project.redacted} />
              </Section>
            </div>
          )}

          {project.decisions?.length > 0 && (
            <div id="sec-decisions" className="scroll-mt-16">
              <Section label="Key Decisions">
                <div className="grid gap-4 md:grid-cols-2">
                  {project.decisions.map((d) => (
                    <Card key={d.title} title={d.title}>
                      <p>{d.body}</p>
                    </Card>
                  ))}
                </div>
              </Section>
            </div>
          )}

          {project.impact?.length > 0 && (
            <div id="sec-impact" className="scroll-mt-16">
              <Section label="Impact">
                <StatRow>
                  {project.impact.map((stat) => (
                    <StatTile
                      key={stat.label}
                      label={stat.label}
                      value={stat.value}
                      prefix={stat.prefix}
                      suffix={stat.suffix}
                      format={stat.format}
                    />
                  ))}
                </StatRow>
              </Section>
            </div>
          )}

          {project.learned?.length > 0 && (
            <div id="sec-learned" className="scroll-mt-16">
              <Section label="What I Learned">
                <BulletList>
                  {project.learned.map((item) => (
                    <Bullet key={item}>{item}</Bullet>
                  ))}
                </BulletList>
              </Section>
            </div>
          )}

          {hasLinks && (
            <div id="sec-links" className="scroll-mt-16">
              <Section label="Links">
                <div className="flex flex-wrap gap-3">
                  {project.live && (
                    <ExternalLink href={project.live} primary>
                      Open Live Demo
                    </ExternalLink>
                  )}
                  {project.repo && (
                    <ExternalLink href={project.repo} primary={!project.live}>
                      View Source
                    </ExternalLink>
                  )}
                  {isPrivate && !project.repo && (
                    <a
                      href={mailtoWalkthrough}
                      className={`inline-flex items-center gap-2 rounded-[2px] border border-[color:var(--neon)] px-5 py-3 font-code text-[11px] uppercase tracking-[0.22em] text-[color:var(--neon)] shadow-[0_0_18px_-6px_var(--neon)] transition-colors hover:bg-[var(--neon)] hover:text-void ${FOCUS}`}
                    >
                      <span>Ask for a walkthrough</span>
                      <span aria-hidden="true">↗</span>
                    </a>
                  )}
                </div>
              </Section>
            </div>
          )}
        </div>

        {/* Sticky "On this page" mini-nav on desktop */}
        {toc.length > 1 && (
          <aside className="hidden xl:block">
            <nav
              aria-label="On this page"
              className="sticky top-12 border-l border-paper/10 pl-4"
            >
              <p className="mb-3 font-code text-[10px] uppercase tracking-[0.22em] text-dust">
                On this page
              </p>
              <ul className="space-y-2">
                {toc.map((item) => {
                  const active = activeId === item.id;
                  return (
                    <li key={item.id}>
                      <a
                        href={`#${item.id}`}
                        className={`block text-xs transition-colors ${
                          active
                            ? "font-medium text-[color:var(--neon)]"
                            : "text-dust hover:text-paper"
                        } ${FOCUS}`}
                      >
                        {item.label}
                      </a>
                    </li>
                  );
                })}
              </ul>
            </nav>
          </aside>
        )}
      </div>
    </ProjectPage>
  );
}
