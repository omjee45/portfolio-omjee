import React from "react";
import gsap from "gsap";

const NavItem = ({
  item,
  index,
  isOpen,
  showWhiteRect,
  onMouseEnter,
  onMouseLeave,
  onClick,
  registerRef,
}) => {
  const hasDropdown = Boolean(item.dropdown?.length);

  const handleEnter = () => {
    onMouseEnter(index);
    const el = registerRef.current[index];
    if (el && !window.matchMedia?.("(prefers-reduced-motion: reduce)").matches) {
      gsap.to(el, { scale: 1.04, duration: 0.12, ease: "power2.out" });
    }
  };

  const handleLeave = () => {
    const el = registerRef.current[index];
    if (el && !window.matchMedia?.("(prefers-reduced-motion: reduce)").matches) {
      gsap.to(el, { scale: 1.0, duration: 0.12, ease: "power2.out" });
    }
    onMouseLeave(index);
  };

  return (
    <a
      href={item.href}
      ref={(el) => {
        registerRef.current[index] = el;
      }}
      aria-expanded={hasDropdown ? isOpen : undefined}
      aria-haspopup={hasDropdown ? "true" : undefined}
      className={`group relative cursor-pointer px-3 py-2 font-inter text-xs outline-none transition-colors duration-300 focus-visible:outline focus-visible:outline-1 focus-visible:outline-offset-2 focus-visible:outline-[#f967fb] sm:px-6 sm:text-sm ${
        showWhiteRect
          ? "text-black hover:text-gray-900"
          : "text-paper/80 hover:text-paper"
      }`}
      onMouseEnter={handleEnter}
      onMouseLeave={handleLeave}
      onClick={(e) => onClick(index, e)}
    >
      <span className="relative">
        {item.name}
        <span
          aria-hidden="true"
          className="absolute bottom-0 left-0 h-[2px] w-0 rounded-full transition-all duration-500 ease-out group-hover:w-full group-focus-visible:w-full"
          style={{
            background: "linear-gradient(90deg, #f967fb, #83f36e, #60aed5, #fe8a2e)",
            boxShadow: "0 0 10px rgba(249, 103, 251, 0.7)",
          }}
        />
      </span>
    </a>
  );
};

export default NavItem;
