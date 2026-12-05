"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import "./Navbar.css";

const navigation = [
  { label: "Home", href: "/" },
  { label: "Profile", href: "/profile" },
  { label: "Projects", href: "/projects" },
  { label: "Press Kit", href: "/press" },
  { label: "Media", href: "/media" },
  { label: "Contact", href: "/contact" },
];

export default function Navbar() {
  const pathname = usePathname();
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    setMenuOpen(false);
  }, [pathname]);

  useEffect(() => {
    if (!menuOpen) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setMenuOpen(false);
    };

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", handleKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [menuOpen]);

  const handleHomeClick = (event: React.MouseEvent<HTMLAnchorElement>) => {
    setMenuOpen(false);

    if (pathname === "/") {
      event.preventDefault();
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  };

  return (
    <header className="site-header sticky top-0 z-50 w-full">
      <nav
        aria-label="Main navigation"
        className="relative z-10 mx-auto flex min-h-[104px] max-w-7xl items-center justify-between gap-6 px-6 py-5 lg:min-h-[110px] lg:px-22"
      >
        <Link
          href="/"
          onClick={handleHomeClick}
          className="flex shrink-0 items-center gap-2 font-heading text-lg font-semibold sm:gap-3 tracking-[0.13em] text-ink transition-colors hover:text-accent focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent sm:text-2xl"
        >
          <Image
            src="/logo/logo-champagne.png"
            alt=""
            width={334}
            height={360}
            priority
            className="h-10 w-auto md:h-14"
          />
          <span>
            SRIJITH<span className="text-muted"> POOSARLA</span>
          </span>
        </Link>

        <div className="hidden items-center gap-7 md:flex lg:gap-9">
          {navigation.map((item) => {
            const active = pathname === item.href;

            return (
              <Link
                key={item.label}
                href={item.href}
                onClick={item.href === "/" ? handleHomeClick : undefined}
                aria-current={active ? "page" : undefined}
                className={`relative py-2 text-[14px] font-medium uppercase tracking-[0.17em] transition-colors duration-300 after:absolute after:inset-x-0 after:bottom-0 after:h-px after:origin-left after:bg-accent after:transition-transform after:duration-300 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent ${
                  active
                    ? "text-ink after:scale-x-100"
                    : "text-muted hover:text-ink after:scale-x-0 hover:after:scale-x-100"
                }`}
              >
                {item.label}
              </Link>
            );
          })}
        </div>

        <button
          type="button"
          onClick={() => setMenuOpen((open) => !open)}
          aria-label={menuOpen ? "Close navigation menu" : "Open navigation menu"}
          aria-expanded={menuOpen}
          aria-controls="mobile-navigation"
          className="relative z-20 flex h-11 w-11 shrink-0 flex-col items-center justify-center gap-[6px] rounded-full border border-line text-ink transition-colors hover:border-accent hover:text-accent focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent md:hidden"
        >
          <span
            className={`h-px w-5 bg-current transition-transform duration-300 ${
              menuOpen ? "translate-y-[3.5px] rotate-45" : ""
            }`}
          />
          <span
            className={`h-px w-5 bg-current transition-transform duration-300 ${
              menuOpen ? "-translate-y-[3.5px] -rotate-45" : ""
            }`}
          />
        </button>
      </nav>

      <div
        id="mobile-navigation"
        className={`relative z-10 overflow-hidden border-t border-line bg-bg transition-[max-height,opacity] duration-300 md:hidden ${
          menuOpen ? "max-h-[28rem] opacity-100" : "max-h-0 border-t-0 opacity-0"
        }`}
        aria-hidden={!menuOpen}
      >
        <div className="mx-auto flex max-w-7xl flex-col px-6 pb-5 pt-2">
          {navigation.map((item) => (
            <Link
              key={item.label}
              href={item.href}
              tabIndex={menuOpen ? 0 : -1}
              onClick={item.href === "/" ? handleHomeClick : () => setMenuOpen(false)}
              aria-current={pathname === item.href ? "page" : undefined}
              className={`border-b border-line py-4 text-xs font-medium uppercase tracking-[0.2em] transition-colors last:border-b-0 ${
                pathname === item.href
                  ? "text-accent"
                  : "text-muted hover:text-ink"
              }`}
            >
              {item.label}
            </Link>
          ))}
        </div>
      </div>
    </header>
  );
}
