import { motion } from "framer-motion";
import { guarantees } from "@/content/site";
import { useReducedMotion } from "@/hooks/use-reduced-motion";

const Guarantees = () => {
  const reduced = useReducedMotion();

  return (
    <section
      aria-label="Engagement guarantees"
      className="overflow-x-clip border-b border-white/[0.08] bg-[#111114]/50 py-14 sm:py-16"
    >
      <div className="container">
        <div className="mb-8 flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <div className="mono-label mb-2 text-[#71717A]">Engagement Guarantees</div>
            <h2 className="text-xl font-semibold tracking-[-0.02em] text-[#F4F4F5] sm:text-2xl">
              Built for accountable studio delivery.
            </h2>
          </div>
          <span className="mono-label text-[#71717A]">Standard Across All Tracks</span>
        </div>

        <div className="grid divide-y divide-white/[0.08] overflow-hidden rounded-lg border border-white/[0.08] bg-[#09090B] sm:grid-cols-2 sm:divide-y-0 lg:grid-cols-4">
          {guarantees.map((item, index) => (
            <motion.div
              key={item.number}
              initial={reduced ? false : { opacity: 0, y: 8 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-40px" }}
              transition={{
                duration: reduced ? 0 : 0.18,
                delay: reduced ? 0 : index * 0.035,
                ease: "easeOut",
              }}
              className="flex flex-col justify-between p-5 sm:border-b sm:border-r sm:border-white/[0.08] sm:[&:nth-child(2n)]:border-r-0 sm:[&:nth-last-child(-n+2)]:border-b-0 lg:border-b-0 lg:[&:nth-child(2n)]:border-r lg:last:border-r-0"
            >
              <div>
                <div className="mono-label mb-3 flex items-center justify-between text-[#71717A]">
                  <span>{item.number}</span>
                  <span className="h-1.5 w-1.5 rounded-full bg-[#3B82F6]" aria-hidden="true" />
                </div>
                <h3 className="text-sm font-semibold tracking-[-0.01em] text-[#F4F4F5]">
                  {item.title}
                </h3>
                <p className="mt-2 text-xs leading-5 text-[#A1A1AA]">{item.description}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Guarantees;
