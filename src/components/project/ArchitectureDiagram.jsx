import React from "react";

// Inline SVG architecture diagram driven by { nodes, links } in projectIndex.js.
export default function ArchitectureDiagram({ architecture, neon }) {
  if (!architecture?.nodes?.length) return null;

  const { nodes, links = [], viewBox = "0 0 760 220" } = architecture;
  const nodeMap = Object.fromEntries(nodes.map((n) => [n.id, n]));
  const nodeW = 152;
  const nodeH = 68;

  return (
    <div className="overflow-x-auto rounded-[2px] border border-paper/10 bg-carbon p-4 sm:p-6">
      <svg
        viewBox={viewBox}
        role="img"
        aria-label="System architecture diagram"
        className="h-auto w-full min-w-[540px]"
      >
        <defs>
          <marker
            id="arch-arrow"
            viewBox="0 0 10 10"
            refX="9"
            refY="5"
            markerWidth="6"
            markerHeight="6"
            orient="auto-start-reverse"
          >
            <path d="M 0 1 L 10 5 L 0 9 z" fill={neon || "#b9af95"} />
          </marker>
        </defs>

        {/* Links */}
        {links.map((link, idx) => {
          const from = nodeMap[link.from];
          const to = nodeMap[link.to];
          if (!from || !to) return null;
          const x1 = from.x + nodeW;
          const y1 = from.y + nodeH / 2;
          const x2 = to.x;
          const y2 = to.y + nodeH / 2;
          const midX = (x1 + x2) / 2;
          const midY = (y1 + y2) / 2 - 8;

          return (
            <g key={`${link.from}-${link.to}-${idx}`}>
              <line
                x1={x1}
                y1={y1}
                x2={x2}
                y2={y2}
                stroke={neon || "#b9af95"}
                strokeWidth="1.5"
                strokeOpacity="0.8"
                markerEnd="url(#arch-arrow)"
              />
              {link.label && (
                <text
                  x={midX}
                  y={midY}
                  textAnchor="middle"
                  fill="#8b8371"
                  fontSize="10"
                  fontFamily="JetBrains Mono, monospace"
                >
                  {link.label}
                </text>
              )}
            </g>
          );
        })}

        {/* Nodes */}
        {nodes.map((node) => (
          <g key={node.id} transform={`translate(${node.x}, ${node.y})`}>
            <rect
              width={nodeW}
              height={nodeH}
              rx="2"
              fill="#0b0a09"
              stroke="rgba(255,252,225,0.18)"
              strokeWidth="1"
            />
            <rect
              width={nodeW}
              height="2"
              fill={neon || "#fffce1"}
              fillOpacity="0.85"
            />
            <text
              x={nodeW / 2}
              y="29"
              textAnchor="middle"
              fill="#fffce1"
              fontSize="12"
              fontWeight="600"
              fontFamily="Inter, sans-serif"
            >
              {node.label}
            </text>
            {node.detail && (
              <text
                x={nodeW / 2}
                y="49"
                textAnchor="middle"
                fill="#b9af95"
                fontSize="10"
                fontFamily="JetBrains Mono, monospace"
              >
                {node.detail}
              </text>
            )}
          </g>
        ))}
      </svg>
    </div>
  );
}
