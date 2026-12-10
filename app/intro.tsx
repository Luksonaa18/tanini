"use client";

import { useRef, useState } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { Italiana } from "next/font/google";

gsap.registerPlugin(useGSAP);

const italiana = Italiana({ subsets: ["latin"], weight: "400" });

// Letter centres, measured from the logo
const LETTERS = [
  ["T", 122],
  ["A", 175],
  ["N", 240],
  ["I", 290],
  ["N", 338],
  ["I", 378],
] as const;

const BOWL = "M93 266 C93 283 105 297 120 296 C136 295 145 278 143 259";

const STROKES = [
  // rim
  "M93 266 C91 257 102 251 117 250 C132 249 144 253 143 259 C142 267 129 272 115 273 C102 274 94 271 93 266",
  BOWL,
  // stem
  "M120 296 C127 308 132 324 134 339",
  // foot
  "M134 339 C124 342 118 347 123 350 C130 353 160 346 164 340 C167 335 148 335 134 339",
];

export default function IntroAnimation({ onDone }: { onDone?: () => void }) {
  const root = useRef<HTMLDivElement>(null);
  const timeline = useRef<gsap.core.Timeline | null>(null);
  const [done, setDone] = useState(false);

  useGSAP(
    () => {
      const previousOverflow = document.body.style.overflow;
      document.body.style.overflow = "hidden";

      const finish = () => {
        document.body.style.overflow = previousOverflow;
        setDone(true);
        onDone?.();
      };

      gsap.set(".logo", { autoAlpha: 1 });

      if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
        gsap.to(root.current, { autoAlpha: 0, delay: 1, onComplete: finish });
      } else {
        gsap.set(".stroke", {
          strokeDasharray: "1 1",
          strokeDashoffset: 1,
          autoAlpha: 0,
        });
        gsap.set(".letter", { y: 100 });
        gsap.set(".drop", { scale: 0, transformOrigin: "50% 50%" });
        gsap.set(".wine-level", { attr: { y: 300 } });

        timeline.current = gsap
          .timeline({ onComplete: finish })
          // 1. sketch the glass
          .set(".stroke", { autoAlpha: 1 }, 0.2)
          .to(
            ".stroke",
            {
              strokeDashoffset: 0,
              duration: 0.8,
              stagger: 0.2,
              ease: "power2.inOut",
            },
            0.2,
          )
          // 2. pour the wine
          .to(
            ".wine-level",
            { attr: { y: 255 }, duration: 0.9, ease: "power1.inOut" },
            1.2,
          )
          // 3. swirl and splash
          .to(
            ".glass",
            {
              rotation: -10,
              svgOrigin: "134 342",
              duration: 0.25,
              ease: "power2.out",
            },
            1.8,
          )
          .to(
            ".glass",
            {
              rotation: 0,
              svgOrigin: "134 342",
              duration: 1,
              ease: "elastic.out(1, 0.35)",
            },
            2.05,
          )
          .to(
            ".drop",
            { scale: 1, duration: 0.4, stagger: 0.1, ease: "back.out(3)" },
            2,
          )
          // 4. reveal the name
          .to(
            ".letter",
            { y: 0, duration: 1, stagger: 0.08, ease: "expo.out" },
            2.1,
          )
          // 5. lift the curtain
          .addLabel("exit", "+=0.6")
          .to(
            ".logo",
            { y: -60, autoAlpha: 0, duration: 0.6, ease: "power2.in" },
            "exit",
          )
          .to(
            root.current,
            { yPercent: -100, duration: 1, ease: "expo.inOut" },
            "exit+=0.25",
          );
      }

      return () => {
        document.body.style.overflow = previousOverflow;
      };
    },
    { scope: root },
  );

  if (done) return null;

  const skip = () => timeline.current?.play("exit");

  return (
    <div
      ref={root}
      style={{
        position: "fixed",
        inset: 0,
        zIndex: 9999,
        display: "grid",
        placeItems: "center",
        background: "#48100F",
      }}
    >
      <svg
        className="logo"
        viewBox="70 165 340 200"
        role="img"
        aria-label="Tanini"
        style={{
          width: "min(80vw, 560px)",
          visibility: "hidden",
          overflow: "visible",
        }}
      >
        <defs>
          <clipPath id="letter-mask">
            <rect x="60" y="170" width="360" height="94" />
          </clipPath>
          <clipPath id="bowl-clip">
            <path d={`${BOWL} Z`} />
          </clipPath>
          <clipPath id="wine-clip">
            <rect
              className="wine-level"
              x="80"
              y="255"
              width="80"
              height="50"
            />
          </clipPath>
        </defs>

        <g
          clipPath="url(#letter-mask)"
          fill="#FFF9F4"
          className={italiana.className}
        >
          {LETTERS.map(([char, x], i) => (
            <text
              key={i}
              className="letter"
              x={x}
              y="258"
              fontSize="104"
              textAnchor="middle"
            >
              {char}
            </text>
          ))}
        </g>

        <g className="glass">
          <g clipPath="url(#bowl-clip)">
            <path
              clipPath="url(#wine-clip)"
              fill="#A6161D"
              d="M90 272 C103 284 119 270 128 268 C135 266 141 266 146 270 L146 300 L90 300 Z"
            />
          </g>
          <g fill="none" stroke="#FFF9F4" strokeWidth="2" strokeLinecap="round">
            {STROKES.map((d) => (
              <path key={d} className="stroke" d={d} pathLength={1} />
            ))}
          </g>
          <g fill="none" stroke="#FFF9F4" strokeWidth="1.5">
            <circle className="drop" cx="91" cy="250" r="2.5" />
            <circle className="drop" cx="89" cy="259" r="3" />
          </g>
        </g>
      </svg>

      <button
        type="button"
        onClick={skip}
        style={{
          position: "absolute",
          right: 24,
          bottom: "calc(24px + env(safe-area-inset-bottom, 0px))",
          background: "none",
          border: 0,
          padding: 8,
          color: "#FFF9F4",
          cursor: "pointer",
        }}
      >
        Skip intro
      </button>
    </div>
  );
}
