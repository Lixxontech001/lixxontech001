import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Download, Menu, X } from "lucide-react";
import { Button } from "@/components/ui/button";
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

  return (
    <header className="sticky top-0 z-50 h-16 border-b border-border bg-background/90 backdrop-blur-md">
      <div className="container flex h-full items-center justify-between gap-5">
        <a href="#home" className="flex shrink-0 items-center gap-2.5" aria-label="Lixxon Tech home">
          <span className="flex h-8 w-8 items-center justify-center border border-border font-mono text-[11px] font-semibold tracking-wider text-foreground">LT</span>
          <span className="font-display text-sm font-semibold text-foreground">Lixxon Tech</span>
        </a>

        <nav aria-label="Main navigation" className="hidden items-center gap-1 lg:flex">
          {links.map((link) => (
            <a key={link.href} href={link.href} className="rounded-sm px-3 py-2 text-sm text-muted-foreground transition-colors hover:text-foreground">
              {link.label}
            </a>
          ))}
        </nav>

        <div className="hidden shrink-0 items-center gap-3 md:flex">
          <a href={site.cv} download className="inline-flex items-center gap-1.5 px-2 py-2 text-sm text-muted-foreground transition-colors hover:text-foreground">
            <Download size={14} /> CV
          </a>
          <Button asChild size="sm" variant="default">
            <a href="#contact">Start a project</a>
          </Button>
        </div>

        <Button
          type="button"
          variant="ghost"
          size="icon"
          className="lg:hidden"
          onClick={() => setOpen((value) => !value)}
          aria-label={open ? "Close navigation menu" : "Open navigation menu"}
          aria-expanded={open}
          aria-controls="mobile-navigation"
        >
          {open ? <X /> : <Menu />}
        </Button>
      </div>

      <AnimatePresence>
        {open && (
          <motion.nav
            id="mobile-navigation"
            aria-label="Mobile navigation"
            initial={reduced ? undefined : { opacity: 0, y: -6 }}
            animate={{ opacity: 1, y: 0 }}
            exit={reduced ? undefined : { opacity: 0, y: -6 }}
            transition={{ duration: reduced ? 0 : 0.18, ease: "easeOut" }}
            className="absolute inset-x-0 top-full border-b border-border bg-background px-6 py-3 shadow-elevated lg:hidden"
          >
            <div className="container flex flex-col gap-1">
              {links.map((link) => (
                <a key={link.href} href={link.href} onClick={() => setOpen(false)} className="py-3 text-sm text-muted-foreground hover:text-foreground">
                  {link.label}
                </a>
              ))}
              <div className="flex items-center gap-3 border-t border-border pt-3">
                <a href={site.cv} download className="inline-flex min-h-10 items-center gap-2 text-sm text-muted-foreground">
                  <Download size={14} /> Download CV
                </a>
                <Button asChild size="sm" className="ml-auto">
                  <a href="#contact" onClick={() => setOpen(false)}>Start a project</a>
                </Button>
              </div>
            </div>
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  );
};

export default Navbar;
