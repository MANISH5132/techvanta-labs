import type { Metadata } from "next";
import type { ReactNode } from "react";

import { GrievanceOfficerBlock } from "@/components/legal/GrievanceOfficerBlock";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { site } from "@/data/site";
import { buildPageMetadata } from "@/lib/seo";

export const metadata: Metadata = buildPageMetadata({
  title: "Privacy Policy | TechVanta Labs",
  description: "Read how TechVanta Labs collects, uses, stores, shares, and protects personal information.",
  pathname: "/privacy-policy",
  keywords: ["privacy policy", "data protection", "personal information", "cookies"],
});

function PolicySection({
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
      <div className="mt-4 space-y-4 text-justify text-sm leading-7 text-slate-600 sm:text-base">
        {children}
      </div>
    </section>
  );
}

function IconFrame({ children }: { children: ReactNode }) {
  return <svg viewBox="0 0 24 24" className="h-5 w-5">{children}</svg>;
}

function ShieldIcon() {
  return (
    <IconFrame>
      <path d="M12 3 19 6v5c0 5-3.3 8.5-7 10-3.7-1.5-7-5-7-10V6l7-3Z" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinejoin="round" />
      <path d="M9.4 12.2 11.3 14l3.3-4" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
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

function CalendarIcon() {
  return (
    <IconFrame>
      <rect x="4" y="5" width="16" height="14" rx="3" fill="none" stroke="currentColor" strokeWidth="1.8" />
      <path d="M4 9h16" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
      <path d="M8 3.5v3M16 3.5v3" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
    </IconFrame>
  );
}

function CheckIcon() {
  return (
    <IconFrame>
      <circle cx="12" cy="12" r="8.5" fill="none" stroke="currentColor" strokeWidth="1.8" />
      <path d="M8.8 12.2 11 14.4 15.4 9.8" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
    </IconFrame>
  );
}

function MegaphoneIcon() {
  return (
    <IconFrame>
      <path d="M4 13v-2l11-4v10l-11-4Z" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinejoin="round" />
      <path d="M15 8.8 19 7v10l-4-1.8" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinejoin="round" />
      <path d="M7 13.8v3.2a1 1 0 0 0 1 1h1" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
    </IconFrame>
  );
}

function ShareIcon() {
  return (
    <IconFrame>
      <circle cx="6" cy="12" r="2" fill="none" stroke="currentColor" strokeWidth="1.8" />
      <circle cx="18" cy="7" r="2" fill="none" stroke="currentColor" strokeWidth="1.8" />
      <circle cx="18" cy="17" r="2" fill="none" stroke="currentColor" strokeWidth="1.8" />
      <path d="M7.7 11.2 16.1 7.8M7.7 12.8 16.1 16.2" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
    </IconFrame>
  );
}

function LockIcon() {
  return (
    <IconFrame>
      <rect x="5" y="11" width="14" height="9" rx="2.5" fill="none" stroke="currentColor" strokeWidth="1.8" />
      <path d="M8 11V8.8A4 4 0 0 1 12 5a4 4 0 0 1 4 3.8V11" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
    </IconFrame>
  );
}

function ClockIcon() {
  return (
    <IconFrame>
      <circle cx="12" cy="12" r="8.5" fill="none" stroke="currentColor" strokeWidth="1.8" />
      <path d="M12 7.5v5l3.5 2" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
    </IconFrame>
  );
}

function LinkIcon() {
  return (
    <IconFrame>
      <path d="M9 12a3 3 0 0 1 3-3h2.5a3 3 0 0 1 0 6H12" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
      <path d="M15 12a3 3 0 0 1-3 3H9.5a3 3 0 0 1 0-6H12" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
    </IconFrame>
  );
}

function UserRightsIcon() {
  return (
    <IconFrame>
      <circle cx="12" cy="8.5" r="3" fill="none" stroke="currentColor" strokeWidth="1.8" />
      <path d="M6.5 19a5.5 5.5 0 0 1 11 0" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
    </IconFrame>
  );
}

function UpdateIcon() {
  return (
    <IconFrame>
      <path d="M20 12a8 8 0 1 1-2.3-5.7" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
      <path d="M20 5v5h-5" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
    </IconFrame>
  );
}

function ContactIcon() {
  return (
    <IconFrame>
      <path d="M4.5 6.5h15v11h-15z" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinejoin="round" />
      <path d="m6 8 6 4 6-4" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
    </IconFrame>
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

export default function PrivacyPage() {
  return (
    <div className="bg-white text-slate-950">
      <section className="bg-white py-6 sm:py-8 lg:py-9 xl:py-12">
        <Container>
          <div className="max-w-4xl">
            <SectionHeading
              title="Privacy Policy"
              description="This Privacy Policy outlines how TechVanta Labs collects, processes, stores, uses, and safeguards user information across our website, applications, and related digital services, ensuring transparency, security, and responsible data handling practices."
              descriptionClassName="text-justify text-[16px] leading-7 sm:text-[16px] sm:leading-7"
            />
          </div>

          <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            <div className="group rounded-[1.5rem] border border-blue-100 bg-[linear-gradient(180deg,#eff6ff_0%,#ffffff_100%)] p-4 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-blue-200 hover:shadow-[0_16px_34px_rgba(37,99,235,0.08)]">
              <div className="flex items-center gap-2">
                <div className="mobile-card-icon flex h-8 w-8 items-center justify-center rounded-xl border border-blue-100 bg-blue-50 text-blue-600 transition-all duration-300 group-hover:border-blue-600 group-hover:bg-blue-600 group-hover:text-white group-hover:shadow-[0_0_0_6px_rgba(59,130,246,0.12)]">
                  <ShieldIcon />
                </div>
                <p className="text-xs font-semibold uppercase tracking-[0.24em] text-blue-600">Entity</p>
              </div>
              <p className="mt-2 text-sm font-semibold text-slate-950">TechVanta Labs Pvt Ltd</p>
            </div>
            <div className="group rounded-[1.5rem] border border-blue-100 bg-[linear-gradient(180deg,#eff6ff_0%,#ffffff_100%)] p-4 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-blue-200 hover:shadow-[0_16px_34px_rgba(37,99,235,0.08)]">
              <div className="flex items-center gap-2">
                <div className="mobile-card-icon flex h-8 w-8 items-center justify-center rounded-xl border border-blue-100 bg-blue-50 text-blue-600 transition-all duration-300 group-hover:border-blue-600 group-hover:bg-blue-600 group-hover:text-white group-hover:shadow-[0_0_0_6px_rgba(59,130,246,0.12)]">
                  <GlobeIcon />
                </div>
                <p className="text-xs font-semibold uppercase tracking-[0.24em] text-blue-600">Website</p>
              </div>
              <p className="mt-2 break-all text-sm font-semibold text-slate-950">
                {site.contactInfo.website}
              </p>
            </div>
            <div className="group rounded-[1.5rem] border border-blue-100 bg-[linear-gradient(180deg,#eff6ff_0%,#ffffff_100%)] p-4 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-blue-200 hover:shadow-[0_16px_34px_rgba(37,99,235,0.08)]">
              <div className="flex items-center gap-2">
                <div className="mobile-card-icon flex h-8 w-8 items-center justify-center rounded-xl border border-blue-100 bg-blue-50 text-blue-600 transition-all duration-300 group-hover:border-blue-600 group-hover:bg-blue-600 group-hover:text-white group-hover:shadow-[0_0_0_6px_rgba(59,130,246,0.12)]">
                  <CalendarIcon />
                </div>
                <p className="text-xs font-semibold uppercase tracking-[0.24em] text-blue-600">
                  Last Updated
                </p>
              </div>
              <p className="mt-2 text-sm font-semibold text-slate-950">23/11/2026</p>
            </div>
            <div className="group rounded-[1.5rem] border border-blue-100 bg-[linear-gradient(180deg,#eff6ff_0%,#ffffff_100%)] p-4 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-blue-200 hover:shadow-[0_16px_34px_rgba(37,99,235,0.08)]">
              <div className="flex items-center gap-2">
                <div className="mobile-card-icon flex h-8 w-8 items-center justify-center rounded-xl border border-blue-100 bg-blue-50 text-blue-600 transition-all duration-300 group-hover:border-blue-600 group-hover:bg-blue-600 group-hover:text-white group-hover:shadow-[0_0_0_6px_rgba(59,130,246,0.12)]">
                  <CheckIcon />
                </div>
                <p className="text-xs font-semibold uppercase tracking-[0.24em] text-blue-600">Consent</p>
              </div>
              <p className="mt-2 text-sm font-semibold text-slate-950">
                We value and protect your privacy
              </p>
            </div>
          </div>

          <div className="mt-8 grid gap-6">
            <PolicySection icon={<ShieldIcon />} title="Overview">
              <p>
                TechVanta Labs Pvt. Ltd. (“TechVanta Labs”, “Company”, “we”, “our”, or “us”) is
                committed to protecting the privacy, confidentiality, and security of personal
                information entrusted to us. This Privacy Policy outlines how we collect, use,
                process, store, disclose, and safeguard information obtained through our website,
                products, applications, and associated services available through TechVanta Labs
                (collectively referred to as the “Services”).
              </p>
              <p>
                By accessing or using our Services, you acknowledge that you have read, understood,
                and agreed to the practices described in this Privacy Policy.
              </p>
            </PolicySection>

            <PolicySection icon={<GlobeIcon />} title="Information We Collect">
              <p>
                We may collect and process different categories of information depending on your
                interaction with our Services.
              </p>

              <h3 className="text-base font-medium text-blue-600 sm:text-lg">
                Information Provided Directly by Users
              </h3>
              <p>We may collect information voluntarily provided by users, including but not limited to:</p>
              <BulletList
                items={[
                  "Full name, email address, phone number, organization name, and designation",
                  "Information submitted through contact forms, inquiry forms, registration forms, surveys, or service requests",
                  "Communication details shared through email, chat, support tickets, or other communication channels",
                  "Any additional information voluntarily provided during interactions with the Company",
                ]}
              />

              <h3 className="text-base font-medium text-blue-600 sm:text-lg">
                Automatically Collected Information
              </h3>
              <p>
                When users access our Services, certain technical and usage-related information may
                be collected automatically, including:
              </p>
              <BulletList
                items={[
                  "IP address and approximate geographic location",
                  "Browser type, operating system, and device information",
                  "Pages visited, session duration, click activity, and navigation patterns",
                  "Referring URLs, search engines, and search keywords used to access our website",
                  "Log data and diagnostic information related to system performance and security",
                ]}
              />
              <p>
                This information is collected to improve website functionality, analyze usage
                trends, enhance user experience, and maintain service reliability and security.
              </p>

              <h3 className="text-base font-medium text-blue-600 sm:text-lg">
                Licence Portal and Personal Desktop Screen App
              </h3>
              <BulletList
                items={[
                  "If you buy a licence on the licence portal (multidesk.techvantalabs.com), it stores your account, order, invoice and machine-code data, to issue the licence and to meet GST and accounting rules.",
                  "From version 1.14.1, the Personal Desktop Screen app (formerly Multi-Desktop Manager) may contact multidesk.techvantalabs.com when the PC is online, to read the correct date and record when the free trial started. It sends only an anonymous code made from the PC's hardware ID (a one-way hash), the kind of ID and the app version. The app works offline as before.",
                ]}
              />

              <h3 className="text-base font-medium text-blue-600 sm:text-lg">
                Cookies and Tracking Technologies
              </h3>
              <p>
                TechVanta Labs may use cookies, web beacons, analytics tools, and similar tracking
                technologies to improve website performance and personalize user experience.
              </p>
              <p>These technologies may be used to:</p>
              <BulletList
                items={[
                  "Remember user preferences and settings",
                  "Analyze website traffic and visitor behavior",
                  "Improve content relevance and service performance",
                  "Support security and fraud prevention measures",
                ]}
              />
              <p>
                Users may disable cookies through their browser settings; however, certain features
                or functionalities of the website may not operate properly as a result.
              </p>
              <p className="font-semibold text-slate-950">
                Important: TechVanta Labs does not use cookies to store sensitive personal information.
              </p>
            </PolicySection>

            <PolicySection icon={<UpdateIcon />} title="How We Use Your Information">
              <p>
                The information collected may be used for legitimate business and operational
                purposes, including but not limited to:
              </p>
              <BulletList
                items={[
                  "Responding to inquiries, support requests, and service-related communications",
                  "Providing, maintaining, and improving our Services",
                  "Personalizing user experience and content delivery",
                  "Sending product updates, newsletters, service announcements, and promotional communications",
                  "Conducting analytics, market research, and business intelligence activities",
                  "Monitoring system performance, preventing unauthorized access, and ensuring platform security",
                  "Complying with applicable legal, contractual, and regulatory obligations",
                ]}
              />
              <p className="font-semibold text-slate-950">
                TechVanta Labs does not sell, rent, lease, or trade personal information to
                third-party marketing organizations.
              </p>
            </PolicySection>

            <PolicySection icon={<MegaphoneIcon />} title="Communications and User Preferences">
              <p>TechVanta Labs may communicate with users regarding:</p>
              <BulletList
                items={[
                  "Service-related updates and operational notifications",
                  "Product enhancements and feature announcements",
                  "Security alerts and policy-related updates",
                  "Marketing or promotional communications, where permitted by law",
                ]}
              />
              <p>
                Users may opt out of receiving marketing communications at any time by using the
                unsubscribe option included in such communications or by contacting us directly.
              </p>
            </PolicySection>

            <PolicySection icon={<ShareIcon />} title="Data Sharing and Disclosure">
              <p>
                TechVanta Labs may disclose or share information only under limited and lawful
                circumstances, including:
              </p>
              <BulletList
                items={[
                  "With authorized service providers, vendors, or partners supporting hosting, analytics, security, or operational activities",
                  "When required by applicable law, legal proceedings, court orders, or regulatory authorities",
                  "To protect the rights, property, systems, users, or safety of TechVanta Labs or the public",
                  "In connection with business restructuring, mergers, acquisitions, or asset transfers, subject to appropriate confidentiality obligations",
                  "With user consent, where applicable",
                ]}
              />
              <p className="font-semibold text-slate-950">
                We do not disclose personally identifiable information to third parties for
                unrelated commercial or advertising purposes.
              </p>
            </PolicySection>

            <PolicySection icon={<LockIcon />} title="Data Security">
              <p>
                TechVanta Labs implements commercially reasonable and industry-standard security
                measures to protect personal information from unauthorized access, disclosure,
                alteration, misuse, or destruction. Security practices may include:
              </p>
              <BulletList
                items={[
                  "Encryption of sensitive information during transmission",
                  "Secure server infrastructure and network protections",
                  "Role-based access controls and authentication mechanisms",
                  "Continuous monitoring, vulnerability assessments, and system audits",
                  "Internal confidentiality obligations and employee data protection policies",
                ]}
              />
              <p>
                While we strive to maintain a high level of security, no electronic transmission or
                storage system can be guaranteed to be completely secure. Users acknowledge that
                they share information at their own discretion and risk.
              </p>
            </PolicySection>

            <PolicySection icon={<ClockIcon />} title="Data Retention">
              <p>We retain personal information only for as long as reasonably necessary to:</p>
              <BulletList
                items={[
                  "Fulfill the purposes outlined in this Privacy Policy",
                  "Comply with legal, contractual, tax, or regulatory obligations",
                  "Resolve disputes and enforce agreements",
                  "Maintain security, audit, and operational records",
                ]}
              />
              <p className="font-semibold text-slate-950">
                Upon completion of the applicable retention period, information may be securely
                deleted, anonymized, or archived in accordance with applicable laws and internal
                policies.
              </p>
            </PolicySection>

            <PolicySection icon={<LinkIcon />} title="Third-Party Websites and External Links">
              <p>
                Our Services may contain links to external websites, applications, or third-party
                platforms for user convenience.
              </p>
              <p>
                TechVanta Labs does not own, control, endorse, or assume responsibility for the
                content, security, or privacy practices of third-party services. Users are
                encouraged to review the privacy policies and terms of such external platforms
                before providing any personal information.
              </p>
            </PolicySection>

            <PolicySection icon={<UserRightsIcon />} title="User Rights and Choices">
              <p>
                Subject to applicable laws and regulations, users may have certain rights regarding
                their personal information, including the right to:
              </p>
              <BulletList
                items={[
                  "Request access to personal information held by us",
                  "Request correction, modification, or update of inaccurate information",
                  "Request deletion of personal information, where legally permissible",
                  "Withdraw previously provided consent for specific processing activities",
                  "Object to or restrict certain forms of data processing",
                  "Request clarification regarding data usage practices",
                ]}
              />
              <p>
                Requests related to privacy rights may be submitted using the contact details
                provided below.
              </p>
            </PolicySection>

            <PolicySection icon={<ShieldIcon />} title="Children’s Privacy">
              <p>
                Our Services are not intentionally directed toward individuals below the age
                required under applicable law without appropriate parental or guardian consent. We
                do not knowingly collect personal information from minors in violation of
                applicable regulations.
              </p>
              <p className="font-semibold text-slate-950">
                If we become aware that information has been collected inappropriately, we may take
                reasonable steps to delete such information.
              </p>
            </PolicySection>

            <PolicySection icon={<UpdateIcon />} title="Changes to This Privacy Policy">
              <p>
                TechVanta Labs reserves the right to modify, update, or revise this Privacy Policy
                at any time to reflect operational, legal, technological, or regulatory changes.
              </p>
              <p>
                Updated versions of the Privacy Policy will be published on this page along with
                the revised “Last Updated” date. Continued use of the Services after such changes
                constitutes acceptance of the updated policy.
              </p>
            </PolicySection>

            <PolicySection icon={<UserRightsIcon />} title="Grievance Officer">
              <p>
                In line with the Information Technology (Intermediary Guidelines and Digital Media Ethics Code) Rules, 2021, you can
                send any complaint about your personal data or this Privacy Policy to our Grievance Officer:
              </p>
              <GrievanceOfficerBlock />
            </PolicySection>

            <PolicySection icon={<ContactIcon />} title="Contact Information">
              <p>
                For any questions, concerns, requests, or complaints related to this Privacy Policy
                or data protection practices, please contact:
              </p>
              <div className="rounded-[1.5rem] border border-slate-200 bg-slate-50 p-5 text-sm leading-7 text-slate-600">
                <p className="font-semibold text-slate-950">TechVanta Labs Pvt. Ltd.</p>
                <p>
                  Email:{" "}
	                  <a
	                    className="font-medium text-blue-600 no-underline transition-colors hover:text-blue-700"
	                    href="mailto:info@techvantalabs.com"
	                  >
	                    info@techvantalabs.com
	                  </a>
                </p>
                <p>
                  Address: 118, Sunder Nagar, Ashoka Garden, Bhopal – 462023, Madhya Pradesh, India.
                </p>
              </div>
            </PolicySection>
          </div>
        </Container>
      </section>
    </div>
  );
}
