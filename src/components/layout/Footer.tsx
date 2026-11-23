import Image from "next/image";
import Link from "next/link";

import { site } from "@/data/site";

const footerColumns = [
  {
    title: "Navigate",
    links: [
      { label: "Home", href: "/" },
      { label: "About Us", href: "/about" },
      { label: "Services", href: "/services" },
    ],
  },
  {
    title: "Explore",
    links: [
      { label: "Products", href: "/products" },
      { label: "User Guide", href: "/products/personal-desktop-screen/user-guide" },
      { label: "Expertise", href: "/expertise" },
      { label: "Why Choose Us", href: "/why-choose-us" },
    ],
  },
  {
    title: "Connect",
    links: [
      { label: "Contact", href: "/contact" },
      { label: "Privacy Policy", href: "/privacy-policy" },
      { label: "Terms & Conditions", href: "/terms-and-conditions" },
    ],
  },
];

const socialLinks = [
  { label: "LinkedIn", href: "https://www.linkedin.com/company/techvanta-labs/", icon: LinkedInIcon },
];

function FooterNavIcon({ label, className }: { label: string; className?: string }) {
  const shared = className ?? "h-4 w-4";

  switch (label) {
    case "Home":
      return (
        <svg viewBox="0 0 20 20" fill="none" aria-hidden="true" className={shared}>
          <path d="M3 9.5 10 4l7 5.5" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
          <path d="M5.5 8.75V16h9V8.75" stroke="currentColor" strokeWidth="1.6" strokeLinejoin="round" />
        </svg>
      );
    case "About Us":
      return (
        <svg viewBox="0 0 20 20" fill="none" aria-hidden="true" className={shared}>
          <circle cx="10" cy="6.2" r="2.1" stroke="currentColor" strokeWidth="1.6" />
          <path d="M5.5 15.5c.5-2.6 2.4-4 4.5-4s4 1.4 4.5 4" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
        </svg>
      );
    case "Services":
      return (
        <svg viewBox="0 0 20 20" fill="none" aria-hidden="true" className={shared}>
          <path d="M4 5.5h12" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
          <path d="M4 10h12" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
          <path d="M4 14.5h12" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
          <circle cx="6" cy="5.5" r="1" fill="currentColor" />
          <circle cx="11" cy="10" r="1" fill="currentColor" />
          <circle cx="8" cy="14.5" r="1" fill="currentColor" />
        </svg>
      );
    case "Products":
      return (
        <svg viewBox="0 0 20 20" fill="none" aria-hidden="true" className={shared}>
          <path
            d="m4.5 7.2 5.5-2.9 5.5 2.9-5.5 2.9-5.5-2.9Z"
            stroke="currentColor"
            strokeWidth="1.6"
            strokeLinejoin="round"
          />
          <path d="M4.5 7.2v5.6L10 15.7l5.5-2.9V7.2" stroke="currentColor" strokeWidth="1.6" strokeLinejoin="round" />
        </svg>
      );
    case "Expertise":
      return (
        <svg viewBox="0 0 20 20" fill="none" aria-hidden="true" className={shared}>
          <path
            d="M10 3.2 4.7 5.2V9c0 3.6 2.4 6.7 5.3 8 2.9-1.3 5.3-4.4 5.3-8V5.2L10 3.2Z"
            stroke="currentColor"
            strokeWidth="1.6"
            strokeLinejoin="round"
          />
          <path d="m8.4 10 1.2 1.2 2.6-2.9" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      );
    case "Why Choose Us":
      return (
        <svg viewBox="0 0 20 20" fill="none" aria-hidden="true" className={shared}>
          <path d="M10 3.5 12.4 7l4 .7-2.9 2.7.7 3.9L10 12.5 6 14.3l.7-3.9L3.8 7.7l4-.7L10 3.5Z" stroke="currentColor" strokeWidth="1.6" strokeLinejoin="round" />
        </svg>
      );
    case "Contact":
      return (
        <svg viewBox="0 0 20 20" fill="none" aria-hidden="true" className={shared}>
          <path
            d="M4.5 5.8c0-1 .8-1.8 1.8-1.8h7.4c1 0 1.8.8 1.8 1.8v6.9c0 1-.8 1.8-1.8 1.8H9.3L6 16.7v-2.2H6.3c-1 0-1.8-.8-1.8-1.8V5.8Z"
            stroke="currentColor"
            strokeWidth="1.6"
            strokeLinejoin="round"
          />
          <path d="M7 7.8h6M7 10h4.2" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
        </svg>
      );
    case "Privacy Policy":
      return (
        <svg viewBox="0 0 20 20" fill="none" aria-hidden="true" className={shared}>
          <path
            d="M10 3l5 1.8v4.4c0 3.4-2.2 6.4-5 7.6-2.8-1.2-5-4.2-5-7.6V4.8L10 3Z"
            stroke="currentColor"
            strokeWidth="1.6"
            strokeLinejoin="round"
          />
          <path d="m8.4 10 1.1 1.1 2.2-2.5" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      );
    case "Terms & Conditions":
      return (
        <svg viewBox="0 0 20 20" fill="none" aria-hidden="true" className={shared}>
          <path d="M5 4.5h7l3 3V15.5H5V4.5Z" stroke="currentColor" strokeWidth="1.6" strokeLinejoin="round" />
          <path d="M12 4.5V8h3.5" stroke="currentColor" strokeWidth="1.6" strokeLinejoin="round" />
          <path d="M7 10h6M7 12.5h6" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
        </svg>
      );
    default:
      return null;
  }
}

function LinkedInIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" aria-hidden="true" className={className}>
      <path
        fill="currentColor"
        d="M6.94 8.5H4V20h2.94V8.5ZM5.47 4A1.71 1.71 0 1 0 5.48 7.42 1.71 1.71 0 0 0 5.47 4ZM20 20h-2.95v-5.6c0-1.33-.03-3.05-1.86-3.05-1.87 0-2.16 1.46-2.16 2.95V20H10.1V8.5h2.83v1.57h.04c.39-.74 1.33-1.51 2.74-1.51 2.93 0 3.47 1.93 3.47 4.45V20Z"
      />
    </svg>
  );
}

function InstagramIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" aria-hidden="true" className={className}>
      <rect x="5" y="5" width="14" height="14" rx="4" stroke="currentColor" strokeWidth="1.8" />
      <circle cx="12" cy="12" r="3.4" stroke="currentColor" strokeWidth="1.8" />
      <circle cx="17" cy="7" r="1.1" fill="currentColor" />
    </svg>
  );
}

function YouTubeIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" aria-hidden="true" className={className}>
      <path
        fill="currentColor"
        d="M21.6 7.7a2.4 2.4 0 0 0-1.69-1.7C18.4 5.6 12 5.6 12 5.6s-6.4 0-7.9.4A2.4 2.4 0 0 0 2.4 7.7 25 25 0 0 0 2 12a25 25 0 0 0 .4 4.3 2.4 2.4 0 0 0 1.69 1.7c1.5.4 7.9.4 7.9.4s6.4 0 7.9-.4a2.4 2.4 0 0 0 1.69-1.7A25 25 0 0 0 22 12a25 25 0 0 0-.4-4.3ZM10 15.2V8.8l5.6 3.2-5.6 3.2Z"
      />
    </svg>
  );
}

function XIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" aria-hidden="true" className={className}>
      <path
        fill="currentColor"
        d="M17.5 3h3.1l-6.8 7.76L22 21h-5.9l-4.62-5.78L6.4 21H3.3l7.2-8.23L2 3h6.05l4.18 5.3L17.5 3Zm-1.04 16.2h1.72L7.1 4.76H5.25l11.2 14.44Z"
      />
    </svg>
  );
}

function FacebookIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" aria-hidden="true" className={className}>
      <path
        fill="currentColor"
        d="M13.5 22v-8h2.7l.4-3.1h-3.1V8.9c0-.9.25-1.5 1.54-1.5h1.67V4.5c-.28 0-1.22-.1-2.33-.1-2.3 0-3.87 1.4-3.87 4V11H8v3.1h2.5v8h3Z"
      />
    </svg>
  );
}

function FooterLink({ href, children }: { href: string; children: React.ReactNode }) {
  return (
    <Link
      href={href}
      className="text-[15px] leading-7 text-slate-600 transition-all duration-200 hover:-translate-x-0.5 hover:text-blue-700 hover:underline underline-offset-4 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 focus-visible:ring-offset-4"
    >
      {children}
    </Link>
  );
}

