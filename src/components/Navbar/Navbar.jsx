import { useState, useRef, useEffect } from "react";
import NavItem from "./NavItem";
import DropdownPanel from "./DropdownPanel";
import { categoryList } from "../../data/projectIndex";
import {
  EMAIL,
  GITHUB,
  githubHandle,
  LINKEDIN,
  linkedinHandle,
  PITCH,
  RESUME_URL,
} from "../../data/site";

const navItems = [
  { name: "Home", href: "#hero" },

  {
    name: "Projects",
    href: "#projects",
    dropdown: [
      { name: "All projects", href: "/projects", isRoute: true },
      ...categoryList.map((cat) => ({
        name: cat.title,
        href: cat.path,
        isRoute: true,
      })),
    ],
    description:
      "Hackathon builds, freelance & client work, cloud/DevOps notes, and academic projects.",
  },

  {
    name: "About",
    href: "#about",
    dropdown: [
      { name: "Overview", href: "#about" },
      { name: "Selected work", href: "#projects" },
      { name: "Contact", href: "#contact" },
    ],
    description: PITCH,
  },

  {
    name: "Contact",
    href: "#contact",
    dropdown: [
      { name: EMAIL, href: `mailto:${EMAIL}` },
      { name: linkedinHandle, href: LINKEDIN, external: true },
      { name: githubHandle, href: GITHUB, external: true },
    ],
    description: "Get in touch via email, LinkedIn, or GitHub.",
  },
];

export default function Navbar() {
  const [hoverIndex, setHoverIndex] = useState(null);
  const [isOpen, setIsOpen] = useState(false);

  const containerRef = useRef(null);
  const itemRefs = useRef([]);
  const dropdownRefs = useRef(navItems.map(() => []));

  const closeMenu = () => {
    setIsOpen(false);
    setHoverIndex(null);
  };

  useEffect(() => {
    const onKeyDown = (e) => {
      if (e.key === "Escape" && isOpen) {
        closeMenu();
        if (hoverIndex !== null) {
          itemRefs.current[hoverIndex]?.focus();
        }
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [isOpen, hoverIndex]);

  const handleOpen = (index) => {
    if (navItems[index].dropdown?.length > 0) {
      setHoverIndex(index);
      setIsOpen(true);
    }
  };

  const handleItemClick = (index, e) => {
    if (navItems[index].dropdown?.length > 0) {
      e.preventDefault();
      if (isOpen && hoverIndex === index) {
        closeMenu();
      } else {
        handleOpen(index);
      }
    } else {
      closeMenu();
    }
  };

  const handleBlur = (e) => {
    if (containerRef.current && !containerRef.current.contains(e.relatedTarget)) {
      closeMenu();
    }
  };

  return (
    <div
      ref={containerRef}
      className="absolute left-0 top-0 z-30 w-full"
      onMouseLeave={closeMenu}
      onBlur={handleBlur}
    >
      {isOpen && (
        <DropdownPanel
          showWhiteRect={isOpen}
          hoverIndex={hoverIndex}
          navItems={navItems}
          dropdownRefs={dropdownRefs}
          onClose={closeMenu}
        />
      )}

      <nav
        aria-label="Primary navigation"
        className="relative z-20 flex h-16 w-full items-center justify-center bg-transparent px-4"
      >
        <div className="flex flex-1 items-center justify-center gap-1 sm:gap-2">
          {navItems.map((item, index) => (
            <NavItem
              key={item.name}
              item={item}
              index={index}
              isOpen={isOpen && hoverIndex === index}
              showWhiteRect={isOpen}
              onMouseEnter={(idx) => {
                setHoverIndex(idx);
                if (navItems[idx].dropdown?.length > 0) setIsOpen(true);
              }}
              onMouseLeave={() => {}}
              onClick={handleItemClick}
              registerRef={itemRefs}
            />
          ))}
          <a
            href={RESUME_URL}
            target="_blank"
            rel="noopener noreferrer"
            className={`ml-2 hidden rounded-[2px] border px-3 py-1 font-code text-[11px] uppercase tracking-[0.16em] transition-colors focus-visible:outline focus-visible:outline-1 focus-visible:outline-offset-4 focus-visible:outline-[#f967fb] sm:inline-flex ${
              isOpen
                ? "border-black/30 text-black hover:bg-black hover:text-paper"
                : "border-paper/25 text-paper hover:border-paper hover:bg-paper hover:text-void"
            }`}
          >
            Resume
          </a>
        </div>
      </nav>
    </div>
  );
}
