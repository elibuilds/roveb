'use client'

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import Button from "./ui/Button";
import { contactEmail, isActivePath, navLinks, partnerLinks, socialLinks } from "../lib/navigation";

// The bar slides away when scrolling down past this point and returns on scroll up.
const HIDE_AFTER_PX = 140;

export default function Navbar() {
  const pathname = usePathname();
  const reduceMotion = useReducedMotion();
  const [isOpen, setIsOpen] = useState(false);
  const [isPartnersOpen, setIsPartnersOpen] = useState(false);
  const [isHidden, setIsHidden] = useState(false);
  const [lastPathname, setLastPathname] = useState(pathname);
  const dropdownRef = useRef<HTMLLIElement | null>(null);
  const partnersButtonRef = useRef<HTMLButtonElement | null>(null);

  // Close the menus whenever the page changes.
  if (pathname !== lastPathname) {
    setLastPathname(pathname);
    setIsOpen(false);
    setIsPartnersOpen(false);
  }

  const closeMenus = () => {
    setIsOpen(false);
    setIsPartnersOpen(false);
  };

  // Hide on scroll down, show on scroll up.
  useEffect(() => {
    let lastY = window.scrollY;
    let frame = 0;

    const update = () => {
      frame = 0;
      const y = window.scrollY;
      if (y < HIDE_AFTER_PX || y < lastY - 4) setIsHidden(false);
      else if (y > lastY + 4) setIsHidden(true);
      lastY = y;
    };

    const onScroll = () => {
      if (!frame) frame = window.requestAnimationFrame(update);
    };

    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", onScroll);
      if (frame) window.cancelAnimationFrame(frame);
    };
  }, []);

  // Escape closes whichever menu is open; a click outside closes the dropdown.
  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key !== "Escape") return;
      if (isPartnersOpen) partnersButtonRef.current?.focus();
      closeMenus();
    };
    const onPointerDown = (event: PointerEvent) => {
      if (!dropdownRef.current?.contains(event.target as Node)) setIsPartnersOpen(false);
    };

    document.addEventListener("keydown", onKeyDown);
    document.addEventListener("pointerdown", onPointerDown);
    return () => {
      document.removeEventListener("keydown", onKeyDown);
      document.removeEventListener("pointerdown", onPointerDown);
    };
  }, [isPartnersOpen]);

  // Stop the page scrolling behind the mobile menu.
  useEffect(() => {
    if (!isOpen) return;
    const previous = document.documentElement.style.overflow;
    document.documentElement.style.overflow = "hidden";
    return () => {
      document.documentElement.style.overflow = previous;
    };
  }, [isOpen]);

  const hidden = isHidden && !isOpen && !isPartnersOpen;
  const partnersActive = partnerLinks.some((link) => isActivePath(pathname, link.href));

  return (
    <>
      <header
        className={`sticky top-0 z-50 px-3 pt-3 transition-transform duration-500 ease-out motion-reduce:transition-none md:px-5 ${
          hidden ? "-translate-y-[120%]" : "translate-y-0"
        }`}
      >
        <nav
          aria-label="Main"
          className="mx-auto flex h-16 max-w-8xl items-center justify-between rounded-full border border-white/10 bg-ink/65 pl-5 pr-2 text-sm text-white/72 shadow-[0_10px_40px_rgba(0,0,0,0.35)] backdrop-blur-xl md:pl-7"
        >
          <Link href="/" className="shrink-0" onClick={closeMenus} aria-label="ROVEB home">
            <Image src="/roveb-logo.png" alt="ROVEB" width={116} height={37} loading="eager" />
          </Link>

          <ul className="hidden items-center gap-1 lg:flex">
            {navLinks.map((link) => {
              const active = isActivePath(pathname, link.href);
              return (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    aria-current={active ? "page" : undefined}
                    className={`relative rounded-full px-4 py-2 transition-colors hover:text-white ${
                      active ? "text-white" : ""
                    }`}
                  >
                    {link.label}
                    {active ? (
                      <span className="absolute bottom-0.5 left-1/2 size-1 -translate-x-1/2 rounded-full bg-green" />
                    ) : null}
                  </Link>
                </li>
              );
            })}

            <li ref={dropdownRef} className="relative">
              <button
                ref={partnersButtonRef}
                type="button"
                className={`relative inline-flex items-center gap-1.5 rounded-full px-4 py-2 transition-colors hover:text-white ${
                  partnersActive || isPartnersOpen ? "text-white" : ""
                }`}
                aria-expanded={isPartnersOpen}
                aria-controls="partners-menu"
                onClick={() => setIsPartnersOpen((open) => !open)}
              >
                Partners
                <svg
                  viewBox="0 0 12 12"
                  aria-hidden="true"
                  className={`size-3 transition-transform duration-300 ${isPartnersOpen ? "rotate-180" : ""}`}
                >
                  <path d="M3 4.5 6 7.5l3-3" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
                {partnersActive ? (
                  <span className="absolute bottom-0.5 left-1/2 size-1 -translate-x-1/2 rounded-full bg-green" />
                ) : null}
              </button>

              <AnimatePresence>
                {isPartnersOpen ? (
                  <motion.ul
                    id="partners-menu"
                    initial={{ opacity: 0, y: reduceMotion ? 0 : -6 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: reduceMotion ? 0 : -6 }}
                    transition={{ duration: 0.2 }}
                    className="absolute left-1/2 top-full mt-4 w-56 -translate-x-1/2 overflow-hidden rounded-2xl border border-white/10 bg-ink/95 p-1.5 shadow-[0_20px_60px_rgba(0,0,0,0.5)] backdrop-blur-xl"
                  >
                    {partnerLinks.map((link) => (
                      <li key={link.href}>
                        <Link
                          href={link.href}
                          onClick={closeMenus}
                          aria-current={isActivePath(pathname, link.href) ? "page" : undefined}
                          className="flex items-center justify-between rounded-xl px-4 py-3 font-mono text-xs tracking-[0.18em] text-white/75 transition-colors hover:bg-white/6 hover:text-white"
                        >
                          {link.label}
                          <span aria-hidden="true" className="text-blue">↗</span>
                        </Link>
                      </li>
                    ))}
                  </motion.ul>
                ) : null}
              </AnimatePresence>
            </li>
          </ul>

          <div className="flex items-center gap-2">
            <div className="hidden sm:block">
              <Button href="/contact" onClick={closeMenus}>
                Start a project
              </Button>
            </div>

            <button
              type="button"
              className="inline-flex size-12 flex-col items-center justify-center gap-1.5 rounded-full border border-white/15 text-white transition-colors hover:border-white/40 lg:hidden"
              aria-expanded={isOpen}
              aria-controls="mobile-menu"
              aria-label={isOpen ? "Close menu" : "Open menu"}
              onClick={() => {
                setIsOpen((open) => !open);
                setIsPartnersOpen(false);
              }}
            >
              <span
                className={`block h-px w-5 bg-current transition-transform duration-300 ${isOpen ? "translate-y-[3.5px] rotate-45" : ""}`}
              />
              <span
                className={`block h-px w-5 bg-current transition-transform duration-300 ${isOpen ? "-translate-y-[3.5px] -rotate-45" : ""}`}
              />
            </button>
          </div>
        </nav>
      </header>

      <AnimatePresence>
        {isOpen ? (
          <motion.div
            id="mobile-menu"
            role="dialog"
            aria-modal="true"
            aria-label="Menu"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            className="fixed inset-0 z-40 overflow-y-auto bg-ink px-6 pb-10 pt-28 lg:hidden"
          >
            <nav aria-label="Mobile" className="flex min-h-full flex-col">
              <ul className="border-t border-white/10">
                {navLinks.map((link, index) => {
                  const active = isActivePath(pathname, link.href);
                  return (
                    <motion.li
                      key={link.href}
                      initial={{ opacity: 0, y: reduceMotion ? 0 : 16 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.4, delay: 0.05 + index * 0.05, ease: "easeOut" }}
                      className="border-b border-white/10"
                    >
                      <Link
                        href={link.href}
                        onClick={closeMenus}
                        aria-current={active ? "page" : undefined}
                        className={`flex items-baseline gap-4 py-4 text-4xl font-medium tracking-tight transition-colors ${
                          active ? "text-green" : "text-white hover:text-green"
                        }`}
                      >
                        <span className="font-mono text-xs text-white/55">
                          {String(index + 1).padStart(2, "0")}
                        </span>
                        {link.label}
                      </Link>
                    </motion.li>
                  );
                })}
              </ul>

              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 0.4, delay: 0.35 }}
                className="mt-8"
              >
                <p className="eyebrow text-white/55">Partners</p>
                <ul className="mt-3 flex flex-wrap gap-2">
                  {partnerLinks.map((link) => (
                    <li key={link.href}>
                      <Link
                        href={link.href}
                        onClick={closeMenus}
                        className="inline-flex rounded-full border border-white/15 px-4 py-2 font-mono text-xs tracking-[0.18em] text-white/80 transition-colors hover:border-blue hover:text-white"
                      >
                        {link.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </motion.div>

              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 0.4, delay: 0.45 }}
                className="mt-auto flex flex-col gap-6 pt-12"
              >
                <Button href="/contact" onClick={closeMenus}>
                  Start a project
                </Button>
                <div className="flex flex-wrap items-center gap-x-6 gap-y-2 text-sm text-white/60">
                  <a href={`mailto:${contactEmail}`} className="hover:text-white">
                    {contactEmail}
                  </a>
                  {socialLinks.map((link) => (
                    <a key={link.label} href={link.href} target="_blank" rel="noreferrer" className="hover:text-white">
                      {link.label}
                    </a>
                  ))}
                </div>
              </motion.div>
            </nav>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </>
  );
}
