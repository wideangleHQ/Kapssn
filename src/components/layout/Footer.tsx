import { siteConfig } from "@/config/site";
import { Logo } from "@/components/ui/Logo";
import { Mail, Phone, MapPin } from "@/components/ui/icons";

const groups: Array<{ title: string; links: Array<{ label: string; href: string }> }> = [
  {
    title: "Products",
    links: [
      { label: "Interactive Flat Panels", href: "#categories" },
      { label: "Digital Boards", href: "#categories" },
      { label: "Writing Boards", href: "#categories" },
      { label: "Digital Signage", href: "#categories" },
      { label: "Smart Paging & PA", href: "#categories" },
      { label: "Projectors & OPS", href: "#categories" },
    ],
  },
  {
    title: "Solutions",
    links: [
      { label: "Smart Classroom", href: "#solutions" },
      { label: "Communication & Paging", href: "#solutions" },
      { label: "Laboratory Infrastructure", href: "#solutions" },
      { label: "Display & Presentation", href: "#solutions" },
      { label: "Campus Hygiene", href: "#solutions" },
    ],
  },
  {
    title: "Services",
    links: [
      { label: "Hardware AMC", href: "#services" },
      { label: "Product installation", href: "#services" },
      { label: "Technical assistance", href: "#services" },
      { label: "Dedicated support manager", href: "#services" },
    ],
  },
  {
    title: "Company",
    links: [
      { label: "About KAPSSN", href: "#why-kapssn" },
      { label: "Why KAPSSN", href: "#why-kapssn" },
      { label: "Made in India", href: "#made-in-india" },
      { label: "Resources", href: "#resources" },
      { label: "Contact", href: "#consult" },
    ],
  },
];

export function Footer() {
  const { contact } = siteConfig;
  return (
    <footer className="bg-[var(--color-deep)] text-white/85">
      <div className="container py-14">
        <div className="grid gap-10 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <Logo variant="light" />
            <p className="mt-4 text-[var(--text-sm)] leading-relaxed text-white/70 max-w-sm">
              Educational procurement and institutional solutions — bringing products and
              services for classrooms, laboratories, communication and campus infrastructure
              into one consolidated network.
            </p>
            <ul className="mt-6 space-y-3 text-[var(--text-sm)]">
              <li className="flex items-start gap-3">
                <MapPin className="mt-0.5 text-[var(--color-accent)]" />
                <span className="text-white/80">{contact.address}</span>
              </li>
              <li className="flex items-center gap-3">
                <Phone className="text-[var(--color-accent)]" />
                <a href={`tel:+91${contact.phone.replace(/\s/g, "")}`} className="hover:text-white">
                  {contact.phone}
                </a>
              </li>
              <li className="flex items-center gap-3">
                <Mail className="text-[var(--color-accent)]" />
                <a href={`mailto:${contact.email}`} className="hover:text-white">
                  {contact.email}
                </a>
              </li>
            </ul>
          </div>

          <div className="lg:col-span-8 grid grid-cols-2 gap-x-6 gap-y-8 sm:grid-cols-4">
            {groups.map((g) => (
              <div key={g.title}>
                <p className="font-[family-name:var(--font-heading)] font-semibold text-white text-[var(--text-sm)] tracking-wide uppercase">
                  {g.title}
                </p>
                <ul className="mt-3 space-y-2 text-[var(--text-sm)]">
                  {g.links.map((l) => (
                    <li key={l.label}>
                      <a href={l.href} className="text-white/70 hover:text-white transition">
                        {l.label}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="border-t border-white/10">
        <div className="container py-5 flex flex-col sm:flex-row gap-3 items-start sm:items-center justify-between text-[12px] text-white/60">
          <p>© {new Date().getFullYear()} KAPSSN. All rights reserved.</p>
          <ul className="flex flex-wrap gap-5">
            <li><a href="#" className="hover:text-white">Privacy policy</a></li>
            <li><a href="#" className="hover:text-white">Terms of use</a></li>
            <li><a href="#" className="hover:text-white">Sitemap</a></li>
          </ul>
        </div>
      </div>
    </footer>
  );
}
