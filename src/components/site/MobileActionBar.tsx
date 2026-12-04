import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowRight, Layers } from "lucide-react";
import { useReducedMotion } from "@/hooks/use-reduced-motion";

const MobileActionBar = () => {
  const [pastHero, setPastHero] = useState(false);
  const [contactInView, setContactInView] = useState(false);
  const reduced = useReducedMotion();

  useEffect(() => {
    const heroEl = document.getElementById("home");
    const contactEl = document.getElementById("contact");

    if (typeof IntersectionObserver !== "undefined" && heroEl && contactEl) {
      const heroObserver = new IntersectionObserver(
        ([entry]) => {
          setPastHero(!entry.isIntersecting && entry.boundingClientRect.top < 0);
        },
        { threshold: 0.05 },
      );

      const contactObserver = new IntersectionObserver(
        ([entry]) => {
          setContactInView(entry.isIntersecting);
        },
        { threshold: 0.08 },
      );

      heroObserver.observe(heroEl);
      contactObserver.observe(contactEl);
      return () => {
        heroObserver.disconnect();
        contactObserver.disconnect();
      };
    }

    const onScroll = () => {
      const y = window.scrollY;
      setPastHero(y > 420);
      if (contactEl) {
        const rect = contactEl.getBoundingClientRect();
        setContactInView(rect.top < window.innerHeight && rect.bottom > 0);
      }
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const visible = pastHero && !contactInView;

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          initial={reduced ? false : { opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          exit={reduced ? undefined : { opacity: 0, y: 16 }}
          transition={{ duration: reduced ? 0 : 0.18, ease: "easeOut" }}
          className="fixed inset-x-0 bottom-0 z-40 border-t border-white/[0.08] bg-[#09090B]/92 px-4 pt-2.5 pb-[max(0.75rem,env(safe-area-inset-bottom))] backdrop-blur-md md:hidden"
          aria-label="Mobile quick actions"
        >
          <div className="mx-auto grid max-w-md grid-cols-2 gap-2.5">
            <a
              href="#systems"
              className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-md border border-white/[0.12] bg-[#111114] px-3 text-xs font-medium text-[#F4F4F5] transition-colors hover:border-white/[0.24]"
            >
              <Layers size={14} className="text-[#A1A1AA]" aria-hidden="true" />
              View Systems
            </a>
            <a
              href="#contact"
              className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-md bg-zinc-100 px-3 text-xs font-semibold text-zinc-950 transition-colors hover:bg-white"
            >
              Scope a Project
              <ArrowRight size={14} aria-hidden="true" />
            </a>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

export default MobileActionBar;
