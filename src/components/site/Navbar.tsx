import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Download, Menu, Search, X } from "lucide-react";
import { site } from "@/content/site";
import { useReducedMotion } from "@/hooks/use-reduced-motion";

const links = [
  { href: "#capabilities", label: "Capabilities" },
  { href: "#systems", label: "Systems" },
  { href: "#process", label: "Process" },
  { href: "#about", label: "About" },
  { href: "#contact", label: "Contact" },
];

const Navbar = () => {
  const [open, setOpen] = useState(false);
  const reduced = useReducedMotion();

  useEffect(() => {
    if (!open) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [open]);

  const openCommandPalette = () => {
    setOpen(false);
    window.dispatchEvent(new CustomEvent("lixxon:open-command"));
  };

  return (
    <header className="sticky top-0 z-50 h-16 border-b border-white/[0.08] bg-[#09090B]/80 backdrop-blur-md">
      <div className="container flex h-full items-center justify-between gap-4">
        <a
          href="#home"
          className="group flex shrink-0 items-center gap-2.5 focus-visible:outline-none"
          aria-label="Lixxon Tech home"
        >
          <span
            aria-hidden="true"
            className="flex h-8 w-8 items-center justify-center rounded-md border border-white/[0.12] bg-[#111114] font-mono text-[11px] font-semibold tracking-[0.06em] text-[#F4F4F5] transition-colors group-hover:border-white/[0.24]"
          >
            {site.monogram}
          </span>
          <span className="text-sm font-semibold tracking-[-0.02em] text-[#F4F4F5]">
            {site.brand}
          </span>
        </a>

        <nav aria-label="Main navigation" className="hidden items-center gap-1 md:flex">
          {links.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="rounded-md px-3 py-2 text-[13px] font-medium text-[#A1A1AA] transition-colors duration-150 hover:text-[#F4F4F5]"
            >
              {link.label}
            </a>
          ))}
        </nav>

        <div className="hidden shrink-0 items-center gap-3 md:flex">
          <button
            type="button"
            onClick={openCommandPalette}
            aria-label="Open command menu (Cmd+K or Ctrl+K)"
            className="inline-flex h-8 items-center gap-1.5 rounded-md border border-white/[0.1] bg-[#111114] px-2.5 font-mono text-[11px] text-[#A1A1AA] transition-colors duration-150 hover:border-white/[0.2] hover:text-[#F4F4F5]"
          >
            <Search size={12} aria-hidden="true" />
            <span>⌘K</span>
          </button>

          <a
            href={site.cv}
            download
            className="inline-flex items-center gap-1.5 px-1 text-[13px] font-medium text-[#A1A1AA] transition-colors duration-150 hover:text-[#F4F4F5]"
          >
            <Download size={14} aria-hidden="true" />
            CV
          </a>
          <a
            href="#contact"
            className="inline-flex h-9 items-center justify-center rounded-md bg-zinc-100 px-4 text-[13px] font-semibold text-zinc-950 transition-colors duration-150 hover:bg-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#3B82F6]"
          >
            Start a Project
          </a>
        </div>

        <div className="flex items-center gap-2 md:hidden">
          <button
            type="button"
            onClick={openCommandPalette}
            aria-label="Open command menu"
            className="inline-flex h-11 items-center gap-1.5 rounded-md border border-white/[0.08] bg-[#111114] px-3 font-mono text-[11px] text-[#A1A1AA] transition-colors hover:border-white/[0.18] hover:text-[#F4F4F5]"
          >
            <Search size={13} aria-hidden="true" />
            <span>⌘K</span>
          </button>
          <button
            type="button"
            className="inline-flex h-11 w-11 items-center justify-center rounded-md border border-white/[0.08] bg-[#111114] text-[#F4F4F5] transition-colors hover:border-white/[0.18]"
            onClick={() => setOpen((value) => !value)}
            aria-label={open ? "Close navigation menu" : "Open navigation menu"}
            aria-expanded={open}
            aria-controls="mobile-navigation"
          >
            {open ? <X size={18} /> : <Menu size={18} />}
          </button>
        </div>
      </div>

      <AnimatePresence>
        {open && (
          <motion.nav
            id="mobile-navigation"
            aria-label="Mobile navigation"
            initial={reduced ? false : { opacity: 0, y: -6 }}
            animate={{ opacity: 1, y: 0 }}
            exit={reduced ? undefined : { opacity: 0, y: -6 }}
            transition={{ duration: reduced ? 0 : 0.16, ease: "easeOut" }}
            className="absolute inset-x-0 top-full border-b border-white/[0.08] bg-[#09090B]/95 backdrop-blur-md md:hidden"
          >
            <div className="container flex flex-col py-3">
              {links.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={() => setOpen(false)}
                  className="flex min-h-[44px] items-center border-b border-white/[0.05] text-sm font-medium text-[#A1A1AA] transition-colors last:border-b-0 hover:text-[#F4F4F5]"
                >
                  {link.label}
                </a>
              ))}
              <div className="mt-2 flex items-center justify-between gap-3 border-t border-white/[0.08] pt-3">
                <a
                  href={site.cv}
                  download
                  onClick={() => setOpen(false)}
                  className="inline-flex min-h-[44px] items-center gap-2 text-sm text-[#A1A1AA] hover:text-[#F4F4F5]"
                >
                  <Download size={14} aria-hidden="true" /> Download CV
                </a>
                <a
                  href="#contact"
                  onClick={() => setOpen(false)}
                  className="inline-flex min-h-[44px] items-center justify-center rounded-md bg-zinc-100 px-4 text-sm font-semibold text-zinc-950 transition-colors hover:bg-white"
                >
                  Start a Project
                </a>
              </div>
            </div>
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  );
};

export default Navbar;
