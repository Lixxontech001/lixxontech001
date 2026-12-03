import { useState } from "react";
import { motion } from "framer-motion";
import { aboutContent, site } from "@/content/site";
import { useReducedMotion } from "@/hooks/use-reduced-motion";

const About = () => {
  const reduced = useReducedMotion();
  const [imageError, setImageError] = useState(false);
  const showPortrait = Boolean(site.portraitUrl) && !imageError;

  return (
    <section
      id="about"
      className="section-anchor overflow-x-clip border-b border-white/[0.08] bg-[#111114]/40 py-16 sm:py-24"
    >
      <div className="container grid items-start gap-10 lg:grid-cols-12 lg:gap-14">
        {/* Left: Developer Profile Specification Card */}
        <motion.aside
          initial={reduced ? false : { opacity: 0, y: 10 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-60px" }}
          transition={{ duration: reduced ? 0 : 0.22, ease: "easeOut" }}
          className="lg:col-span-5"
        >
          <div className="overflow-hidden rounded-lg border border-white/[0.08] bg-[#111114]">
            <div className="blueprint-grid border-b border-white/[0.08] p-4 sm:p-5">
              {showPortrait ? (
                <div className="mx-auto max-w-[360px] lg:max-w-none">
                  <img
                    src={site.portraitUrl}
                    alt={`${site.owner}, ${site.role}`}
                    onError={() => setImageError(true)}
                    className="aspect-square w-full rounded-lg border border-white/10 object-cover object-top"
                    loading="lazy"
                    decoding="async"
                  />
                </div>
              ) : (
                <div className="flex aspect-square w-full flex-col items-center justify-center rounded-lg border border-white/10 bg-[#09090B]/60 p-6 text-center">
                  <div className="flex h-16 w-16 items-center justify-center rounded-md border border-white/[0.14] bg-[#09090B] font-mono text-lg font-semibold tracking-[0.08em] text-[#F4F4F5]">
                    {site.monogram}
                  </div>
                  <div className="mt-4 text-sm font-semibold tracking-[-0.01em] text-[#F4F4F5]">
                    {site.owner}
                  </div>
                  <div className="mono-label mt-1 text-[#71717A]">
                    SYS.PROFILE · {site.role}
                  </div>
                </div>
              )}
            </div>

            <div className="divide-y divide-white/[0.08]">
              {aboutContent.specRows.map((row) => (
                <div
                  key={row.label}
                  className="flex items-center justify-between gap-4 px-4 py-3.5 sm:px-5"
                >
                  <span className="mono-label shrink-0 text-[#71717A]">{row.label}</span>
                  <span className="inline-flex items-center gap-2 text-right text-xs font-medium text-[#F4F4F5]">
                    {"active" in row && row.active && (
                      <span
                        className="status-pulse h-1.5 w-1.5 shrink-0 rounded-full bg-[#10B981]"
                        aria-hidden="true"
                      />
                    )}
                    {row.value}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </motion.aside>

        {/* Right: Confident Engineer Bio */}
        <motion.div
          initial={reduced ? false : { opacity: 0, y: 10 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-60px" }}
          transition={{ duration: reduced ? 0 : 0.22, delay: reduced ? 0 : 0.04, ease: "easeOut" }}
          className="lg:col-span-7"
        >
          <div className="mono-label mb-3 text-[#71717A]">About</div>
          <h2 className="max-w-2xl text-3xl font-semibold tracking-[-0.03em] text-[#F4F4F5] sm:text-4xl lg:text-[2.5rem] lg:leading-[1.12]">
            {aboutContent.heading}
          </h2>
          <div className="mt-7 max-w-2xl space-y-5 text-[15px] leading-7 text-[#A1A1AA] sm:text-base">
            {aboutContent.paragraphs.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default About;
