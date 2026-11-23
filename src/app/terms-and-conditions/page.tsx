import type { Metadata } from "next";
import Link from "next/link";
import type { ReactNode } from "react";

import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { GrievanceOfficerBlock } from "@/components/legal/GrievanceOfficerBlock";
import { licencePolicy, site } from "@/data/site";
import { buildPageMetadata } from "@/lib/seo";

export const metadata: Metadata = buildPageMetadata({
  title: "Terms & Conditions | TechVanta Labs",
  description:
    "Read the Terms & Conditions that govern access to and use of TechVanta Labs' website, services, products, and platforms.",
  pathname: "/terms-and-conditions",
  keywords: ["terms and conditions", "legal", "website terms", "service terms"],
});

function IconFrame({ children }: { children: ReactNode }) {
  return <svg viewBox="0 0 24 24" className="h-5 w-5">{children}</svg>;
}

function ShieldIcon() {
  return (
    <IconFrame>
      <path
        d="M12 3 19 6v5c0 5-3.3 8.5-7 10-3.7-1.5-7-5-7-10V6l7-3Z"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinejoin="round"
      />
      <path
        d="M9.4 12.2 11.3 14l3.3-4"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </IconFrame>
  );
}

function DocumentIcon() {
  return (
    <IconFrame>
      <path
        d="M7 3.5h6l4 4v13H7z"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinejoin="round"
      />
      <path d="M13 3.5v4h4" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinejoin="round" />
      <path d="M9.5 12h5M9.5 15h5" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
    </IconFrame>
  );
}

function UseIcon() {
  return (
    <IconFrame>
      <path
        d="M5.5 12a6.5 6.5 0 1 0 13 0 6.5 6.5 0 0 0-13 0Z"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.8"
      />
      <path d="M9 12h6" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
      <path d="M12 9v6" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
    </IconFrame>
  );
}

function CalendarIcon() {
  return (
    <IconFrame>
      <rect x="4" y="5" width="16" height="14" rx="3" fill="none" stroke="currentColor" strokeWidth="1.8" />
      <path d="M4 9h16" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
      <path d="M8 3.5v3M16 3.5v3" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
    </IconFrame>
  );
}

function AdviceIcon() {
  return (
    <IconFrame>
      <path
        d="M12 3a8.5 8.5 0 0 0-5.9 14.6L5 21l3.2-1.1A8.5 8.5 0 1 0 12 3Z"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinejoin="round"
      />
      <path d="M12 8v4" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
      <circle cx="12" cy="15.5" r="0.9" fill="currentColor" />
    </IconFrame>
  );
}

function LockIcon() {
  return (
    <IconFrame>
      <rect x="5" y="11" width="14" height="9" rx="2.5" fill="none" stroke="currentColor" strokeWidth="1.8" />
      <path
        d="M8 11V8.8A4 4 0 0 1 12 5a4 4 0 0 1 4 3.8V11"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="round"
      />
    </IconFrame>
  );
}

function WarningIcon() {
  return (
    <IconFrame>
      <path
        d="M12 4 21 19H3L12 4Z"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinejoin="round"
      />
      <path d="M12 9v4" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
      <circle cx="12" cy="16" r="0.9" fill="currentColor" />
    </IconFrame>
  );
}

function ScaleIcon() {
  return (
    <IconFrame>
      <path d="M12 4v16" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
      <path d="M6 7h12" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
      <path d="M8 7 5 12h6L8 7Z" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinejoin="round" />
      <path d="M16 7 13 12h6l-3-5Z" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinejoin="round" />
    </IconFrame>
  );
}

function LinkIcon() {
  return (
    <IconFrame>
      <path
        d="M9 12a3 3 0 0 1 3-3h2.5a3 3 0 0 1 0 6H12"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="round"
      />
      <path
        d="M15 12a3 3 0 0 1-3 3H9.5a3 3 0 0 1 0-6H12"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="round"
      />
    </IconFrame>
  );
}

