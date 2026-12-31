"use client";

import { useState } from "react";
import { childPetals, petalColors, sisterPetals } from "@/lib/content";

const PETAL = "M0 -56 C 40 -84, 58 -140, 0 -196 C -58 -140, -40 -84, 0 -56Z";
const ICON = 32;

// Rounded so the server and the browser print identical markup
const at = (i: number, r: number) => {
  const a = (i * Math.PI) / 6;
  return { x: +(Math.sin(a) * r).toFixed(2), y: +(-Math.cos(a) * r).toFixed(2) };
};

export function PetalExplorer() {
  const [mode, setMode] = useState<"children" | "sisters">("children");
  const [active, setActive] = useState(0);
  const petals = mode === "children" ? childPetals : sisterPetals;
  const petal = petals[active];
  const color = petalColors[active];
  const Icon = petal.icon;
  const label =
    mode === "children" ? `Petal ${active + 1} of 12` : active < 11 ? `Day ${active + 1} of 11` : "Your finale";

  return (
    <div>
      <div className="mb-10 inline-flex gap-1 rounded-full bg-white p-1.5" role="group" aria-label="Whose petals to show">
        {([["children", "For my divine child"], ["sisters", "For me, Divine Sister"]] as const).map(([id, text]) => (
          <button
            key={id}
            type="button"
            aria-pressed={mode === id}
            onClick={() => { setMode(id); setActive(0); }}
            className="min-h-12 rounded-full px-3 min-[360px]:whitespace-nowrap min-[360px]:px-3.5 text-base font-semibold sm:px-5 sm:text-lg transition-colors aria-pressed:bg-lake aria-pressed:text-white"
          >
            {text}
          </button>
        ))}
      </div>

      <div className="grid items-center gap-10 lg:grid-cols-2 lg:gap-16">
        {/* The picture mirrors the named buttons beside it, so assistive tech uses those instead. */}
        <svg viewBox="-205 -205 410 410" className="mx-auto w-full max-w-[540px]" aria-hidden="true">
          {petals.map((p, i) => {
            const on = i === active;
            const { x, y } = at(i, 137);
            const PetalIcon = p.icon;
            return (
              <g key={p.name} onClick={() => setActive(i)} className="cursor-pointer">
                <path
                  d={PETAL}
                  transform={`rotate(${i * 30})`}
                  fill={petalColors[i]}
                  stroke="#fff"
                  strokeWidth="3"
                  className={`transition-[fill-opacity] duration-300 ${on ? "" : "hover:[fill-opacity:.4]"}`}
                  fillOpacity={on ? 1 : 0.2}
                />
                <PetalIcon x={x - ICON / 2} y={y - ICON / 2} width={ICON} height={ICON} color={on ? "#fff" : petalColors[i]} strokeWidth={1.9} />
              </g>
            );
          })}
          <circle r="46" fill="var(--color-sun)" />
          <text textAnchor="middle" y="15" fontSize="42" fontWeight="600" fill="var(--color-lake)" className="font-display">
            {active + 1}
          </text>
        </svg>

        <div>
          <div aria-live="polite" className="min-h-72 rounded-3xl bg-white p-7 sm:p-9">
            <p className="flex items-center gap-3 font-semibold" style={{ color }}>
              <span className="grid size-11 place-items-center rounded-full text-white" style={{ background: color }}>
                <Icon aria-hidden size={24} />
              </span>
              {label}
            </p>
            <h3 className="mt-4 text-3xl">{petal.name}</h3>
            <p className="mt-3">{petal.text}</p>
            <p className="mt-4 border-t border-line pt-4">
              <strong>The blooming:</strong> {petal.bloom}
            </p>
          </div>
          <ul className="mt-5 flex flex-wrap gap-2">
            {petals.map((p, i) => (
              <li key={p.name}>
                <button
                  type="button"
                  aria-pressed={i === active}
                  onClick={() => setActive(i)}
                  className="min-h-11 rounded-full border border-lake/25 bg-white px-4 text-base font-semibold hover:border-lake aria-pressed:border-transparent aria-pressed:text-white"
                  style={i === active ? { background: petalColors[i] } : undefined}
                >
                  {p.name}
                </button>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
}
