import { ArrowUp } from "lucide-react";
import { site } from "@/content/site";

const Footer = () => (
  <footer className="border-t border-border bg-card py-6">
    <div className="container flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-center">
      <p className="text-xs text-muted-foreground">{site.brand} © 2026 · {site.owner}</p>
      <a href="#home" className="inline-flex min-h-9 items-center gap-2 text-xs text-muted-foreground transition-colors hover:text-foreground"><ArrowUp size={14} /> Back to top</a>
    </div>
  </footer>
);

export default Footer;
