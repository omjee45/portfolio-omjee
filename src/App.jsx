import React, { lazy, Suspense, useEffect, useState } from "react";
import { Route, Routes, useLocation } from "react-router-dom";
import LoadingPage, { shouldShowIntro } from "./pages/LoadingPage";
import LandingPage from "./pages/LandingPage";
import FollowCursor from "./components/effects/FollowCursor";
import MusicToggle from "./components/MusicToggle";
import { categories, categoryList, projectBySlug, projects } from "./data/projectIndex";
import { NAME, PITCH } from "./data/site";

const AllProjects = lazy(() => import("./pages/projects/AllProjects"));
const ProjectDetail = lazy(() => import("./pages/projects/ProjectDetail"));
const NotFound = lazy(() => import("./pages/NotFound"));

const categoryComponents = {
  "hackathon-builds": lazy(() => import("./pages/projects/HackathonBuilds")),
  "freelance-work": lazy(() => import("./pages/projects/FreelanceWork")),
  "cloud-devops": lazy(() => import("./pages/projects/CloudDevOps")),
  "academic-projects": lazy(() => import("./pages/projects/AcademicProjects")),
};

const RouteFallback = () => (
  <div className="min-h-screen bg-void" aria-label="Loading page" />
);

function getMetaForPath(pathname) {
  if (pathname === "/") {
    return {
      title: `${NAME} | Full-Stack & AI Engineer`,
      description: PITCH,
    };
  }
  if (pathname === "/projects") {
    return {
      title: `All Projects | ${NAME}`,
      description:
        "Filterable index of hackathon builds, freelance demo work, and academic projects.",
    };
  }
  const catKey = pathname.replace("/projects/", "");
  if (categories[catKey]) {
    return {
      title: `${categories[catKey].title} | ${NAME}`,
      description: categories[catKey].intro,
    };
  }
  if (pathname.startsWith("/projects/")) {
    const slug = pathname.replace("/projects/", "");
    const project = projectBySlug(slug);
    if (project) {
      return {
        title: `${project.name} | ${NAME}`,
        description: project.tagline || project.summary,
      };
    }
  }
  return {
    title: `Page Not Found | ${NAME}`,
    description: `This route does not exist on ${NAME}'s portfolio.`,
  };
}

const App = () => {
  const location = useLocation();
  const [showIntro, setShowIntro] = useState(() => shouldShowIntro(location.pathname));

  // Per-route document.title and meta description
  useEffect(() => {
    const { title, description } = getMetaForPath(location.pathname);
    document.title = title;
    let meta = document.querySelector('meta[name="description"]');
    if (!meta) {
      meta = document.createElement("meta");
      meta.setAttribute("name", "description");
      document.head.appendChild(meta);
    }
    meta.setAttribute("content", description);
  }, [location.pathname]);

  // Scroll restoration on route changes (respect hash anchors)
  useEffect(() => {
    if (location.hash) {
      const target = document.querySelector(location.hash);
      if (target) {
        target.scrollIntoView();
        return;
      }
    }
    window.scrollTo(0, 0);
  }, [location.pathname, location.hash]);

  return (
    <div className="relative min-h-screen overflow-x-clip bg-void">
      {/* Skip link for keyboard navigation */}
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:rounded-[2px] focus:bg-paper focus:px-4 focus:py-2 focus:font-code focus:text-xs focus:uppercase focus:tracking-[0.16em] focus:text-void"
      >
        Skip to content
      </a>

      {/* Render routes immediately so LandingPage is never blocked underneath */}
      <Suspense fallback={<RouteFallback />}>
        <Routes>
          <Route path="/" element={<LandingPage />} />
          <Route path="/projects" element={<AllProjects />} />
          {categoryList.map((cat) => {
            const Component = categoryComponents[cat.key];
            return (
              <Route
                key={cat.key}
                path={cat.path}
                element={<Component />}
              />
            );
          })}
          {projects.map((project) => (
            <Route
              key={project.slug}
              path={`/projects/${project.slug}`}
              element={<ProjectDetail slug={project.slug} />}
            />
          ))}
          <Route path="*" element={<NotFound />} />
        </Routes>
      </Suspense>

      {location.pathname === "/" && <FollowCursor />}
      <MusicToggle />

      {showIntro && (
        <LoadingPage onLoadingComplete={() => setShowIntro(false)} />
      )}
    </div>
  );
};

export default App;
