import { useEffect, useMemo, useState, type FormEvent } from "react";
import {
  ArrowLeft,
  ArrowRight,
  Check,
  Copy,
  ExternalLink,
  FileText,
  Github,
  Linkedin,
  Loader2,
  Mail,
  MessageCircle,
  Zap,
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
import {
  budgetRanges,
  requirementChips,
  services,
  site,
  timelineOptions,
} from "@/content/site";
import { toast } from "sonner";

const step3Schema = z.object({
  name: z.string().trim().min(1, "Enter your name").max(100),
  email: z.string().trim().email("Enter a valid email address").max(255),
  companyUrl: z.string().trim().max(255).optional(),
  message: z
    .string()
    .trim()
    .min(10, "Include a brief project summary (10+ characters)")
    .max(2000),
});

type ScoperStep = 1 | 2 | 3;

type ScoperState = {
  projectType: string;
  requirements: string[];
  timelineId: (typeof timelineOptions)[number]["id"];
  budget: string;
  name: string;
  email: string;
  companyUrl: string;
  message: string;
};

type FormErrors = Partial<Record<"projectType" | "name" | "email" | "message", string>>;

const initialState: ScoperState = {
  projectType: services[0].title,
  requirements: ["Auth & RBAC"],
  timelineId: "standard",
  budget: budgetRanges[1],
  name: "",
  email: "",
  companyUrl: "",
  message: "",
};

const Contact = () => {
  const [step, setStep] = useState<ScoperStep>(1);
  const [form, setForm] = useState<ScoperState>(initialState);
  const [errors, setErrors] = useState<FormErrors>({});
  const [submitting, setSubmitting] = useState(false);
  const [copied, setCopied] = useState(false);
  const [submissionResult, setSubmissionResult] = useState<{
    mode: "web3forms" | "manual";
    subject: string;
    plainText: string;
    gmailUrl: string;
    mailtoUrl: string;
  } | null>(null);

  useEffect(() => {
    const handleTrack = (event: Event) => {
      const customEvent = event as CustomEvent<string>;
      if (typeof customEvent.detail === "string" && customEvent.detail.trim().length > 0) {
        setForm((current) => ({ ...current, projectType: customEvent.detail }));
        setErrors((current) => ({ ...current, projectType: undefined }));
        setStep(1);
        setSubmissionResult(null);
      }
    };
    window.addEventListener("lixxon:select-track", handleTrack);
    return () => window.removeEventListener("lixxon:select-track", handleTrack);
  }, []);

  const selectedService = useMemo(
    () => services.find((item) => item.title === form.projectType) ?? services[0],
    [form.projectType],
  );

  const selectedTimeline = useMemo(
    () => timelineOptions.find((item) => item.id === form.timelineId) ?? timelineOptions[1],
    [form.timelineId],
  );

  const toggleRequirement = (chip: string) => {
    setForm((current) => {
      const exists = current.requirements.includes(chip);
      return {
        ...current,
        requirements: exists
          ? current.requirements.filter((item) => item !== chip)
          : [...current.requirements, chip],
      };
    });
  };

  const updateField = <K extends keyof ScoperState>(key: K, value: ScoperState[K]) => {
    setForm((current) => ({ ...current, [key]: value }));
    if (key in errors) {
      setErrors((current) => ({ ...current, [key]: undefined }));
    }
  };

  const buildBriefPayload = (validData: z.infer<typeof step3Schema>) => {
    const reqList = form.requirements.length > 0 ? form.requirements.join(", ") : "General Architecture";
    const subject = `Technical Scoping · ${form.projectType}`;
    const lines = [
      `System Track: ${form.projectType} (Starting ${selectedService.starting})`,
      `Key Requirements: ${reqList}`,
      `Target Timeline: ${selectedTimeline.label}`,
      `Budget Range: ${form.budget}`,
      `Name: ${validData.name}`,
      `Email: ${validData.email}`,
    ];
    if (validData.companyUrl) {
      lines.push(`Company / Project URL: ${validData.companyUrl}`);
    }
    lines.push("", "Project Brief:", validData.message);
    const plainText = lines.join("\n");

    const encodedSubject = encodeURIComponent(subject);
    const encodedBody = encodeURIComponent(plainText);
    const gmailUrl = `https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(site.email)}&su=${encodedSubject}&body=${encodedBody}`;
    const mailtoUrl = `mailto:${site.email}?subject=${encodedSubject}&body=${encodedBody}`;

    return { subject, plainText, gmailUrl, mailtoUrl, reqList };
  };

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const parsed = step3Schema.safeParse({
      name: form.name,
      email: form.email,
      companyUrl: form.companyUrl,
      message: form.message,
    });

    if (!parsed.success) {
      const fieldErrors: FormErrors = {};
      for (const issue of parsed.error.issues) {
        const field = issue.path[0] as keyof FormErrors | undefined;
        if (field && !fieldErrors[field]) {
          fieldErrors[field] = issue.message;
        }
      }
      setErrors(fieldErrors);
      toast.error(parsed.error.issues[0]?.message ?? "Check the highlighted fields.");
      return;
    }

    setErrors({});
    const payload = buildBriefPayload(parsed.data);
    const web3FormsKey = import.meta.env.VITE_WEB3FORMS_KEY as string | undefined;

    if (web3FormsKey && web3FormsKey.trim().length > 0) {
      setSubmitting(true);
      try {
        const response = await fetch("https://api.web3forms.com/submit", {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            Accept: "application/json",
          },
          body: JSON.stringify({
            access_key: web3FormsKey.trim(),
            subject: payload.subject,
            from_name: parsed.data.name,
            email: parsed.data.email,
            replyto: parsed.data.email,
            project_track: form.projectType,
            requirements: payload.reqList,
            timeline: selectedTimeline.label,
            budget: form.budget,
            company_url: parsed.data.companyUrl || "Not provided",
            message: parsed.data.message,
          }),
        });
        const data = (await response.json()) as { success?: boolean; message?: string };
        if (!response.ok || !data.success) {
          throw new Error(data.message || "Submission failed");
        }
        setSubmissionResult({
          mode: "web3forms",
          subject: payload.subject,
          plainText: payload.plainText,
          gmailUrl: payload.gmailUrl,
          mailtoUrl: payload.mailtoUrl,
        });
        toast.success("Brief received. Expect a technical scope reply within 24 hours.");
      } catch {
        setSubmissionResult({
          mode: "manual",
          subject: payload.subject,
          plainText: payload.plainText,
          gmailUrl: payload.gmailUrl,
          mailtoUrl: payload.mailtoUrl,
        });
        toast.error("Direct relay unavailable. Your ready-to-send brief summary is below.");
      } finally {
        setSubmitting(false);
      }
      return;
    }

    setSubmissionResult({
      mode: "manual",
      subject: payload.subject,
      plainText: payload.plainText,
      gmailUrl: payload.gmailUrl,
      mailtoUrl: payload.mailtoUrl,
    });
    toast.success("Structured technical brief prepared.");
  };

  const handleCopyBrief = async () => {
    if (!submissionResult) return;
    try {
      await navigator.clipboard.writeText(submissionResult.plainText);
      setCopied(true);
      toast.success("Structured brief copied to clipboard.");
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      toast.error("Unable to access clipboard.");
    }
  };

  return (
    <section id="contact" className="section-anchor overflow-x-clip py-16 sm:py-24">
      <div className="container">
        <div className="mb-10 max-w-2xl sm:mb-12">
          <div className="mono-label mb-3 text-[#71717A]">Technical Scoping &amp; Contact</div>
          <h2 className="text-3xl font-semibold tracking-[-0.03em] text-[#F4F4F5] sm:text-4xl lg:text-[2.65rem] lg:leading-[1.12]">
            Scope a system or schedule a technical call.
          </h2>
          <p className="mt-4 text-sm leading-6 text-[#A1A1AA]">
            Use the three-step scoper to define your system track, technical requirements, and timeline. Every inquiry receives a direct architectural response.
          </p>
        </div>

        <div className="grid gap-10 border-t border-white/[0.08] pt-8 sm:pt-10 lg:grid-cols-12 lg:gap-14">
          {/* Left: Direct Engineering Channels */}
          <aside className="lg:col-span-4">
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

            <div className="mt-4 grid grid-cols-1 gap-2.5 sm:grid-cols-2 lg:grid-cols-1">
              <a
                href={site.github}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[44px] items-center gap-2 rounded-md border border-white/[0.08] bg-[#111114] px-3.5 text-xs font-medium text-[#F4F4F5] transition-colors duration-150 hover:border-white/[0.18]"
              >
                <Github size={14} className="text-[#A1A1AA]" aria-hidden="true" />
                GitHub · {site.githubHandle}
              </a>
              <a
                href={site.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[44px] items-center gap-2 rounded-md border border-white/[0.08] bg-[#111114] px-3.5 text-xs font-medium text-[#F4F4F5] transition-colors duration-150 hover:border-white/[0.18]"
              >
                <Linkedin size={14} className="text-[#A1A1AA]" aria-hidden="true" />
                LinkedIn
              </a>
              <a
                href={site.whatsapp}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[44px] items-center gap-2 rounded-md border border-white/[0.08] bg-[#111114] px-3.5 text-xs font-medium text-[#F4F4F5] transition-colors duration-150 hover:border-white/[0.18]"
              >
                <MessageCircle size={14} className="text-[#A1A1AA]" aria-hidden="true" />
                WhatsApp
              </a>
              <a
                href={site.cv}
                download
                className="inline-flex min-h-[44px] items-center gap-2 rounded-md border border-white/[0.08] bg-[#111114] px-3.5 text-xs font-medium text-[#F4F4F5] transition-colors duration-150 hover:border-white/[0.18]"
              >
                <FileText size={14} className="text-[#A1A1AA]" aria-hidden="true" />
                Download CV
              </a>
            </div>

            <div className="mt-6 rounded-lg border border-white/[0.08] bg-[#141418] p-4">
              <div className="mono-label flex items-center gap-2 text-[#A1A1AA]">
                <span className="status-pulse h-1.5 w-1.5 rounded-full bg-[#10B981]" aria-hidden="true" />
                Availability &amp; Timezone
              </div>
              <p className="mt-2 text-xs leading-5 text-[#A1A1AA]">{site.timezoneNote}</p>
            </div>
          </aside>

          {/* Right: Interactive 3-Step Technical Project Scoper */}
          <div className="min-w-0 lg:col-span-8">
            {submissionResult ? (
              <div
                role="status"
                aria-live="polite"
                className="rounded-lg border border-white/[0.12] bg-[#111114] p-5 sm:p-8"
              >
                <div className="inline-flex items-center gap-2 rounded-full border border-[#10B981]/30 bg-[#10B981]/10 px-3 py-1 font-mono text-[11px] text-[#10B981]">
                  <Check size={13} aria-hidden="true" />
                  {submissionResult.mode === "web3forms"
                    ? "Brief Received"
                    : "Ready-to-Send Technical Brief Summary"}
                </div>

                <h3 className="mt-4 text-xl font-semibold tracking-[-0.02em] text-[#F4F4F5]">
                  {submissionResult.mode === "web3forms"
                    ? "Brief received. Expect a technical scope reply within 24 hours."
                    : "Your technical brief is ready to dispatch."}
                </h3>

                <p className="mt-2 text-sm leading-6 text-[#A1A1AA]">
                  {submissionResult.mode === "web3forms" ? (
                    <>
                      Your inquiry for <span className="text-[#F4F4F5]">{form.projectType}</span> has been submitted. A copy of your brief is shown below for reference.
                    </>
                  ) : (
                    <>
                      Choose Gmail Web for instant browser dispatch, copy the structured brief, or open your default mail client addressed to{" "}
                      <a
                        href={`mailto:${site.email}`}
                        className="text-[#F4F4F5] underline underline-offset-4"
                      >
                        {site.email}
                      </a>
                      .
                    </>
                  )}
                </p>

                <pre className="mt-5 max-h-56 overflow-y-auto whitespace-pre-wrap rounded-md border border-white/[0.08] bg-[#09090B] p-4 font-mono text-xs leading-5 text-[#A1A1AA]">
                  {submissionResult.plainText}
                </pre>

                <div className="mt-5 flex flex-col gap-2.5 sm:flex-row sm:flex-wrap sm:items-center sm:gap-3">
                  <button
                    type="button"
                    onClick={handleCopyBrief}
                    className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-md bg-zinc-100 px-4 text-xs font-semibold text-zinc-950 transition-colors hover:bg-white"
                  >
                    {copied ? <Check size={14} /> : <Copy size={14} />}
                    {copied ? "Copied Brief" : "Copy Structured Brief"}
                  </button>
                  <a
                    href={submissionResult.gmailUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-md border border-white/[0.12] bg-[#09090B] px-4 text-xs font-medium text-[#60A5FA] transition-colors hover:border-white/[0.24] hover:text-[#F4F4F5]"
                  >
                    <ExternalLink size={14} aria-hidden="true" />
                    Open in Gmail Web
                  </a>
                  <a
                    href={submissionResult.mailtoUrl}
                    className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-md border border-white/[0.12] bg-[#09090B] px-4 text-xs font-medium text-[#F4F4F5] transition-colors hover:border-white/[0.24]"
                  >
                    <Mail size={14} aria-hidden="true" />
                    Open Mail App
                  </a>
                  <button
                    type="button"
                    onClick={() => {
                      setSubmissionResult(null);
                      setForm(initialState);
                      setStep(1);
                    }}
                    className="min-h-[40px] text-xs font-medium text-[#A1A1AA] transition-colors hover:text-[#F4F4F5] sm:ml-auto"
                  >
                    Start new scope
                  </button>
                </div>
              </div>
            ) : (
              <div className="rounded-lg border border-white/[0.08] bg-[#111114] p-5 sm:p-7">
                {/* Step Indicators & Quick Toggle */}
                <div className="flex flex-col gap-3 border-b border-white/[0.08] pb-5 sm:flex-row sm:items-center sm:justify-between">
                  <div className="flex flex-wrap items-center gap-2" aria-label="Scoper steps">
                    {[
                      { num: 1 as const, label: "System Track" },
                      { num: 2 as const, label: "Scope & Timeline" },
                      { num: 3 as const, label: "Brief & Dispatch" },
                    ].map((item) => {
                      const active = step === item.num;
                      const done = step > item.num;
                      return (
                        <button
                          key={item.num}
                          type="button"
                          onClick={() => setStep(item.num)}
                          aria-current={active ? "step" : undefined}
                          className={`inline-flex min-h-[36px] items-center gap-2 rounded-md border px-2.5 py-1 font-mono text-[11px] transition-colors ${
                            active
                              ? "border-[#3B82F6]/60 bg-[#3B82F6]/15 text-[#60A5FA]"
                              : done
                                ? "border-white/[0.14] bg-[#141418] text-[#F4F4F5]"
                                : "border-white/[0.08] bg-[#09090B] text-[#71717A] hover:text-[#A1A1AA]"
                          }`}
                        >
                          <span>0{item.num}</span>
                          <span>{item.label}</span>
                        </button>
                      );
                    })}
                  </div>

                  {step < 3 ? (
                    <button
                      type="button"
                      onClick={() => setStep(3)}
                      className="inline-flex min-h-[36px] items-center gap-1.5 self-start font-mono text-[11px] text-[#A1A1AA] transition-colors hover:text-[#60A5FA] sm:self-auto"
                    >
                      <Zap size={12} aria-hidden="true" />
                      Jump to quick message
                    </button>
                  ) : (
                    <button
                      type="button"
                      onClick={() => setStep(1)}
                      className="inline-flex min-h-[36px] items-center gap-1.5 self-start font-mono text-[11px] text-[#A1A1AA] transition-colors hover:text-[#F4F4F5] sm:self-auto"
                    >
                      <ArrowLeft size={12} aria-hidden="true" />
                      Review scoping options
                    </button>
                  )}
                </div>

                {/* STEP 1: System Track */}
                {step === 1 && (
                  <div className="mt-6 space-y-5">
                    <div>
                      <div className="mono-label text-[#71717A]">Step 01 · Select System Track</div>
                      <p className="mt-1 text-sm text-[#A1A1AA]">
                        Choose the engineering capability track closest to what you need built or stabilized.
                      </p>
                    </div>

                    <div className="grid gap-3">
                      {services.map((service, index) => {
                        const selected = form.projectType === service.title;
                        return (
                          <button
                            key={service.title}
                            type="button"
                            onClick={() => updateField("projectType", service.title)}
                            aria-pressed={selected}
                            className={`flex w-full flex-col justify-between gap-2 rounded-md border p-4 text-left transition-colors duration-150 sm:flex-row sm:items-center sm:gap-4 ${
                              selected
                                ? "border-[#3B82F6] bg-[#3B82F6]/10"
                                : "border-white/[0.08] bg-[#09090B] hover:border-white/[0.2]"
                            }`}
                          >
                            <div className="min-w-0">
                              <div className="flex items-center gap-2.5">
                                <span className="font-mono text-[11px] text-[#71717A]">
                                  0{index + 1}
                                </span>
                                <span className="text-sm font-semibold text-[#F4F4F5]">
                                  {service.title}
                                </span>
                              </div>
                              <p className="mt-1 text-xs leading-5 text-[#A1A1AA]">
                                {service.description}
                              </p>
                            </div>
                            <div className="flex shrink-0 items-center justify-between gap-3 sm:flex-col sm:items-end">
                              <span className="font-mono text-xs font-medium text-[#F4F4F5]">
                                From {service.starting}
                              </span>
                              <span
                                className={`inline-flex h-5 w-5 items-center justify-center rounded-full border ${
                                  selected
                                    ? "border-[#3B82F6] bg-[#3B82F6] text-white"
                                    : "border-white/[0.2] bg-transparent"
                                }`}
                                aria-hidden="true"
                              >
                                {selected && <Check size={12} />}
                              </span>
                            </div>
                          </button>
                        );
                      })}
                    </div>

                    <div className="flex justify-end pt-2">
                      <button
                        type="button"
                        onClick={() => setStep(2)}
                        className="inline-flex min-h-[44px] w-full items-center justify-center gap-2 rounded-md bg-zinc-100 px-5 text-sm font-semibold text-zinc-950 transition-colors hover:bg-white sm:w-auto"
                      >
                        Next: Scope &amp; Timeline
                        <ArrowRight size={15} aria-hidden="true" />
                      </button>
                    </div>
                  </div>
                )}

                {/* STEP 2: Scope & Timeline */}
                {step === 2 && (
                  <div className="mt-6 space-y-6">
                    <div>
                      <div className="mono-label mb-3 text-[#71717A]">
                        Technical Requirements (Select all that apply)
                      </div>
                      <div className="flex flex-wrap gap-2">
                        {requirementChips.map((chip) => {
                          const active = form.requirements.includes(chip);
                          return (
                            <button
                              key={chip}
                              type="button"
                              onClick={() => toggleRequirement(chip)}
                              aria-pressed={active}
                              className={`inline-flex min-h-[40px] items-center gap-1.5 rounded-md border px-3 py-1.5 text-xs font-medium transition-colors ${
                                active
                                  ? "border-[#3B82F6] bg-[#3B82F6]/15 text-[#60A5FA]"
                                  : "border-white/[0.08] bg-[#09090B] text-[#A1A1AA] hover:border-white/[0.2] hover:text-[#F4F4F5]"
                              }`}
                            >
                              {active && <Check size={12} aria-hidden="true" />}
                              <span>{chip}</span>
                            </button>
                          );
                        })}
                      </div>
                    </div>

                    <div className="grid gap-5 sm:grid-cols-2">
                      <div>
                        <div className="mono-label mb-2.5 text-[#71717A]">Target Timeline</div>
                        <div className="grid gap-2">
                          {timelineOptions.map((option) => {
                            const selected = form.timelineId === option.id;
                            return (
                              <button
                                key={option.id}
                                type="button"
                                onClick={() => updateField("timelineId", option.id)}
                                aria-pressed={selected}
                                className={`flex min-h-[44px] items-center justify-between rounded-md border px-3.5 py-2 text-left text-xs font-medium transition-colors ${
                                  selected
                                    ? "border-[#3B82F6] bg-[#3B82F6]/15 text-[#F4F4F5]"
                                    : "border-white/[0.08] bg-[#09090B] text-[#A1A1AA] hover:border-white/[0.2]"
                                }`}
                              >
                                <span>{option.label}</span>
                                {selected && (
                                  <Check size={13} className="text-[#60A5FA]" aria-hidden="true" />
                                )}
                              </button>
                            );
                          })}
                        </div>
                      </div>

                      <div>
                        <label
                          id="scoper-budget-label"
                          htmlFor="scoper-budget"
                          className="mono-label mb-2.5 block text-[#71717A]"
                        >
                          Budget Range
                        </label>
                        <Select
                          value={form.budget}
                          onValueChange={(value) => updateField("budget", value)}
                        >
                          <SelectTrigger
                            id="scoper-budget"
                            aria-labelledby="scoper-budget-label"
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
                      </div>
                    </div>

                    {/* Dynamic Indicative Engagement Profile */}
                    <div className="rounded-lg border border-white/[0.1] bg-[#141418] p-4 sm:p-5">
                      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-white/[0.08] pb-3">
                        <span className="mono-label text-[#60A5FA]">
                          Indicative Engagement Profile
                        </span>
                        <span className="font-mono text-[11px] text-[#10B981]">
                          Written technical scope within 24 hours
                        </span>
                      </div>
                      <dl className="mt-3.5 grid gap-3 text-xs sm:grid-cols-2">
                        <div>
                          <dt className="mono-label text-[10px] text-[#71717A]">Selected Track</dt>
                          <dd className="mt-1 font-medium text-[#F4F4F5]">
                            {selectedService.title}
                          </dd>
                        </div>
                        <div>
                          <dt className="mono-label text-[10px] text-[#71717A]">Sprint Structure</dt>
                          <dd className="mt-1 text-[#A1A1AA]">
                            {selectedTimeline.sprintStructure}
                          </dd>
                        </div>
                        <div>
                          <dt className="mono-label text-[10px] text-[#71717A]">Milestone Format</dt>
                          <dd className="mt-1 text-[#A1A1AA]">
                            {selectedTimeline.milestoneFormat}
                          </dd>
                        </div>
                        <div>
                          <dt className="mono-label text-[10px] text-[#71717A]">
                            Selected Capabilities
                          </dt>
                          <dd className="mt-1 text-[#A1A1AA]">
                            {form.requirements.length > 0
                              ? form.requirements.join(" · ")
                              : "Core system scoping"}
                          </dd>
                        </div>
                      </dl>
                    </div>

                    <div className="flex flex-col-reverse gap-2.5 pt-2 sm:flex-row sm:items-center sm:justify-between">
                      <button
                        type="button"
                        onClick={() => setStep(1)}
                        className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-md border border-white/[0.12] bg-[#09090B] px-4 text-xs font-medium text-[#F4F4F5] transition-colors hover:border-white/[0.24]"
                      >
                        <ArrowLeft size={14} aria-hidden="true" />
                        Back
                      </button>
                      <button
                        type="button"
                        onClick={() => setStep(3)}
                        className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-md bg-zinc-100 px-5 text-sm font-semibold text-zinc-950 transition-colors hover:bg-white"
                      >
                        Next: Brief &amp; Dispatch
                        <ArrowRight size={15} aria-hidden="true" />
                      </button>
                    </div>
                  </div>
                )}

                {/* STEP 3: Brief & Dispatch */}
                {step === 3 && (
                  <form onSubmit={handleSubmit} noValidate className="mt-6 space-y-5">
                    <div className="flex flex-wrap items-center justify-between gap-2 rounded-md border border-white/[0.08] bg-[#141418] px-3.5 py-2.5 text-xs">
                      <div className="min-w-0 text-[#A1A1AA]">
                        <span className="font-medium text-[#F4F4F5]">{selectedService.title}</span>
                        <span className="mx-1.5 text-[#71717A]">·</span>
                        <span>{selectedTimeline.label}</span>
                        <span className="mx-1.5 text-[#71717A]">·</span>
                        <span>{form.budget}</span>
                      </div>
                      <button
                        type="button"
                        onClick={() => setStep(2)}
                        className="font-mono text-[11px] text-[#60A5FA] hover:underline"
                      >
                        Edit scope
                      </button>
                    </div>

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
                          onChange={(event) => updateField("name", event.target.value)}
                          placeholder="Your name"
                          maxLength={100}
                          aria-invalid={Boolean(errors.name)}
                          aria-describedby={errors.name ? "contact-name-error" : undefined}
                          className="h-11 rounded-md border-white/[0.1] bg-[#09090B] text-sm text-[#F4F4F5] placeholder:text-[#71717A] focus-visible:border-[#3B82F6] focus-visible:ring-[#3B82F6]"
                        />
                        {errors.name && (
                          <p
                            id="contact-name-error"
                            role="alert"
                            className="mt-1.5 text-xs text-red-400"
                          >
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
                          onChange={(event) => updateField("email", event.target.value)}
                          placeholder="you@company.com"
                          maxLength={255}
                          aria-invalid={Boolean(errors.email)}
                          aria-describedby={errors.email ? "contact-email-error" : undefined}
                          className="h-11 rounded-md border-white/[0.1] bg-[#09090B] text-sm text-[#F4F4F5] placeholder:text-[#71717A] focus-visible:border-[#3B82F6] focus-visible:ring-[#3B82F6]"
                        />
                        {errors.email && (
                          <p
                            id="contact-email-error"
                            role="alert"
                            className="mt-1.5 text-xs text-red-400"
                          >
                            {errors.email}
                          </p>
                        )}
                      </div>
                    </div>

                    <div>
                      <label
                        htmlFor="contact-company-url"
                        className="mono-label mb-2 block text-[#A1A1AA]"
                      >
                        Company / Project URL (Optional)
                      </label>
                      <Input
                        id="contact-company-url"
                        type="url"
                        value={form.companyUrl}
                        onChange={(event) => updateField("companyUrl", event.target.value)}
                        placeholder="https://company.com or repository link"
                        maxLength={255}
                        className="h-11 rounded-md border-white/[0.1] bg-[#09090B] text-sm text-[#F4F4F5] placeholder:text-[#71717A] focus-visible:border-[#3B82F6] focus-visible:ring-[#3B82F6]"
                      />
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
                        onChange={(event) => updateField("message", event.target.value)}
                        placeholder="Describe the workflow, API requirements, current stack, or target launch window..."
                        maxLength={2000}
                        rows={4}
                        aria-invalid={Boolean(errors.message)}
                        aria-describedby={errors.message ? "contact-message-error" : undefined}
                        className="resize-y rounded-md border-white/[0.1] bg-[#09090B] text-sm text-[#F4F4F5] placeholder:text-[#71717A] focus-visible:border-[#3B82F6] focus-visible:ring-[#3B82F6]"
                      />
                      {errors.message && (
                        <p
                          id="contact-message-error"
                          role="alert"
                          className="mt-1.5 text-xs text-red-400"
                        >
                          {errors.message}
                        </p>
                      )}
                    </div>

                    <div className="flex flex-col-reverse gap-3 pt-1 sm:flex-row sm:items-center sm:justify-between">
                      <button
                        type="button"
                        onClick={() => setStep(2)}
                        className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-md border border-white/[0.12] bg-[#09090B] px-4 text-xs font-medium text-[#F4F4F5] transition-colors hover:border-white/[0.24]"
                      >
                        <ArrowLeft size={14} aria-hidden="true" />
                        Back
                      </button>

                      <button
                        type="submit"
                        disabled={submitting}
                        className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-md bg-zinc-100 px-6 text-sm font-semibold text-zinc-950 transition-colors duration-150 hover:bg-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#3B82F6] disabled:opacity-60"
                      >
                        {submitting ? (
                          <>
                            <Loader2 size={15} className="animate-spin" aria-hidden="true" />
                            Dispatching Brief...
                          </>
                        ) : (
                          <>
                            Prepare &amp; Send Technical Brief
                            <ArrowRight size={15} aria-hidden="true" />
                          </>
                        )}
                      </button>
                    </div>
                  </form>
                )}
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
