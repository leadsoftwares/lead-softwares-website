import Image from "next/image";
import Link from "next/link";
import { site } from "@/data/site";
import { FooterMark } from "./footer-mark";

const company = [
  { href: "/about", label: "About" },
  { href: "/services", label: "Services" },
  { href: "/portfolio", label: "Portfolio" },
  { href: "/career", label: "Careers" },
];
const help = [
  { href: "/consultation", label: "Request a quote" },
  { href: "/contact", label: "Contact us" },
  { href: "/privacy-policy", label: "Privacy policy" },
];

const socials = [
  {
    href: site.social.facebook,
    label: "Facebook",
    path: "M14 8.5h2.5V5.2C16 5.1 15 5 13.9 5 11.4 5 9.8 6.5 9.8 9.2v2.3H7v3.7h2.8V24h3.5v-8.8h2.8l.4-3.7h-3.2V9.6c0-1 .3-1.1.7-1.1Z",
  },
  {
    href: site.social.linkedin,
    label: "LinkedIn",
    path: "M6.2 9.3h3.5V20H6.2V9.3ZM8 4.2a2 2 0 1 1 0 4 2 2 0 0 1 0-4Zm3.9 5.1h3.3v1.5c.6-1 1.7-1.8 3.4-1.8 3.1 0 4 2 4 4.9V20h-3.5v-5.4c0-1.5-.3-2.7-1.8-2.7s-2 1.1-2 2.7V20h-3.4V9.3Z",
  },
  {
    href: site.social.instagram,
    label: "Instagram",
    path: "M8.2 4h7.6A4.2 4.2 0 0 1 20 8.2v7.6a4.2 4.2 0 0 1-4.2 4.2H8.2A4.2 4.2 0 0 1 4 15.8V8.2A4.2 4.2 0 0 1 8.2 4Zm0 1.8a2.4 2.4 0 0 0-2.4 2.4v7.6a2.4 2.4 0 0 0 2.4 2.4h7.6a2.4 2.4 0 0 0 2.4-2.4V8.2a2.4 2.4 0 0 0-2.4-2.4H8.2ZM12 8.1a3.9 3.9 0 1 1 0 7.8 3.9 3.9 0 0 1 0-7.8Zm0 1.8a2.1 2.1 0 1 0 0 4.2 2.1 2.1 0 0 0 0-4.2Zm4.1-3a.95.95 0 1 1 0 1.9.95.95 0 0 1 0-1.9Z",
  },
];

export function Footer() {
  return (
    <footer className="overflow-hidden bg-mist">
      <div className="shell grid gap-14 pt-20 pb-14 md:grid-cols-2 lg:grid-cols-[1.5fr_0.7fr_0.8fr_1.1fr] lg:pt-28">
        <div>
          <Image src="/brand/logo-ink.png" alt={site.name} width={760} height={249} className="h-14 w-auto" />
          <p className="mt-6 max-w-[40ch] text-[0.9375rem] text-slate">
            Lead Softwares builds cutting-edge digital platforms that help businesses adapt, grow, and lead in the
            digital era. We focus on technology that delivers value, efficiency, and long-lasting impact.
          </p>
        </div>

        {[
          { title: "Company", links: company },
          { title: "Get help", links: help },
        ].map((group) => (
          <nav key={group.title} aria-label={group.title}>
            <h2 className="text-lg tracking-[-0.01em]">{group.title}</h2>
            <ul className="mt-5 space-y-3 text-[0.9375rem] text-slate">
              {group.links.map((link) => (
                <li key={link.href}>
                  <Link href={link.href} className="link-draw hover:text-violet">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
        ))}

        <div>
          <h2 className="text-lg tracking-[-0.01em]">Talk to us</h2>
          <address className="mt-5 space-y-3 text-[0.9375rem] text-slate not-italic">
            <p>
              <a href={`mailto:${site.email}`} className="link-draw hover:text-violet">
                {site.email}
              </a>
            </p>
            <p>
              <a href={site.phoneHref} className="link-draw hover:text-violet">
                {site.phone}
              </a>
            </p>
            <p>{site.office}</p>
          </address>
          <ul className="mt-6 flex gap-2.5">
            {socials.map((social) => (
              <li key={social.label}>
                <a
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`${site.name} on ${social.label} (opens in a new tab)`}
                  className="grid size-11 place-items-center rounded-full bg-white text-black transition-colors duration-300 hover:bg-neutral-800 hover:text-white"
                >
                  <svg viewBox="0 0 26 26" width="22" height="22" fill="currentColor" aria-hidden>
                    <path d={social.path} transform={social.label === "Instagram" ? "translate(1 1)" : undefined} />
                  </svg>
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>

      <FooterMark />

      <div className="shell border-t border-line py-7 text-sm text-slate">
        <p>&copy; {new Date().getFullYear()} Lead Softwares. All rights reserved.</p>
      </div>
    </footer>
  );
}
