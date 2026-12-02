import { useEffect, useState, type FormEvent } from "react";
import { ArrowRight, FileText, Github, Mail, MessageCircle } from "lucide-react";
import { z } from "zod";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { services, site } from "@/content/site";
import { toast } from "sonner";

const contactSchema = z.object({
  name: z.string().trim().min(1, "Name is required").max(100),
  email: z.string().trim().email("Enter a valid email address").max(255),
  projectType: z.string().trim().min(1, "Choose a project track").max(120),
  budget: z.string().trim().min(1, "Choose a budget range").max(80),
  message: z.string().trim().min(5, "Add a short project brief").max(1000),
});

type FormState = { name: string; email: string; projectType: string; budget: string; message: string };
const initialForm: FormState = { name: "", email: "", projectType: "", budget: "", message: "" };

const Contact = () => {
  const [form, setForm] = useState<FormState>(initialForm);

  useEffect(() => {
    const handleTrack = (event: Event) => {
      const customEvent = event as CustomEvent<string>;
      if (typeof customEvent.detail === "string") setForm((current) => ({ ...current, projectType: customEvent.detail }));
    };
    window.addEventListener("lixxon:select-track", handleTrack);
    return () => window.removeEventListener("lixxon:select-track", handleTrack);
  }, []);

  const update = (key: keyof FormState, value: string) => setForm((current) => ({ ...current, [key]: value }));

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const result = contactSchema.safeParse(form);
    if (!result.success) {
      toast.error(result.error.issues[0]?.message ?? "Check the form details");
      return;
    }
    const subject = encodeURIComponent(`Project inquiry · ${result.data.projectType}`);
    const body = encodeURIComponent(`Name: ${result.data.name}\nEmail: ${result.data.email}\nProject track: ${result.data.projectType}\nBudget: ${result.data.budget}\n\n${result.data.message}`);
    window.location.href = `mailto:${site.email}?subject=${subject}&body=${body}`;
    toast.success("Your email app is opening with the project details.");
  };

  return (
    <section id="contact" className="section-anchor py-20 sm:py-24">
      <div className="container">
        <div className="mb-12 max-w-3xl">
          <div className="mb-4 font-mono text-[10px] uppercase tracking-wider text-muted-foreground">Contact</div>
          <h2 className="font-display text-3xl font-semibold leading-tight sm:text-4xl lg:text-5xl">Let’s build something valuable.</h2>
          <p className="mt-4 max-w-2xl text-sm leading-6 text-muted-foreground">Share the problem, the people it affects, and what a useful first release would need to do.</p>
        </div>

        <div className="grid gap-10 border-t border-border pt-8 lg:grid-cols-[0.8fr_1.2fr] lg:gap-16">
          <aside>
            <a href={`mailto:${site.email}`} className="flex items-start gap-3 border-b border-border py-4 text-foreground transition-colors hover:text-primary">
              <Mail size={17} className="mt-0.5 shrink-0" />
              <span><span className="block font-mono text-[9px] uppercase tracking-wider text-muted-foreground">Email</span><span className="mt-1 block text-sm">{site.email}</span></span>
            </a>
            <div className="grid gap-2 py-4 sm:grid-cols-2">
              <Button asChild variant="outline" size="sm"><a href={site.github} target="_blank" rel="noreferrer noopener"><Github size={14} /> GitHub</a></Button>
              <Button asChild variant="outline" size="sm"><a href={site.whatsapp} target="_blank" rel="noreferrer noopener"><MessageCircle size={14} /> WhatsApp</a></Button>
              <Button asChild variant="outline" size="sm"><a href={site.cv} download><FileText size={14} /> Download CV</a></Button>
              {site.linkedin && <Button asChild variant="outline" size="sm"><a href={site.linkedin} target="_blank" rel="noreferrer noopener">LinkedIn</a></Button>}
            </div>
            <p className="mt-4 max-w-sm text-xs leading-5 text-muted-foreground">WAT (GMT+1) · UK and European overlap, with US morning availability. Replies are usually sent within one working day.</p>
          </aside>

          <form onSubmit={handleSubmit} className="space-y-5 border-t border-border pt-6 lg:border-l lg:border-t-0 lg:pl-8 lg:pt-0">
            <div className="grid gap-4 sm:grid-cols-2">
              <div>
                <label htmlFor="contact-name" className="mb-2 block font-mono text-[9px] uppercase tracking-wider text-muted-foreground">Name</label>
                <Input id="contact-name" value={form.name} onChange={(event) => update("name", event.target.value)} placeholder="Your name" maxLength={100} className="h-11 rounded-sm border-border bg-card" />
              </div>
              <div>
                <label htmlFor="contact-email" className="mb-2 block font-mono text-[9px] uppercase tracking-wider text-muted-foreground">Email</label>
                <Input id="contact-email" type="email" value={form.email} onChange={(event) => update("email", event.target.value)} placeholder="you@company.com" maxLength={255} className="h-11 rounded-sm border-border bg-card" />
              </div>
            </div>
            <div className="grid gap-4 sm:grid-cols-2">
              <div>
                <label className="mb-2 block font-mono text-[9px] uppercase tracking-wider text-muted-foreground">System or project track</label>
                <Select value={form.projectType} onValueChange={(value) => update("projectType", value)}>
                  <SelectTrigger className="h-11 rounded-sm border-border bg-card"><SelectValue placeholder="Choose a track" /></SelectTrigger>
                  <SelectContent>{services.map((service) => <SelectItem key={service.title} value={service.title}>{service.title}</SelectItem>)}</SelectContent>
                </Select>
              </div>
              <div>
                <label className="mb-2 block font-mono text-[9px] uppercase tracking-wider text-muted-foreground">Budget range</label>
                <Select value={form.budget} onValueChange={(value) => update("budget", value)}>
                  <SelectTrigger className="h-11 rounded-sm border-border bg-card"><SelectValue placeholder="Choose a range" /></SelectTrigger>
                  <SelectContent>
                    <SelectItem value="Under $1,000">Under $1,000</SelectItem>
                    <SelectItem value="$1,000 to $2,500">$1,000 to $2,500</SelectItem>
                    <SelectItem value="$2,500 to $5,000">$2,500 to $5,000</SelectItem>
                    <SelectItem value="$5,000 and above">$5,000 and above</SelectItem>
                    <SelectItem value="Need guidance">I need guidance</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>
            <div>
              <label htmlFor="contact-message" className="mb-2 block font-mono text-[9px] uppercase tracking-wider text-muted-foreground">Project brief</label>
              <Textarea id="contact-message" value={form.message} onChange={(event) => update("message", event.target.value)} placeholder="What should the system help you do?" maxLength={1000} rows={5} className="resize-y rounded-sm border-border bg-card" />
            </div>
            <div className="flex flex-wrap items-center gap-3 pt-1">
              <Button type="submit" size="lg" variant="default">Start a project <ArrowRight size={16} /></Button>
              <span className="text-xs text-muted-foreground">Opens your email app with the details filled in.</span>
            </div>
          </form>
        </div>
      </div>
    </section>
  );
};

export default Contact;