function StopIcon() {
  return (
    <IconFrame>
      <path
        d="M7 7h10v10H7z"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinejoin="round"
      />
      <path d="M9 9l6 6M15 9l-6 6" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
    </IconFrame>
  );
}

function UpdateIcon() {
  return (
    <IconFrame>
      <path
        d="M20 12a8 8 0 1 1-2.3-5.7"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="round"
      />
      <path d="M20 5v5h-5" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
    </IconFrame>
  );
}

function GavelIcon() {
  return (
    <IconFrame>
      <path d="M14 5.5 18.5 10" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
      <path d="M8 11.5 12.5 16" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
      <path d="M10 9.5 14.5 14" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
      <path d="M7 17h10" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
      <path d="M5 19h14" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
    </IconFrame>
  );
}

function GlobeIcon() {
  return (
    <IconFrame>
      <circle cx="12" cy="12" r="8.5" fill="none" stroke="currentColor" strokeWidth="1.8" />
      <path d="M3.5 12h17" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
      <path d="M12 3.5c2.4 2.1 3.8 5 3.8 8.5S14.4 18.9 12 21" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
      <path d="M12 3.5c-2.4 2.1-3.8 5-3.8 8.5S9.6 18.9 12 21" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
    </IconFrame>
  );
}

function InfoCard({
  icon,
  label,
  value,
}: {
  icon: ReactNode;
  label: string;
  value: string;
}) {
  return (
    <div className="group rounded-[1.5rem] border border-blue-100 bg-[linear-gradient(180deg,#eff6ff_0%,#ffffff_100%)] p-4 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-blue-200 hover:shadow-[0_16px_34px_rgba(37,99,235,0.08)]">
      <div className="flex items-center gap-2">
        <div className="mobile-card-icon flex h-8 w-8 items-center justify-center rounded-xl border border-blue-100 bg-blue-50 text-blue-600 transition-all duration-300 group-hover:border-blue-600 group-hover:bg-blue-600 group-hover:text-white group-hover:shadow-[0_0_0_6px_rgba(59,130,246,0.12)]">
          {icon}
        </div>
        <p className="text-xs font-semibold uppercase tracking-[0.24em] text-blue-600">{label}</p>
      </div>
      <p className="mt-2 text-sm font-semibold text-slate-950">{value}</p>
    </div>
  );
}

function TermsSection({
  icon,
  title,
  children,
}: {
  icon: ReactNode;
  title: string;
  children: ReactNode;
}) {
  return (
    <section className="group rounded-[2rem] border border-slate-200 bg-white p-6 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-blue-200 hover:shadow-[0_16px_34px_rgba(37,99,235,0.08)] sm:p-7">
      <div className="flex items-center gap-3">
        <div className="mobile-card-icon flex h-10 w-10 shrink-0 items-center justify-center rounded-2xl border border-blue-100 bg-blue-50 text-blue-600 transition-all duration-300 group-hover:border-blue-600 group-hover:bg-blue-600 group-hover:text-white group-hover:shadow-[0_0_0_6px_rgba(59,130,246,0.12)]">
          {icon}
        </div>
        <h2 className="card-title text-slate-950">{title}</h2>
      </div>
      <div className="mt-4 space-y-4 text-sm leading-7 text-slate-600 sm:text-base">{children}</div>
    </section>
  );
}

function BulletList({ items }: { items: string[] }) {
  return (
    <ul className="space-y-2">
      {items.map((item) => (
        <li key={item} className="flex gap-3">
          <span className="mt-2 h-2 w-2 shrink-0 rounded-full bg-blue-600" />
          <span>{item}</span>
        </li>
      ))}
    </ul>
  );
}