function FooterColumn({
  title,
  links,
}: {
  title: string;
  links: Array<{ label: string; href: string }>;
}) {
  return (
    <div>
      <h3 className="text-[15px] font-bold uppercase tracking-[0.22em] text-slate-950">
        {title}
      </h3>
      <div className="mt-6 h-px w-24 bg-blue-200" />
      <div className="mt-6 flex flex-col gap-4">
        {links.map((link) => (
          <FooterLink key={link.label} href={link.href}>
            <span className="inline-flex items-center gap-2">
              <FooterNavIcon label={link.label} className="h-4 w-4 shrink-0" />
              <span>{link.label}</span>
            </span>
          </FooterLink>
        ))}
      </div>
    </div>
  );
}

function FooterAccordion({
  title,
  links,
}: {
  title: string;
  links: Array<{ label: string; href: string }>;
}) {
  return (
    <details className="group border-b border-blue-100 py-4 last:border-b-0">
      <summary className="relative flex cursor-pointer list-none items-center rounded-xl py-1 pr-11 text-[15px] font-bold uppercase tracking-[0.18em] text-slate-950 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 focus-visible:ring-offset-4">
        <span className="absolute inset-x-0 text-center">{title}</span>
        <span className="absolute right-0 grid h-8 w-8 place-items-center rounded-full bg-blue-600 text-white transition-transform duration-200 group-open:rotate-45">
          <svg viewBox="0 0 20 20" aria-hidden="true" className="h-4 w-4">
            <path d="M10 4v12M4 10h12" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
          </svg>
        </span>
      </summary>
      <div className="mt-3 flex flex-col items-center gap-3 pb-1">
        {links.map((link) => (
          <FooterLink key={link.label} href={link.href}>
            <span className="inline-flex items-center gap-2">
              <FooterNavIcon label={link.label} className="h-4 w-4 shrink-0" />
              <span>{link.label}</span>
            </span>
          </FooterLink>
        ))}
      </div>
    </details>
  );
}

