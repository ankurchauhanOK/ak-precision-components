"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import {
  HomeIcon,
  CodeBracketIcon,
  UserGroupIcon,
  FolderIcon,
  BuildingOffice2Icon,
  EnvelopeIcon,
  Bars3Icon,
  XMarkIcon,
  ArrowRightIcon,
} from "@heroicons/react/24/outline";
import { site } from "@/data/smartFactory";

const navLinks = [
  { label: "Home", href: "/", icon: HomeIcon },
  { label: "Software", href: "/software", icon: CodeBracketIcon },
  { label: "Industrial Partner Network", href: "/partner-network", icon: UserGroupIcon },
  { label: "Projects", href: "/projects", icon: FolderIcon },
  { label: "About", href: "/about", icon: BuildingOffice2Icon },
  { label: "Contact", href: "/contact", icon: EnvelopeIcon },
];

function Logo() {
  return (
    <Link href="/" className="block">
      <span className="font-sans text-[32px] font-semibold leading-none tracking-[-0.04em] text-deep-forest sm:text-[36px]">
        AKPC
      </span>
    </Link>
  );
}

function SidebarNav({ pathname, onNavigate }: { pathname: string; onNavigate?: () => void }) {
  const isActive = (href: string) =>
    href === "/" ? pathname === "/" : pathname.startsWith(href);

  return (
    <nav className="flex-1 space-y-1 px-2 pt-6">
      {navLinks.map((link) => {
        const active = isActive(link.href);
        return (
          <Link
            key={link.href}
            href={link.href}
            onClick={onNavigate}
            aria-current={active ? "page" : undefined}
            className={`nav-item flex h-[52px] w-full items-center gap-3 rounded-full px-3 text-[15px] transition-colors duration-200 min-[1280px]:text-base ${
              active
                ? "border border-white/50 bg-white/65 text-forest shadow-btn"
                : "text-nav-text hover:bg-white/45 hover:text-ink"
            }`}
          >
            <link.icon
              className={`h-5 w-5 flex-shrink-0 ${
                active ? "text-forest" : "text-nav-icon"
              }`}
            />
            <span className="min-w-0 leading-tight">{link.label}</span>
          </Link>
        );
      })}
    </nav>
  );
}

function SidebarFooter() {
  return (
    <div className="px-4 pb-6 pt-4">
      <p className="meta-label px-2 text-nav-text">Let&apos;s talk</p>
      <Link
        href="/contact"
        className="mt-3 flex h-[52px] items-center justify-center gap-2 rounded-full border border-white/50 bg-white/65 px-4 text-[15px] font-medium tracking-[-0.01em] text-forest shadow-btn transition-colors duration-200 hover:bg-white"
      >
        Talk to AKPC
        <ArrowRightIcon className="h-4 w-4" />
      </Link>
      <p className="mt-4 px-2 text-xs leading-relaxed text-nav-icon">{site.location}</p>
    </div>
  );
}

export default function Sidebar() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [prevPath, setPrevPath] = useState(pathname);

  if (pathname !== prevPath) {
    setPrevPath(pathname);
    setOpen(false);
  }

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  return (
    <>
      <header className="sticky top-0 z-50 border-b border-line bg-viewport-bg/95 backdrop-blur-md lg:hidden">
        <div className="flex h-16 items-center justify-between px-5">
          <Logo />
          <button
            type="button"
            onClick={() => setOpen(true)}
            aria-label="Open menu"
            className="rounded-full p-2 text-deep-forest transition-colors hover:bg-white/60"
          >
            <Bars3Icon className="h-6 w-6" />
          </button>
        </div>
      </header>

      <aside className="hidden w-[268px] flex-col bg-viewport-bg lg:flex min-[1280px]:w-[284px] min-[1440px]:w-[300px]">
        <div className="px-5 pb-4 pt-8">
          <Logo />
        </div>
        <SidebarNav pathname={pathname} />
        <SidebarFooter />
      </aside>

      <AnimatePresence>
        {open && (
          <>
            <motion.div
              className="fixed inset-0 z-50 bg-deep-forest/35 backdrop-blur-sm lg:hidden"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.2 }}
              onClick={() => setOpen(false)}
              aria-hidden
            />
            <motion.aside
              className="fixed inset-y-0 left-0 z-50 flex w-[300px] max-w-[86vw] flex-col bg-viewport-bg lg:hidden"
              initial={{ x: -300 }}
              animate={{ x: 0 }}
              exit={{ x: -300 }}
              transition={{ duration: 0.25, ease: [0.22, 0.61, 0.36, 1] }}
            >
              <div className="flex items-center justify-between px-5 pb-4 pt-8">
                <Logo />
                <button
                  type="button"
                  onClick={() => setOpen(false)}
                  aria-label="Close menu"
                  className="rounded-full p-2 text-deep-forest transition-colors hover:bg-white/60"
                >
                  <XMarkIcon className="h-6 w-6" />
                </button>
              </div>
              <SidebarNav pathname={pathname} onNavigate={() => setOpen(false)} />
              <SidebarFooter />
            </motion.aside>
          </>
        )}
      </AnimatePresence>
    </>
  );
}
