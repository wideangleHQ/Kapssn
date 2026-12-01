import { ArrowRight, Phone, Mail } from "@/components/ui/icons";
import { siteConfig } from "@/config/site";

const steps = [
  { title: "Share your requirement", body: "A short website questionnaire covering institution, requirement and scale." },
  { title: "Review your details", body: "See exactly what will be shared with the KAPSSN team before anything is sent." },
  { title: "Continue on WhatsApp", body: "A structured message opens in WhatsApp. Edit it, send it, or close it — your choice." },
];

export function ConsultationCta() {
  const { contact } = siteConfig;
  return (
    <section
      id="consult"
      aria-labelledby="consult-title"
      className="bg-[var(--color-brand)] text-white py-[var(--section-space)]"
    >
      <div className="container">
        <p className="section-index !text-white/60">
          <b className="!text-[var(--color-accent)]">07</b>Consultation
        </p>
        <div className="mt-6 grid gap-8 lg:grid-cols-12 lg:gap-8 items-end">
          <h2
            id="consult-title"
            className="lg:col-span-8 font-[family-name:var(--font-heading)] font-bold !text-white text-[clamp(2.25rem,1.3rem+3.8vw,4.75rem)] leading-[0.98] tracking-[-0.03em] uppercase"
          >
            Planning your institution’s{" "}
            <span className="text-[var(--color-accent)]">next upgrade?</span>
          </h2>
          <div className="lg:col-span-4">
            <p className="text-white/80 leading-relaxed max-w-[26rem]">
              Tell us what you’re working on. No account needed — the team picks it up from a
              structured WhatsApp message you review first.
            </p>
            <div className="mt-6 flex flex-col sm:flex-row lg:flex-col xl:flex-row gap-3">
              <a href="#consult" className="btn btn-accent">
                Discuss your requirement <ArrowRight />
              </a>
              <a href="/enquiry" className="btn btn-inverse">
                Review enquiry list
              </a>
            </div>
          </div>
        </div>

        <ol role="list" className="mt-12 lg:mt-16 grid gap-6 md:grid-cols-3 md:gap-8">
          {steps.map((s, i) => (
            <li key={s.title} className="border-t border-white/25 pt-5">
              <span className="font-[family-name:var(--font-heading)] text-[var(--color-accent)] text-[length:var(--text-sm)] font-bold tracking-[0.1em]">
                {String(i + 1).padStart(2, "0")}
              </span>
              <h3 className="mt-2 font-[family-name:var(--font-heading)] !text-white text-[length:var(--text-lg)] font-semibold">
                {s.title}
              </h3>
              <p className="mt-2 text-[length:var(--text-sm)] text-white/70 leading-relaxed">{s.body}</p>
            </li>
          ))}
        </ol>

        <ul className="mt-10 pt-6 border-t border-white/15 flex flex-wrap gap-x-8 gap-y-3 text-[length:var(--text-sm)] text-white/80">
          <li className="flex items-center gap-2">
            <Phone className="text-[var(--color-accent)]" />
            <a href={`tel:+91${contact.phone.replace(/\s/g, "")}`} className="hover:text-white">
              {contact.phone}
            </a>
          </li>
          <li className="flex items-center gap-2">
            <Mail className="text-[var(--color-accent)]" />
            <a href={`mailto:${contact.email}`} className="hover:text-white">
              {contact.email}
            </a>
          </li>
        </ul>
      </div>
    </section>
  );
}
