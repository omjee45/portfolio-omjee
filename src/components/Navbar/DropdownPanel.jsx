import React from "react";
import { Link } from "react-router-dom";

const DropdownPanel = ({
  showWhiteRect,
  hoverIndex,
  navItems,
  dropdownRefs,
  onClose,
}) => {
  const activeItem = hoverIndex !== null ? navItems[hoverIndex] : null;

  return (
    <div
      role="region"
      aria-label={activeItem ? `${activeItem.name} menu` : "Navigation menu"}
      className={`absolute left-0 top-0 z-10 w-full bg-[#fcfaf0] shadow-xl transition-opacity duration-200 ${
        showWhiteRect ? "pointer-events-auto opacity-100" : "pointer-events-none opacity-0"
      }`}
    >
      <div className="mx-auto grid max-w-5xl gap-8 px-6 pb-12 pt-24 sm:grid-cols-2 sm:px-10">
        <div>
          {activeItem?.dropdown ? (
            <>
              <p className="mb-4 font-code text-[11px] uppercase tracking-[0.2em] text-black/50">
                {activeItem.name}
              </p>
              <ul className="space-y-3">
                {activeItem.dropdown.map((dropItem, dropIndex) => {
                  const commonClass =
                    "group relative inline-block text-left text-xl font-medium text-black transition-colors duration-200 focus-visible:outline focus-visible:outline-1 focus-visible:outline-offset-4 focus-visible:outline-black";

                  const refSetter = (el) => {
                    dropdownRefs.current[hoverIndex][dropIndex] = el;
                  };

                  return (
                    <li key={dropItem.name}>
                      {dropItem.isRoute ? (
                        <Link
                          to={dropItem.href}
                          ref={refSetter}
                          onClick={onClose}
                          className={commonClass}
                        >
                          {dropItem.name}
                          <span
                            aria-hidden="true"
                            className="absolute bottom-0 left-0 h-[1px] w-0 bg-black transition-all duration-300 group-hover:w-full group-focus-visible:w-full"
                          />
                        </Link>
                      ) : (
                        <a
                          href={dropItem.href}
                          ref={refSetter}
                          target={dropItem.external ? "_blank" : undefined}
                          rel={dropItem.external ? "noopener noreferrer" : undefined}
                          onClick={onClose}
                          className={commonClass}
                        >
                          {dropItem.name}
                          <span
                            aria-hidden="true"
                            className="absolute bottom-0 left-0 h-[1px] w-0 bg-black transition-all duration-300 group-hover:w-full group-focus-visible:w-full"
                          />
                        </a>
                      )}
                    </li>
                  );
                })}
              </ul>
            </>
          ) : null}
        </div>

        <div className="flex items-start sm:border-l sm:border-black/10 sm:pl-8">
          {activeItem?.description && (
            <p className="max-w-[40ch] text-base leading-7 text-black/75">
              {activeItem.description}
            </p>
          )}
        </div>
      </div>
    </div>
  );
};

export default DropdownPanel;