export default function TermsPage() {
  return (
    <div className="bg-white text-slate-950">
      <section className="bg-white py-6 sm:py-8 lg:py-9 xl:py-12">
        <Container>
          <div className="max-w-4xl">
	            <SectionHeading
	              title="Terms & Conditions"
	              description="These Terms & Conditions define the rules, responsibilities, and legal obligations governing access to and use of TechVanta Labs’ website, digital platforms, products, applications, and related services."
	              descriptionClassName="text-[16px] leading-7 sm:text-[16px] sm:leading-7"
	            />
	          </div>

          <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            <InfoCard icon={<DocumentIcon />} label="Document" value="TechVanta Labs Terms" />
            <InfoCard icon={<GlobeIcon />} label="Website" value={site.contactInfo.website} />
            <InfoCard icon={<CalendarIcon />} label="Last Updated" value="23 November 2026" />
            <InfoCard icon={<ScaleIcon />} label="Jurisdiction" value="Bhopal, Madhya Pradesh, India" />
          </div>

          <div className="mt-8 grid gap-6">
            <TermsSection icon={<ShieldIcon />} title="Agreement to Terms">
              <p>
                These Terms & Conditions (“Terms”, “Agreement”, or “Terms & Conditions”) govern your access
                to and use of the website TechVanta Labs, including any associated platforms, applications,
                software, products, content, or services operated by TechVanta Labs Pvt. Ltd. (“TechVanta
                Labs”, “Company”, “we”, “our”, or “us”).
              </p>
              <p>
                By accessing, browsing, or using our website or Services, you acknowledge that you have
                read, understood, and agreed to be legally bound by these Terms & Conditions and all
                applicable laws and regulations.
              </p>
              <p className="font-semibold text-slate-950">
                If you do not agree with any part of these Terms, you must discontinue use of the Services
                immediately.
              </p>
            </TermsSection>

            <TermsSection icon={<DocumentIcon />} title="Ownership & Intellectual Property Rights">
              <p>
                All content, materials, and intellectual property available through the Services, including
                but not limited to software, source code, text, graphics, logos, trademarks, icons, images,
                videos, designs, user interfaces, databases, and documentation, are the exclusive property
                of TechVanta Labs or its respective licensors and are protected under applicable
                intellectual property, copyright, trademark, and related laws.
              </p>
              <p>Users shall not, without prior written authorization from TechVanta Labs:</p>
              <BulletList
                items={[
                  "Copy, reproduce, republish, distribute, modify, transmit, display, or commercially exploit any content",
                  "Reverse engineer, decompile, or attempt to derive source code from any Service component",
                  "Remove, alter, or obscure copyright notices, trademarks, or proprietary markings",
                  "Use Company branding, trademarks, or logos in any manner that may imply affiliation or endorsement",
                ]}
              />
              <p className="font-semibold text-slate-950">
                Any unauthorized use of Company content, intellectual property, or Services is strictly
                prohibited and may result in legal action under applicable laws.
              </p>
            </TermsSection>

            <TermsSection icon={<UseIcon />} title="Permitted Use">
              <p>
                Users agree to access and use the Services solely for lawful purposes and in compliance with
                these Terms & Conditions.
              </p>
              <p>Users must not:</p>
              <BulletList
                items={[
                  "Interfere with or disrupt the integrity, security, or performance of the Services",
                  "Attempt unauthorized access to systems, servers, databases, or networks",
                  "Use automated scripts, bots, crawlers, scrapers, or similar technologies without authorization",
                  "Upload, distribute, or transmit viruses, malware, or harmful code",
                  "Engage in activities that violate applicable laws, regulations, or third-party rights",
                ]}
              />
              <p className="font-semibold text-slate-950">
                Violation of these Terms may result in suspension or termination of access and may expose
                the user to civil or criminal liability.
              </p>
            </TermsSection>

            <TermsSection icon={<AdviceIcon />} title="No Professional Advice or Binding Offer">
              <p>
                The information available on this website is provided solely for general informational and
                business reference purposes.
              </p>
              <p>Nothing contained on the website shall constitute:</p>
              <BulletList
                items={[
                  "Professional, legal, financial, or technical advice",
                  "A legally binding offer or contractual commitment",
                  "A solicitation or guarantee regarding products or services",
                ]}
              />
              <p>
                Any formal engagement with TechVanta Labs shall be subject to mutually executed agreements,
                proposals, Statements of Work (SOW), Master Service Agreements (MSA), or other contractual
                documentation.
              </p>
            </TermsSection>

            <TermsSection icon={<LockIcon />} title="Privacy & Data Protection">
              <p>
                Your use of the Services is also governed by our Privacy Policy, which explains how we
                collect, process, store, use, and safeguard personal information.
              </p>
              <p className="font-semibold text-slate-950">
                By using the Services, you consent to the data handling practices outlined in our Privacy Policy.
              </p>
            </TermsSection>

            <TermsSection icon={<WarningIcon />} title="Disclaimers">
              <p>
                The Services and all associated content are provided on an “as is” and “as available” basis without
                warranties or guarantees of any kind, whether express, implied, statutory, or otherwise.
              </p>
              <p>TechVanta Labs does not warrant that:</p>
              <BulletList
                items={[
                  "The Services will operate uninterrupted, secure, or error-free",
                  "Website content will always be accurate, reliable, complete, or current",
                  "Defects, bugs, or vulnerabilities will be corrected immediately",
                  "The Services will meet every user requirement or expectation",
                ]}
              />
              <p>
                To the maximum extent permitted under applicable law, TechVanta Labs expressly disclaims all implied
                warranties, including merchantability, fitness for a particular purpose, title, and non-infringement.
              </p>
            </TermsSection>

            <TermsSection icon={<ScaleIcon />} title="Limitation of Liability">
              <p>
                To the fullest extent permitted by applicable law, TechVanta Labs, its directors, employees,
                affiliates, partners, licensors, and service providers shall not be liable for any direct, indirect,
                incidental, consequential, special, punitive, or exemplary damages arising from or related to the use
                or inability to use the Services.
              </p>
              <p>This includes, without limitation:</p>
              <BulletList
                items={[
                  "Loss of profits, revenue, business, or goodwill",
                  "Data loss, security breaches, or service interruptions",
                  "Operational downtime or business disruption",
                  "Unauthorized access or third-party misuse",
                ]}
              />
              <p>
                In all circumstances, the total cumulative liability of TechVanta Labs shall not exceed the amount
                paid by the user to the Company for the applicable Services, if any.
              </p>
            </TermsSection>

            <TermsSection icon={<UpdateIcon />} title="Modifications, Updates & Corrections">
              <p>
                TechVanta Labs reserves the right to modify, update, suspend, discontinue, or correct any aspect of
                the Services or these Terms & Conditions at any time without prior notice.
              </p>
              <p>
                We do not guarantee that website content will always remain free from inaccuracies, omissions, or
                technical errors. Continued use of the Services after updates constitutes acceptance of the revised
                Terms.
              </p>
            </TermsSection>

            <TermsSection icon={<LinkIcon />} title="Third-Party Links & External Services">
              <p>
                The Services may contain links to third-party websites, tools, or platforms for informational or
                operational convenience.
              </p>
              <p>TechVanta Labs:</p>
              <BulletList
                items={[
                  "Does not own, manage, or control third-party platforms",
                  "Does not guarantee the accuracy or reliability of external content",
                  "Shall not be responsible for third-party policies, security, or practices",
                  "Disclaims liability for any loss or damage arising from third-party interactions",
                ]}
              />
              <p className="font-semibold text-slate-950">
                Users access external websites at their own discretion and risk.
              </p>
            </TermsSection>

            <TermsSection icon={<StopIcon />} title="Suspension & Termination">
              <p>
                TechVanta Labs reserves the right to suspend, restrict, or terminate access to the Services, without
                prior notice, if a user is found to have violated these Terms, engaged in unlawful conduct, or
                compromised the integrity or security of the Services.
              </p>
              <p className="font-semibold text-slate-950">
                Upon termination, all rights granted to the user under these Terms shall immediately cease.
              </p>
            </TermsSection>

            <TermsSection icon={<DocumentIcon />} title="Software Licences (Personal Desktop Screen)">
              <p>These terms apply when you buy a licence for Personal Desktop Screen on our licence store.</p>
              <BulletList
                items={[
                  "Seller: TechVanta Labs Pvt Ltd, GSTIN 23AAMCT5122H1ZG, 118, Sunder Nagar, Ashoka Garden, Bhopal – 462023, Madhya Pradesh.",
                  "A licence is sold per PC, for a one-time price plus 18% GST (SAC 997331 for licences and screens). “Lifetime” means the life of that PC and that product, not the life of the buyer.",
                  licencePolicy.hardware,
                  licencePolicy.updates,
                  licencePolicy.support,
                  "Licences are non-refundable and non-transferable, as set out in the Cancellation & Refund Policy. A payment taken in error (a double charge, or money taken with no order created) is returned to the original payment method. Rights that cannot be excluded by law are not affected.",
                  "The licence terms (EULA) shown when you install the app also apply to your use of the software.",
                  "The notice on this page that these Terms may change without prior notice does not apply to a licence you have already paid for.",
                ]}
              />
              <p>
                Read the{" "}
                <Link href="/cancellation-refund-policy" className="font-medium text-blue-600 no-underline transition-colors hover:text-blue-700">
                  Cancellation & Refund Policy
                </Link>{" "}
                for details.
              </p>
            </TermsSection>

            <TermsSection icon={<GavelIcon />} title="Governing Law & Jurisdiction">
              <p>
                These Terms & Conditions shall be governed by and interpreted in accordance with the laws of India,
                without regard to conflict-of-law principles.
              </p>
              <p>
                Any disputes, claims, or legal proceedings arising out of or relating to these Terms or the Services
                shall be subject to the exclusive jurisdiction of the competent courts located in Bhopal, Madhya
                Pradesh, India.
              </p>
            </TermsSection>

            <TermsSection icon={<DocumentIcon />} title="Entire Agreement">
              <p>
                These Terms & Conditions, together with our Privacy Policy, our Cancellation & Refund Policy, the licence
                terms (EULA) of Personal Desktop Screen, and any executed agreements, proposals, Statements of Work, or
                service contracts, constitute the complete and entire agreement between the
                user and TechVanta Labs concerning the use of the Services.
              </p>
              <p>
                No waiver or modification of these Terms shall be considered valid unless made in writing by TechVanta
                Labs.
              </p>
            </TermsSection>

            <TermsSection icon={<ShieldIcon />} title="Grievance Officer">
              <p>
                In line with the Information Technology (Intermediary Guidelines and Digital Media Ethics Code) Rules, 2021, you can
                send any complaint about the Services to our Grievance Officer:
              </p>
              <GrievanceOfficerBlock />
            </TermsSection>

            <TermsSection icon={<ShieldIcon />} title="Contact Information">
              <p>For any questions, clarifications, legal notices, or concerns related to these Terms & Conditions, please contact:</p>
              <div className="rounded-[1.5rem] border border-slate-200 bg-slate-50 p-5 text-sm leading-7 text-slate-600">
                <p className="font-semibold text-slate-950">TechVanta Labs Pvt. Ltd.</p>
                <p>
                  Email:{" "}
	                  <a
	                    href="mailto:info@techvantalabs.com"
	                    className="font-medium text-blue-600 no-underline transition-colors hover:text-blue-700"
	                  >
	                    info@techvantalabs.com
	                  </a>
                </p>
                <p>Address: 118, Sunder Nagar, Ashoka Garden, Bhopal – 462023, Madhya Pradesh, India.</p>
              </div>
            </TermsSection>
          </div>
        </Container>
      </section>
    </div>
  );
}
