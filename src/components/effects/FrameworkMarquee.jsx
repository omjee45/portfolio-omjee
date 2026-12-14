import { useEffect, useRef } from "react";
import gsap from "gsap";
import { NEON } from "../../theme/palette";

const reducedMotion = () =>
  typeof window !== "undefined" &&
  window.matchMedia("(prefers-reduced-motion: reduce)").matches;

export default function FrameworkMarquee() {
  return (
    <div className="w-full overflow-hidden">
      <MarqueeRow reverse={false} />
      <MarqueeRow reverse={true} />
    </div>
  );
}

function MarqueeRow({ reverse }) {
  const groupRef = useRef(null);

  useEffect(() => {
    const group = groupRef.current;
    if (!group || reducedMotion()) return undefined;

    let pos = 0;
    const speed = reverse ? 0.45 : -0.45;
    const distance = group.scrollWidth / 2;
    if (!distance) return undefined;

    const wrap = gsap.utils.wrap(-distance, 0);
    gsap.set(group, { x: 0 });

    const tick = () => {
      pos = wrap(pos + speed);
      gsap.set(group, { x: pos });
    };

    gsap.ticker.add(tick);
    return () => {
      gsap.ticker.remove(tick);
    };
  }, [reverse]);

  return (
    <div
      className="relative w-full overflow-hidden py-2"
      style={{
        maskImage:
          "linear-gradient(to right, transparent, black 8%, black 92%, transparent)",
      }}
    >
      <div ref={groupRef} className="flex gap-4 will-change-transform">
        <TileSet />
        <TileSet />
      </div>
    </div>
  );
}

// Stack strictly from PROFILE.md
const STACK = [
  { icon: "devicon-java-plain", label: "Java" },
  { icon: "devicon-cplusplus-plain", label: "C++" },
  { icon: "devicon-python-plain", label: "Python" },
  { icon: "devicon-javascript-plain", label: "JavaScript" },
  { icon: "devicon-nodejs-plain", label: "Node.js" },
  { icon: "devicon-express-original", label: "Express" },
  { icon: "devicon-react-original", label: "React" },
  { icon: "devicon-mongodb-plain", label: "MongoDB" },
  { icon: "devicon-mysql-plain", label: "MySQL" },
  { icon: "devicon-amazonwebservices-plain-wordmark", label: "AWS" },
  { icon: "devicon-git-plain", label: "Git" },
  { icon: "devicon-github-original", label: "GitHub" },
];

const TUBE = [NEON.magenta, NEON.lime, NEON.cyan, NEON.ember];

function TileSet() {
  return (
    <>
      {STACK.map((item, i) => {
        const neon = TUBE[i % TUBE.length];
        return (
          <div
            key={`${item.label}-${i}`}
            className="flex h-24 w-36 flex-shrink-0 flex-col items-center justify-center gap-2 rounded-[18px] bg-void px-3 sm:h-28 sm:w-44"
          >
            <i
              className={`${item.icon} text-3xl sm:text-4xl`}
              style={{ color: neon, filter: `drop-shadow(0 0 8px ${neon}80)` }}
              aria-hidden="true"
            />
            <span className="font-code text-[10px] uppercase tracking-[0.16em] text-bone">
              {item.label}
            </span>
          </div>
        );
      })}
    </>
  );
}
