import { useEffect, useState, type FormEvent } from "react";
import {
  ArrowRight,
  Check,
  Copy,
  FileText,
  Github,
  Linkedin,
  Mail,
  MessageCircle,
} from "lucide-react";
import { z } from "zod";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { budgetRanges, services, site } from "@/content/site";
import { toast } from "sonner";

const contactSchema = z.object({
  name: z.string().trim().min(1, "Enter your name").max(100),
  email: z.string().trim().email("Enter a valid email address").max(255),
  projectType: z.string().trim().min(1, "Select a system or project track").max(120),
  budget: z.string().trim().min(1, "Select a budget range").max(80),
  message: z.string().trim().min(10, "Include a brief project summary (10+ characters)").max(1500),
});

type FormState = {
  name: string;
  email: string;
  projectType: string;
  budget: string;
  message: string;
};

type FormErrors = Partial<Record<keyof FormState, string>>;

const initialForm: FormState = {
  name: "",
  email: "",
  projectType: "",
  budget: "",
  message: "",
};

const Contact = () => {
  const [form, setForm] = useState<FormState>(initialForm);
  const [errors, setErrors] = useState<FormErrors>({});
  const [submittedBrief, setSubmittedBrief] = useState<{
    mailtoUrl: string;
    plainText: string;
    track: string;
  } | null>(null);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    const handleTrack = (event: Event) => {
      const customEvent = event as CustomEvent<string>;
      if (typeof customEvent.detail === "string") {
        setForm((current) => ({ ...current, projectType: customEvent.detail }));
        setErrors((current) => ({ ...current, projectType: undefined }));
        setSubmittedBrief(null);
      }
    };
    window.addEventListener("lixxon:select-track", handleTrack);
    return () => window.removeEventListener("lixxon:select-track", handleTrack);
  }, []);

  const update = (key: keyof FormState, value: string) => {
    setForm((current) => ({ ...current, [key]: value }));
    if (errors[key]) {
      setErrors((current) => ({ ...current, [key]: undefined }));
    }
  };

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const result = contactSchema.safeParse(form);
    if (!result.success) {
      const fieldErrors: FormErrors = {};
      for (const issue of result.error.issues) {
        const field = issue.path[0] as keyof FormState | undefined;
        if (field && !fieldErrors[field]) {
          fieldErrors[field] = issue.message;
        }
      }
      setErrors(fieldErrors);
      toast.error(result.error.issues[0]?.message ?? "Check the highlighted fields.");
      return;
    }

    const plainText = [
      `Name: ${result.data.name}`,
      `Email: ${result.data.email}`,
      `System / Project Track: ${result.data.projectType}`,
      `Budget Range: ${result.data.budget}`,
      "",
      result.data.message,
    ].join("\n");

    const subject = encodeURIComponent(`Technical Scoping · ${result.data.projectType}`);
    const body = encodeURIComponent(plainText);
    const mailtoUrl = `mailto:${site.email}?subject=${subject}&body=${body}`;

    setErrors({});
    setSubmittedBrief({
      mailtoUrl,
      plainText,
      track: result.data.projectType,
    });
    window.location.href = mailtoUrl;
    toast.success("Project brief prepared and email draft triggered.");
  };

  const handleCopyBrief = async () => {
    if (!submittedBrief) return;
    try {
      await navigator.clipboard.writeText(submittedBrief.plainText);
      setCopied(true);
      toast.success("Brief copied to clipboard.");
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      toast.error("Unable to access clipboard.");
    }
  };

  return (
    <section id="contact" className="section-anchor py-20 sm:py-24">
      <div className="container">
        <div className="mb-12 max-w-2xl">
          <div className="mono-label mb-3 text-[#71717A]">Contact</div>
          <h2 className="text-3xl font-semibold tracking-[-0.03em] text-[#F4F4F5] sm:text-4xl lg:text-[2.65rem] lg:leading-[1.12]">
            Scope a system or schedule a technical call.
          </h2>
          <p className="mt-4 text-sm leading-6 text-[#A1A1AA]">
            Share the system constraints, current bottleneck, and target timeline. Every inquiry gets a direct engineering response.
          </p>
        </div>

        <div className="grid gap-10 border-t border-white/[0.08] pt-10 lg:grid-cols-12 lg:gap-14">
          {/* Left: Direct Channels */}
          <aside className="lg:col-span-5">
            <a
              href={`mailto:${site.email}`}
              className="group flex items-start gap-3.5 rounded-lg border border-white/[0.08] bg-[#111114] p-4 transition-colors duration-150 hover:border-white/[0.18]"
            >
              <Mail size={17} className="mt-0.5 shrink-0 text-[#3B82F6]" aria-hidden="true" />
              <span className="min-w-0">
                <span className="mono-label block text-[#71717A]">Direct Email</span>
                <span className="mt-1 block truncate text-sm font-medium text-[#F4F4F5] group-hover:text-[#60A5FA]">
                  {site.email}
                </span>
              </span>
            </a>

            <div className="mt-4 grid grid-cols-1 gap-2.5 sm:grid-cols-2">
              <a
                href={site.github}
                target="_blank"
                rel="noreferrer noopener"
                className="inline-flex h-10 items-center gap-2 rounded-md border border-white/[0.08] bg-[#111114] px-3.5 text-xs font-medium text-[#F4F4F5] transition-colors duration-150 hover:border-white/[0.18]"
              >
                <Github size={14} className="text-[#A1A1AA]" aria-hidden="true" />
                GitHub · {site.githubHandle}
              </a>
              <a
                href={site.linkedin}
                target="_blank"
                rel="noreferrer noopener"
                className="inline-flex h-10 items-center gap-2 rounded-md border border-white/[0.08] bg-[#111114] px-3.5 text-xs font-medium text-[#F4F4F5] transition-colors duration-150 hover:border-white/[0.18]"
              >
                <Linkedin size={14} className="text-[#A1A1AA]" aria-hidden="true" />
                LinkedIn
              </a>
              <a
                href={site.whatsapp}
                target="_blank"
                rel="noreferrer noopener"
                className="inline-flex h-10 items-center gap-2 rounded-md border border-white/[0.08] bg-[#111114] px-3.5 text-xs font-medium text-[#F4F4F5] transition-colors duration-150 hover:border-white/[0.18]"
              >
                <MessageCircle size={14} className="text-[#A1A1AA]" aria-hidden="true" />
                WhatsApp
              </a>
              <a
                href={site.cv}
                download
                className="inline-flex h-10 items-center gap-2 rounded-md border border-white/[0.08] bg-[#111114] px-3.5 text-xs font-medium text-[#F4F4F5] transition-colors duration-150 hover:border-white/[0.18]"
              >
                <FileText size={14} className="text-[#A1A1AA]" aria-hidden="true" />
                Download CV
              </a>
            </div>

            <div className="mt-6 rounded-lg border border-white/[0.08] bg-[#141418] p-4">
              <div className="mono-label flex items-center gap-2 text-[#A1A1AA]">
                <span className="h-1.5 w-1.5 rounded-full bg-[#10B981]" aria-hidden="true" />
                Availability &amp; Timezone
              </div>
              <p className="mt-2 text-xs leading-5 text-[#A1A1AA]">{site.timezoneNote}</p>
            </div>
          </aside>

          {/* Right: Project Inquiry Form */}
          <div className="lg:col-span-7">
            {submittedBrief ? (
              <div
                role="status"
                aria-live="polite"
                className="rounded-lg border border-white/[0.12] bg-[#111114] p-6 sm:p-8"
              >
                <div className="inline-flex items-center gap-2 rounded-full border border-[#10B981]/30 bg-[#10B981]/10 px-3 py-1 font-mono text-[11px] text-[#10B981]">
                  <Check size={13} aria-hidden="true" />
                  Brief Ready
                </div>
                <h3 className="mt-4 text-xl font-semibold tracking-[-0.02em] text-[#F4F4F5]">
                  Project brief prepared for {submittedBrief.track}
                </h3>
                <p className="mt-2 text-sm leading-6 text-[#A1A1AA]">
                  Your email client should open with the pre-filled engineering brief. If it didn’t open automatically, copy the brief below or send directly to{" "}
                  <a href={`mailto:${site.email}`} className="text-[#F4F4F5] underline underline-offset-4">
                    {site.email}
                  </a>
                  .
                </p>

                <pre className="mt-5 max-h-44 overflow-y-auto whitespace-pre-wrap rounded-md border border-white/[0.08] bg-[#09090B] p-4 font-mono text-xs leading-5 text-[#A1A1AA]">
                  {submittedBrief.plainText}
                </pre>

                <div className="mt-5 flex flex-wrap items-center gap-3">
                  <button
                    type="button"
                    onClick={handleCopyBrief}
                    className="inline-flex h-10 items-center gap-2 rounded-md bg-zinc-100 px-4 text-xs font-semibold text-zinc-950 transition-colors hover:bg-white"
                  >
                    {copied ? <Check size={14} /> : <Copy size={14} />}
                    {copied ? "Copied" : "Copy Brief"}
                  </button>
                  <a
                    href={submittedBrief.mailtoUrl}
                    className="inline-flex h-10 items-center gap-2 rounded-md border border-white/[0.12] bg-[#09090B] px-4 text-xs font-medium text-[#F4F4F5] transition-colors hover:border-white/[0.24]"
                  >
                    Re-open Email Draft
                  </a>
                  <button
                    type="button"
                    onClick={() => {
                      setSubmittedBrief(null);
                      setForm(initialForm);
                    }}
                    className="ml-auto text-xs font-medium text-[#A1A1AA] transition-colors hover:text-[#F4F4F5]"
                  >
                    Edit or send another
                  </button>
                </div>
              </div>
            ) : (
              <form
                onSubmit={handleSubmit}
                noValidate
                className="space-y-5 rounded-lg border border-white/[0.08] bg-[#111114] p-6 sm:p-8"
              >
                <div className="grid gap-4 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="contact-name"
                      className="mono-label mb-2 block text-[#A1A1AA]"
                    >
                      Name
                    </label>
                    <Input
                      id="contact-name"
                      value={form.name}
                      onChange={(event) => update("name", event.target.value)}
                      placeholder="Your name"
                      maxLength={100}
                      aria-invalid={Boolean(errors.name)}
                      aria-describedby={errors.name ? "contact-name-error" : undefined}
                      className="h-11 rounded-md border-white/[0.1] bg-[#09090B] text-sm text-[#F4F4F5] placeholder:text-[#71717A] focus-visible:border-[#3B82F6] focus-visible:ring-[#3B82F6]"
                    />
                    {errors.name && (
                      <p id="contact-name-error" role="alert" className="mt-1.5 text-xs text-red-400">
                        {errors.name}
                      </p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="contact-email"
                      className="mono-label mb-2 block text-[#A1A1AA]"
                    >
                      Email
                    </label>
                    <Input
                      id="contact-email"
                      type="email"
                      value={form.email}
                      onChange={(event) => update("email", event.target.value)}
                      placeholder="you@company.com"
                      maxLength={255}
                      aria-invalid={Boolean(errors.email)}
                      aria-describedby={errors.email ? "contact-email-error" : undefined}
                      className="h-11 rounded-md border-white/[0.1] bg-[#09090B] text-sm text-[#F4F4F5] placeholder:text-[#71717A] focus-visible:border-[#3B82F6] focus-visible:ring-[#3B82F6]"
                    />
                    {errors.email && (
                      <p id="contact-email-error" role="alert" className="mt-1.5 text-xs text-red-400">
                        {errors.email}
                      </p>
                    )}
                  </div>
                </div>

                <div className="grid gap-4 sm:grid-cols-2">
                  <div>
                    <label
                      id="contact-track-label"
                      htmlFor="contact-track"
                      className="mono-label mb-2 block text-[#A1A1AA]"
                    >
                      System / Project Track
                    </label>
                    <Select
                      value={form.projectType}
                      onValueChange={(value) => update("projectType", value)}
                    >
                      <SelectTrigger
                        id="contact-track"
                        aria-labelledby="contact-track-label"
                        aria-invalid={Boolean(errors.projectType)}
                        className="h-11 rounded-md border-white/[0.1] bg-[#09090B] text-sm text-[#F4F4F5] focus:ring-[#3B82F6]"
                      >
                        <SelectValue placeholder="Select a capability track" />
                      </SelectTrigger>
                      <SelectContent className="border-white/[0.12] bg-[#111114] text-[#F4F4F5]">
                        {services.map((service) => (
                          <SelectItem key={service.title} value={service.title}>
                            {service.title}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                    {errors.projectType && (
                      <p role="alert" className="mt-1.5 text-xs text-red-400">
                        {errors.projectType}
                      </p>
                    )}
                  </div>

                  <div>
                    <label
                      id="contact-budget-label"
                      htmlFor="contact-budget"
                      className="mono-label mb-2 block text-[#A1A1AA]"
                    >
                      Budget Range
                    </label>
                    <Select
                      value={form.budget}
                      onValueChange={(value) => update("budget", value)}
                    >
                      <SelectTrigger
                        id="contact-budget"
                        aria-labelledby="contact-budget-label"
                        aria-invalid={Boolean(errors.budget)}
                        className="h-11 rounded-md border-white/[0.1] bg-[#09090B] text-sm text-[#F4F4F5] focus:ring-[#3B82F6]"
                      >
                        <SelectValue placeholder="Select budget range" />
                      </SelectTrigger>
                      <SelectContent className="border-white/[0.12] bg-[#111114] text-[#F4F4F5]">
                        {budgetRanges.map((range) => (
                          <SelectItem key={range} value={range}>
                            {range}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                    {errors.budget && (
                      <p role="alert" className="mt-1.5 text-xs text-red-400">
                        {errors.budget}
                      </p>
                    )}
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="contact-message"
                    className="mono-label mb-2 block text-[#A1A1AA]"
                  >
                    Project Brief
                  </label>
                  <Textarea
                    id="contact-message"
                    value={form.message}
                    onChange={(event) => update("message", event.target.value)}
                    placeholder="Describe the workflow, API requirements, current stack, or target launch window..."
                    maxLength={1500}
                    rows={5}
                    aria-invalid={Boolean(errors.message)}
                    aria-describedby={errors.message ? "contact-message-error" : undefined}
                    className="resize-y rounded-md border-white/[0.1] bg-[#09090B] text-sm text-[#F4F4F5] placeholder:text-[#71717A] focus-visible:border-[#3B82F6] focus-visible:ring-[#3B82F6]"
                  />
                  {errors.message && (
                    <p id="contact-message-error" role="alert" className="mt-1.5 text-xs text-red-400">
                      {errors.message}
                    </p>
                  )}
                </div>

                <div className="flex flex-wrap items-center justify-between gap-4 pt-1">
                  <button
                    type="submit"
                    className="inline-flex h-11 items-center justify-center gap-2 rounded-md bg-zinc-100 px-5 text-sm font-semibold text-zinc-950 transition-colors duration-150 hover:bg-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#3B82F6]"
                  >
                    Start a Project
                    <ArrowRight size={15} aria-hidden="true" />
                  </button>
                  <span className="font-mono text-[11px] text-[#71717A]">
                    Prepares an email draft to {site.email}
                  </span>
                </div>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
