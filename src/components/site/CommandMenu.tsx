import { useEffect, useState } from "react";
import {
  ArrowUpRight,
  Copy,
  Download,
  ExternalLink,
  FileCode2,
  Hash,
  Terminal,
} from "lucide-react";
import {
  CommandDialog,
  CommandEmpty,
  CommandGroup,
  CommandInput,
  CommandItem,
  CommandList,
  CommandSeparator,
  CommandShortcut,
} from "@/components/ui/command";
import { DialogDescription, DialogTitle } from "@/components/ui/dialog";
import { projects, site } from "@/content/site";
import { toast } from "sonner";

const sectionItems = [
  { label: "Selected Systems", href: "#systems", shortcut: "S" },
  { label: "Architecture Matrix", href: "#standards", shortcut: "M" },
  { label: "Capabilities & Pricing", href: "#capabilities", shortcut: "P" },
  { label: "Process", href: "#process", shortcut: "R" },
  { label: "Scope a Project", href: "#contact", shortcut: "C" },
] as const;

const CommandMenu = () => {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === "k") {
        event.preventDefault();
        setOpen((prev) => !prev);
      }
    };
    const onCustomOpen = () => setOpen(true);

    window.addEventListener("keydown", onKeyDown);
    window.addEventListener("lixxon:open-command", onCustomOpen);
    return () => {
      window.removeEventListener("keydown", onKeyDown);
      window.removeEventListener("lixxon:open-command", onCustomOpen);
    };
  }, []);

  const jumpTo = (href: string) => {
    setOpen(false);
    const id = href.replace("#", "");
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: "smooth" });
    } else {
      window.location.hash = href;
    }
  };

  const openDossier = (slug: string) => {
    setOpen(false);
    window.dispatchEvent(new CustomEvent("lixxon:open-dossier", { detail: slug }));
  };

  const copyEmail = async () => {
    setOpen(false);
    try {
      await navigator.clipboard.writeText(site.email);
      toast.success(`Email copied: ${site.email}`);
    } catch {
      toast.success(`Direct email: ${site.email}`);
    }
  };

  const openLixxonStudio = () => {
    setOpen(false);
    window.open(site.lixxonStudioUrl, "_blank", "noopener,noreferrer");
  };

  const downloadCv = () => {
    setOpen(false);
    const link = document.createElement("a");
    link.href = site.cv;
    link.download = "Olatoyosi_Ridwan_CV.pdf";
    document.body.appendChild(link);
    link.click();
    link.remove();
  };

  return (
    <CommandDialog open={open} onOpenChange={setOpen}>
      <DialogTitle className="sr-only">Lixxon Tech Command Palette</DialogTitle>
      <DialogDescription className="sr-only">
        Navigate sections, open system architecture dossiers, or run quick actions.
      </DialogDescription>
      <div className="border-b border-white/[0.08] bg-[#09090B]">
        <CommandInput
          placeholder="Type a command, system dossier, or section..."
          className="text-[#F4F4F5] placeholder:text-[#71717A]"
        />
      </div>
      <CommandList className="bg-[#09090B] text-[#F4F4F5]">
        <CommandEmpty className="py-8 text-center font-mono text-xs text-[#71717A]">
          No matching commands found.
        </CommandEmpty>

        <CommandGroup heading="Navigate Sections">
          {sectionItems.map((item) => (
            <CommandItem
              key={item.href}
              value={item.label}
              onSelect={() => jumpTo(item.href)}
              className="cursor-pointer rounded-md text-[#A1A1AA] aria-selected:bg-[#141418] aria-selected:text-[#F4F4F5]"
            >
              <Hash className="mr-2.5 h-3.5 w-3.5 text-[#3B82F6]" aria-hidden="true" />
              <span>{item.label}</span>
              <CommandShortcut className="font-mono text-[10px] text-[#71717A]">
                {item.shortcut}
              </CommandShortcut>
            </CommandItem>
          ))}
        </CommandGroup>

        <CommandSeparator className="bg-white/[0.08]" />

        <CommandGroup heading="System Architecture Dossiers">
          {projects.map((project) => (
            <CommandItem
              key={project.slug}
              value={`${project.title} ${project.category}`}
              onSelect={() => openDossier(project.slug)}
              className="cursor-pointer rounded-md text-[#A1A1AA] aria-selected:bg-[#141418] aria-selected:text-[#F4F4F5]"
            >
              <FileCode2 className="mr-2.5 h-3.5 w-3.5 text-[#60A5FA]" aria-hidden="true" />
              <span className="truncate">{project.title}</span>
              <CommandShortcut className="font-mono text-[10px] text-[#71717A]">
                Dossier
              </CommandShortcut>
            </CommandItem>
          ))}
        </CommandGroup>

        <CommandSeparator className="bg-white/[0.08]" />

        <CommandGroup heading="Quick Actions">
          <CommandItem
            value={`Copy direct email ${site.email}`}
            onSelect={copyEmail}
            className="cursor-pointer rounded-md text-[#A1A1AA] aria-selected:bg-[#141418] aria-selected:text-[#F4F4F5]"
          >
            <Copy className="mr-2.5 h-3.5 w-3.5 text-[#10B981]" aria-hidden="true" />
            <span>Copy Direct Email ({site.email})</span>
            <CommandShortcut className="font-mono text-[10px] text-[#71717A]">
              Clipboard
            </CommandShortcut>
          </CommandItem>

          <CommandItem
            value="Open Lixxon Studio live"
            onSelect={openLixxonStudio}
            className="cursor-pointer rounded-md text-[#A1A1AA] aria-selected:bg-[#141418] aria-selected:text-[#F4F4F5]"
          >
            <ExternalLink className="mr-2.5 h-3.5 w-3.5 text-[#60A5FA]" aria-hidden="true" />
            <span>Open Lixxon Studio Live</span>
            <CommandShortcut className="font-mono text-[10px] text-[#71717A]">
              External <ArrowUpRight className="inline h-3 w-3" />
            </CommandShortcut>
          </CommandItem>

          <CommandItem
            value="Download CV PDF"
            onSelect={downloadCv}
            className="cursor-pointer rounded-md text-[#A1A1AA] aria-selected:bg-[#141418] aria-selected:text-[#F4F4F5]"
          >
            <Download className="mr-2.5 h-3.5 w-3.5 text-[#A1A1AA]" aria-hidden="true" />
            <span>Download CV (/cv.pdf)</span>
            <CommandShortcut className="font-mono text-[10px] text-[#71717A]">
              PDF
            </CommandShortcut>
          </CommandItem>
        </CommandGroup>
      </CommandList>

      <div className="flex items-center justify-between border-t border-white/[0.08] bg-[#111114] px-3 py-2 font-mono text-[10.5px] text-[#71717A]">
        <span className="inline-flex items-center gap-1.5">
          <Terminal size={12} className="text-[#3B82F6]" aria-hidden="true" />
          Lixxon Tech Studio Index
        </span>
        <span>↑↓ Select · ↵ Run · Esc Close</span>
      </div>
    </CommandDialog>
  );
};

export default CommandMenu;
