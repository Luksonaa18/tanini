"use client";

import { useEffect, useState } from "react";
import {
  AnimatePresence,
  MotionConfig,
  motion,
  type Variants,
} from "framer-motion";
import { Italiana } from "next/font/google";
import CartButton from "../Cart/CartButton";

const italiana = Italiana({ subsets: ["latin"], weight: "400" });

const LINKS = [
  { label: "მთავარი", href: "#home" },
  { label: "ჩვენ შესახებ", href: "#about" },
  { label: "მენიუ", href: "#menu" },
  { label: "გალერეა", href: "#gallery" },
  { label: "კონტაქტი", href: "#contact" },
];

const panel: Variants = {
  closed: { opacity: 0, y: -12, transition: { duration: 0.2 } },
  open: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.3, staggerChildren: 0.07, delayChildren: 0.1 },
  },
};

const item: Variants = {
  closed: { opacity: 0, x: -24 },
  open: { opacity: 1, x: 0 },
};

const Header = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [active, setActive] = useState(LINKS[0].href);

  useEffect(() => {
    if (!isOpen) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const desktop = window.matchMedia("(min-width: 768px)");
    const close = () => setIsOpen(false);
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && close();

    desktop.addEventListener("change", close);
    window.addEventListener("keydown", onKey);

    return () => {
      document.body.style.overflow = previousOverflow;
      desktop.removeEventListener("change", close);
      window.removeEventListener("keydown", onKey);
    };
  }, [isOpen]);

  const select = (href: string) => {
    setActive(href);
    setIsOpen(false);
  };

  return (
    <MotionConfig reducedMotion="user">
      <header className="fixed top-0 z-50 w-full bg-[#48100F] text-[#FFF9F4] shadow-lg">
        <nav className="mx-auto flex h-17 max-w-6xl items-center justify-between px-5">
          <a
            href="#"
            onClick={() => setIsOpen(false)}
            className={`${italiana.className} text-3xl tracking-wide`}
          >
            TANINI
          </a>

          <ul className="hidden gap-8 md:flex">
            {LINKS.map(({ label, href }) => (
              <li key={href} className="relative">
                <a
                  href={href}
                  onClick={() => select(href)}
                  aria-current={active === href ? "location" : undefined}
                  className="block py-2 opacity-80 transition-opacity hover:opacity-100 aria-[current]:opacity-100"
                >
                  {label}
                </a>
                {active === href && (
                  <motion.span
                    layoutId="underline"
                    className="absolute inset-x-0 bottom-0 h-0.5 rounded-full bg-[#D4343C]"
                  />
                )}
              </li>
            ))}
          </ul>

          <div className="flex items-center gap-2 md:gap-4">
            <CartButton />

            <button
              type="button"
              onClick={() => setIsOpen((open) => !open)}
              aria-expanded={isOpen}
              aria-controls="mobile-menu"
              aria-label={isOpen ? "Close menu" : "Open menu"}
              className="relative -mr-2 size-11 md:hidden"
            >
              {[-7, 0, 7].map((offset) => (
                <motion.span
                  key={offset}
                  className="absolute left-2.5 top-[21px] h-0.5 w-6 rounded-full bg-current"
                  initial={false}
                  animate={{
                    y: isOpen ? 0 : offset,
                    rotate: isOpen ? (offset < 0 ? 45 : -45) : 0,
                    opacity: isOpen && offset === 0 ? 0 : 1,
                  }}
                />
              ))}
            </button>
          </div>
        </nav>

        <AnimatePresence>
          {isOpen && (
            <motion.div
              id="mobile-menu"
              variants={panel}
              initial="closed"
              animate="open"
              exit="closed"
              className="absolute inset-x-0 top-full h-[calc(100dvh-4.25rem)] overflow-y-auto border-t border-[#FFF9F4]/15 bg-[#48100F] px-6 py-4 md:hidden"
            >
              <ul>
                {LINKS.map(({ label, href }) => (
                  <motion.li
                    key={href}
                    variants={item}
                    className="border-b border-[#FFF9F4]/15"
                  >
                    <a
                      href={href}
                      onClick={() => select(href)}
                      className={`${italiana.className} flex items-center justify-between py-5 text-4xl`}
                    >
                      {label}
                      {active === href && (
                        <span className="size-2.5 rounded-full bg-[#D4343C]" />
                      )}
                    </a>
                  </motion.li>
                ))}
              </ul>
            </motion.div>
          )}
        </AnimatePresence>
      </header>
    </MotionConfig>
  );
};

export default Header;
