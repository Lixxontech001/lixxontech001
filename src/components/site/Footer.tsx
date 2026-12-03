import { site } from "@/content/site";

const Footer = () => (
  <footer className="border-t border-white/[0.08] bg-[#09090B] pb-24 pt-7 md:pb-7">
    <div className="container flex flex-col items-start justify-between gap-3 sm:flex-row sm:items-center">
      <p className="font-mono text-xs text-[#71717A]">
        {site.brand} © {site.copyrightYear} · {site.owner}
      </p>
      <a
        href="#home"
        className="inline-flex items-center gap-1.5 font-mono text-xs text-[#A1A1AA] transition-colors duration-150 hover:text-[#F4F4F5]"
      >
        Back to top ↑
      </a>
    </div>
  </footer>
);

export default Footer;