export function Footer() {
  const copyright = site.footer.copyright;

  return (
    <footer
      id="contact"
      className="relative overflow-hidden border-t border-blue-100 bg-[linear-gradient(180deg,#ffffff_0%,#f8fbff_100%)] text-slate-900"
    >
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_left,rgba(59,130,246,0.08),transparent_26%),radial-gradient(circle_at_bottom_right,rgba(96,165,250,0.06),transparent_24%)]" />
      <div className="relative mx-auto max-w-7xl px-4 py-10 sm:px-6 md:px-8 lg:px-12 lg:py-16">
        <div className="md:hidden">
          <div>
            <div className="flex items-center justify-center gap-2">
              <Image
                src="/brand/techvanta-mark.png"
                alt=""
                aria-hidden="true"
                width={44}
                height={44}
                className="h-10 w-10 shrink-0 object-contain"
              />
              <p className="text-center text-2xl font-semibold tracking-[-0.04em] text-slate-950 transition-colors duration-200 hover:text-blue-700">
                {site.companyInfo.name}
              </p>
            </div>
            <p className="mt-3 text-justify text-sm leading-6 text-slate-600">
              Forging The Future of Intelligent Technology - TechVanta Labs delivers scalable
              digital solutions, combining innovation, technical expertise, and client-focused
              support to help businesses streamline operations, strengthen brand presence, and
              accelerate sustainable growth.
            </p>

            <div className="mt-5 flex flex-wrap justify-center gap-3">
              {socialLinks.map(({ label, href, icon: Icon }) => (
                <Link
                  key={label}
                  href={href}
                  aria-label={label}
                  target="_blank"
                  rel="noreferrer noopener"
                  className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-blue-100 bg-white text-slate-700 shadow-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 focus-visible:ring-offset-4"
                >
                  <Icon className="h-4 w-4" />
                </Link>
              ))}
            </div>
          </div>

          <div className="mt-8 rounded-2xl border border-blue-100 bg-white/70 px-4 shadow-sm backdrop-blur">
            {footerColumns.map((column) => (
              <FooterAccordion key={column.title} title={column.title} links={column.links} />
            ))}
          </div>

          <div className="mt-8 border-t border-blue-100 pt-5 text-center text-sm text-slate-600">
            <p>{copyright}</p>
            <p className="mt-2">
              118, Sunder Nagar, Ashoka Garden, Bhopal, 462023, Madhya Pradesh.
            </p>
          </div>
        </div>

        <div className="hidden md:block xl:hidden">
          <div className="grid gap-8 md:grid-cols-[0.95fr_1.05fr] md:items-start">
            <div>
              <div className="flex items-center gap-2">
                <Image
                  src="/brand/techvanta-mark.png"
                  alt=""
                  aria-hidden="true"
                  width={48}
                  height={48}
                  className="h-11 w-11 shrink-0 object-contain"
                />
                <p className="text-2xl font-semibold tracking-[-0.05em] text-slate-950 transition-colors duration-200 hover:text-blue-700 sm:text-3xl">
                  {site.companyInfo.name}
                </p>
              </div>
              <p className="mt-4 mx-auto max-w-lg text-justify text-pretty text-[14px] leading-7 text-slate-600 sm:text-[15px] sm:leading-7">
                Forging The Future of Intelligent Technology - TechVanta Labs delivers scalable
                digital solutions, combining innovation, technical expertise, and client-focused
                support to help businesses streamline operations, strengthen brand presence, and
                accelerate sustainable growth.
              </p>

              <div className="mt-6 flex flex-wrap gap-2.5">
                {socialLinks.map(({ label, href, icon: Icon }) => (
                  <Link
                    key={label}
                    href={href}
                    aria-label={label}
                    target="_blank"
                    rel="noreferrer noopener"
                    className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-blue-100 bg-white text-slate-700 shadow-sm transition-all duration-200 hover:-translate-y-0.5 hover:border-blue-200 hover:text-blue-700 hover:shadow-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 focus-visible:ring-offset-4"
                  >
                    <Icon className="h-4 w-4" />
                  </Link>
                ))}
              </div>

              <div className="mt-6 rounded-[1.5rem] border border-blue-100 bg-white/70 p-4 shadow-sm backdrop-blur-sm">
                <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-blue-700">
                  Contact
                </p>
                <p className="mt-2.5 text-sm leading-6 text-slate-600">
                  118, Sunder Nagar, Ashoka Garden, Bhopal, 462023, Madhya Pradesh.
                </p>
              </div>
            </div>

            <div className="grid gap-4 sm:grid-cols-2 sm:gap-5">
              {footerColumns.map((column) => (
                <FooterColumn key={column.title} title={column.title} links={column.links} />
              ))}
            </div>
          </div>

          <div className="mt-8 border-t border-blue-100 pt-4">
            <p className="text-center text-xs text-slate-500 sm:text-sm">{copyright}</p>
          </div>
        </div>

        <div className="hidden xl:block">
          <div className="grid gap-12 lg:grid-cols-2 xl:grid-cols-[1.2fr_0.8fr_0.8fr_0.8fr] xl:items-start">
            <div>
              <div className="flex items-center gap-3">
                <Image
                  src="/brand/techvanta-mark.png"
                  alt=""
                  aria-hidden="true"
                  width={56}
                  height={56}
                  className="h-12 w-12 shrink-0 object-contain"
                />
                <p className="whitespace-nowrap text-3xl font-semibold tracking-[-0.05em] text-slate-950 transition-colors duration-200 hover:text-blue-700 sm:text-4xl">
                  {site.companyInfo.name}
                </p>
              </div>
              <p className="mt-6 mx-auto max-w-md text-justify text-pretty text-[16px] leading-8 text-slate-600">
                Forging The Future of Intelligent Technology - TechVanta Labs delivers scalable
                digital solutions, combining innovation, technical expertise, and client-focused
                support to help businesses streamline operations, strengthen brand presence, and
                accelerate sustainable growth.
              </p>

              <div className="mt-10 h-px w-full max-w-[86%] bg-blue-200" />

              <div className="mt-8 flex flex-wrap gap-4">
                {socialLinks.map(({ label, href, icon: Icon }) => (
                  <Link
                    key={label}
                    href={href}
                    aria-label={label}
                    target="_blank"
                    rel="noreferrer noopener"
                    className="inline-flex h-12 w-12 items-center justify-center rounded-full border border-blue-100 bg-white text-slate-700 shadow-sm transition-all duration-200 hover:-translate-y-0.5 hover:border-blue-200 hover:text-blue-700 hover:shadow-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 focus-visible:ring-offset-4"
                  >
                    <Icon className="h-5 w-5" />
                  </Link>
                ))}
              </div>
            </div>

            {footerColumns.map((column) => (
              <FooterColumn key={column.title} title={column.title} links={column.links} />
            ))}
          </div>

          <div className="mt-12 border-t border-blue-100 pt-6 sm:mt-14">
            <div className="flex flex-col items-center justify-between gap-4 text-center md:flex-row md:text-left">
              <p className="text-sm text-slate-600">{copyright}</p>
              <p className="text-sm text-slate-600">
                118, Sunder Nagar, Ashoka Garden, Bhopal, 462023, Madhya Pradesh.
              </p>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
