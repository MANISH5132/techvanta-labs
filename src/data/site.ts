// Policy wording shared by the Terms page, the refund page, the product page and the user guide (owner decisions, 23 Nov 2026).
export const grievanceOfficer = {
  name: "Manish Vishwakarma",
  role: "Grievance Officer",
  company: "TechVanta Labs Pvt Ltd",
  address: "118, Sunder Nagar, Ashoka Garden, Bhopal – 462023, Madhya Pradesh, India.",
  email: "info@techvantalabs.com",
  phone: "+91-8109697020",
  acknowledge: "We acknowledge a complaint within 48 hours and resolve it within one month of receiving it.",
} as const;

export const licencePolicy = {
  updates:
    "All updates and upgrades of the software are free for as long as your licence is valid, that is, until the licence's expiry date. A lifetime licence keeps getting free updates.",
  support:
    "Priority support (Pro plan): a first response within 30 minutes during support hours (Monday to Saturday, 10:00–18:00 IST, except public holidays). Other plans: response within 1 working day.",
  hardware:
    "A licence belongs to the PC's hardware. A Windows reinstall on the same PC keeps the same key. A new PC or a replaced motherboard needs a new licence.",
  tax: "Prices are plus 18% GST. SAC 997331 for licences and screens.",
} as const;

export const site = {
  companyInfo: {
    name: "TechVanta Labs",
    tagline: "Premium Digital Solutions",
    description:
      "A technology partner building secure, scalable digital products for growing businesses.",
    location: "Bhopal, India",
  },
  navLinks: [
    { label: "Home", href: "/" },
    { label: "About", href: "/about" },
    { label: "Services", href: "/services" },
    { label: "Products", href: "/products" },
    { label: "Expertise", href: "/expertise" },
    { label: "Why Choose Us", href: "/why-choose-us" },
    { label: "Contact", href: "/contact" },
  ],
  home: {
    hero: {
      eyebrow: "Technology You Can Trust",
      title: "Technology You Can Control",
      description:
        "Intelligent software, websites, mobile apps, ERP, CRM, LMS, and digital marketing designed around business goals.",
      primaryCta: "Explore Services",
      secondaryCta: "Contact Us",
    },
    heroSlider: {
      brand: "TechVanta Labs",
      slides: [
        {
          label: "Strategy",
          heading: "Intelligent Digital Solutions",
          centerTitle: "Purpose-Built Technology",
          rightTitle: "Technology You Can Trust",
          description:
            "We build scalable digital systems that help businesses operate smarter, faster, and more efficiently.",
          image:
            "https://images.unsplash.com/photo-1498050108023-c5249f4df085?auto=format&fit=crop&w=1200&q=80",
          imageAlt: "Developer working on a clean software dashboard on a laptop",
        },
        {
          label: "Engineering",
          heading: "Custom Software & Platforms",
          centerTitle: "Scalable Systems",
          rightTitle: "Built Around Your Business",
          description:
            "From ERP and CRM to LMS and custom platforms, our solutions are designed around real operational needs.",
          image:
            "https://images.unsplash.com/photo-1520607162513-77705c0f0d4a?auto=format&fit=crop&w=1200&q=80",
          imageAlt: "Professional team collaborating in a modern office workspace",
        },
        {
          label: "Innovation",
          heading: "Web, Mobile & Cloud",
          centerTitle: "Future-Ready Experiences",
          rightTitle: "Digital Products That Grow",
          description:
            "We create responsive websites, mobile apps, and cloud-ready platforms with performance and usability at the core.",
          image:
            "https://images.unsplash.com/photo-1516321318423-f06f85e504b3?auto=format&fit=crop&w=1200&q=80",
          imageAlt: "Modern workspace with a large screen showing technical content",
        },
        {
          label: "Intelligence",
          heading: "Analytics & Security",
          centerTitle: "Data-Driven Decisions",
          rightTitle: "Secure, Insightful, Reliable",
          description:
            "Our expertise in business intelligence, analytics, and cybersecurity helps organizations make confident decisions.",
          image:
            "https://images.unsplash.com/photo-1550751827-4bd374c3f58b?auto=format&fit=crop&w=1200&q=80",
          imageAlt: "Analyst reviewing data on a screen in a secure technology environment",
        },
      ],
    },
    aboutPreview: {
      eyebrow: "About Us",
      title: "Innovative technology solutions tailored for modern business success",
      description:
        "Empowering businesses with innovative, scalable, and future-ready digital solutions that drive efficiency, growth, and operational excellence.",
      points: [
        "Custom Software",
        "Web & Mobile Apps",
        "Enterprise Platforms",
        "Digital Transformation",
      ],
    },
    servicesPreview: {
      eyebrow: "Our Services & Approach",
      title: "Focused services that support growth.",
      description:
        "We design and deliver software, websites, apps, branding, and digital marketing around real business needs.",
      items: [
        "Custom software development",
        "Website and mobile app development",
        "Branding and digital marketing support",
      ],
    },
    productsPreview: {
      eyebrow: "Product Spotlight",
      title: "Selected product concepts built for specific needs.",
      description:
        "Our product work focuses on operational clarity, adoption, and measurable business value.",
      items: [
        { title: "VoiceCraft AI", description: "AI voice agents that handle business calls in 12 Indian languages." },
        { title: "MyMeet", description: "Video meetings with smart attendance tracking." },
        { title: "TicketDesk24", description: "AI-powered helpdesk and ticket management for modern teams." },
        { title: "Lekha ERP", description: "Pharmacy ERP for medical stores — billing, batch and expiry tracking, and accounting." },
        { title: "Personal Desktop Screen", description: "Your Space. Your Files. Your Control. A separate Screen for every client or project on one Windows PC." },
      ],
    },
    whyChooseUsPreview: {
      eyebrow: "Why Choose Us",
      title: "Future-ready solutions designed for real business impact",
      description:
        "We deliver scalable, secure, and customized digital solutions that help businesses streamline operations, improve efficiency, and achieve sustainable growth through technology innovation.",
      items: [
        "Experienced team",
        "Tailored solutions",
        "Scalable delivery",
        "Client-centric support",
      ],
    },
    cta: {
      eyebrow: "Closing CTA",
      title: "Forging The Future of Intelligent Technology",
      description:
        "Let’s discuss a solution that fits your business, your users, and your next stage of growth.",
      button: "Get in Touch",
    },
  },
  aboutPage: {
    eyebrow: "About Us (Inner Page)",
    title: "About TechVanta Labs",
    description:
      "TechVanta Labs is a Bhopal-based technology partner serving clients across India.",
    paragraphs: [
      "TechVanta Labs is a technology solutions company delivering innovative and scalable digital products for businesses across India. We specialize in custom software development, mobile applications, modern websites, and enterprise-grade platforms tailored to specific business needs.",
      "With a strong focus on innovation, quality, and client-centric delivery, we help organizations streamline operations, improve efficiency, and accelerate digital transformation. Our expertise spans corporate enterprises, government sectors, and financial institutions, enabling us to build secure, reliable, and industry-focused solutions.",
      "From business automation and ERP systems to advanced web and mobile applications, we create technology that adapts to evolving business challenges while ensuring long-term scalability, performance, and growth.",
    ],
    mission:
      "To empower organizations with intelligent, scalable digital solutions.",
    vision:
      "To be a trusted partner for a digital-first world.",
    values: [
      {
        title: "Engineering With Purpose",
        description: "Build technology that solves real problems.",
      },
      {
        title: "Transparency That Builds Trust",
        description: "Keep communication and delivery open and accountable.",
      },
      {
        title: "Innovation That Stays Practical",
        description: "Use modern tools where they create business value.",
      },
      {
        title: "Security at the Core",
        description: "Design systems with security built in.",
      },
      {
        title: "Client-Centric Always",
        description: "Measure success by client outcomes and responsiveness.",
      },
      {
        title: "Quality Without Compromise",
        description: "Hold a high bar for reliability and performance.",
      },
      {
        title: "Growth Through Collaboration",
        description: "Create better outcomes through open collaboration.",
      },
    ],
  },
  servicesPage: {
    eyebrow: "What We Provide - Services",
    title: "Our Services",
    description:
      "We provide end-to-end digital solutions including custom software development, modern websites, mobile applications, branding, and digital marketing services tailored to diverse business needs.",
    intro:
      "Our solutions are designed to streamline operations, strengthen brand presence, improve customer engagement, and support long-term business growth through scalable and future-ready technology.\nBeyond development, we focus on delivering business-oriented strategies that help organizations generate leads, increase visibility, and achieve measurable results through integrated digital experiences.",
    items: [
      {
        icon: "Globe",
        title: "Digital Solutions",
        description:
          "Comprehensive technology services designed to improve efficiency, visibility, and long-term business growth.",
        details: [
          "End-to-end digital services",
          "Business-oriented technology solutions",
          "Scalable and future-ready approach",
          "Cost-effective service delivery",
        ],
      },
      {
        icon: "Code",
        title: "Custom Software",
        description:
          "Tailored web and desktop applications built around your operational and business requirements.",
        details: [
          "Custom ERP and CRM systems",
          "Workflow automation solutions",
          "Scalable business applications",
          "Secure and reliable architecture",
        ],
      },
      {
        icon: "Globe",
        title: "Website Development",
        description:
          "Modern and responsive websites focused on usability, branding, and online business presence.",
        details: [
          "Responsive UI/UX design",
          "SEO-friendly website structure",
          "Fast and optimized performance",
          "Brand-focused web experiences",
        ],
      },
      {
        icon: "Mobile",
        title: "Mobile Applications",
        description:
          "User-friendly mobile applications designed for accessibility, engagement, and business productivity.",
        details: [
          "Android and iOS applications",
          "Business and utility apps",
          "Seamless user experience",
          "Long-term scalability and support",
        ],
      },
      {
        icon: "Design",
        title: "Creative Branding",
        description:
          "Professional branding solutions that strengthen visual identity across digital and offline platforms.",
        details: [
          "Graphic and promotional design",
          "Outdoor and print branding",
          "Consistent brand identity",
          "Creative marketing materials",
        ],
      },
      {
        icon: "Growth",
        title: "Digital Marketing",
        description:
          "Strategic marketing services focused on lead generation, visibility, and customer engagement.",
        details: [
          "Social media marketing",
          "E-commerce integrations",
          "Performance-driven campaigns",
          "Lead generation strategies",
        ],
      },
    ],
  },
  productsPage: {
    eyebrow: "Product Spotlight",
    title: "Our Products",
    description:
      "Explore our range of intelligent, scalable, and business-focused digital products designed to simplify operations, improve efficiency, and support organizational growth. From enterprise management platforms and workflow automation tools to communication systems and industry-specific solutions, our products are built with modern technology, secure architecture, and user-centric experiences to meet evolving business needs across diverse industries.",
    intro:
      "",
    items: [
      {
        icon: "Voice",
        title: "VoiceCraft AI",
        description:
          "AI voice agent platform that answers and places business calls in 12 Indian languages besides English.",
        href: "https://voicecraftai.techvantalabs.com",
        summary:
          "Automate inbound and outbound calling — qualify leads, book appointments, answer from your own documents, and hand the call to your team when it matters.",
        spotlight: "",
        features: [
          "AI voice agents in 12 Indian languages",
          "TRAI and DND compliant outbound campaigns",
          "Call recordings, transcripts, and CRM sync",
        ],
      },
      {
        icon: "Video",
        title: "MyMeet",
        description:
          "Smart video meetings with seamless collaboration and automated attendance tracking for teams, educators, and organizations.",
        href: "https://mymeet.techvantalabs.com",
        summary:
          "Reliable HD meetings, live streaming, and centralized attendance insights through a modern and easy-to-use platform.",
        spotlight: "",
        features: [
          "HD video meetings with LiveKit/WebRTC",
          "Automated attendance and session tracking",
          "Live streaming with in-meeting chat support",
        ],
      },
      {
        icon: "Helpdesk",
        title: "TicketDesk24",
        description:
          "AI-powered helpdesk platform for streamlined support operations and efficient ticket management.",
        href: "https://ticketdesk24.com/about",
        summary:
          "Centralize support workflows, SLAs, automation, and team collaboration in one scalable platform.",
        spotlight: "",
        features: [
          "AI-powered ticket categorization",
          "SLA tracking and escalations",
          "Kanban workflow management",
        ],
      },
      {
        icon: "Medicine",
        title: "Lekha ERP",
        description:
          "ERP built only for pharmacy and medical stores — billing, stock, expiry, and accounts in one place.",
        href: "/products/lekha-erp",
        summary:
          "Bill faster at the counter, track every batch and expiry date, and keep medicine stock, purchases, and GST accounts in order.",
        spotlight: "",
        features: [
          "Pharmacy GST billing at the counter",
          "Batch and expiry date tracking",
          "Medicine stock, purchase, and reorder management",
        ],
      },
      {
        icon: "Desktop",
        title: "Personal Desktop Screen",
        description:
          "Windows app that keeps several Screens on one PC — each with its own folder, wallpaper, and icon layout.",
        href: "/products/personal-desktop-screen",
        summary:
          "Switch between work, client, and personal Screens in a second, chat with PCs on your network, and send files securely over Wi-Fi or LAN.",
        spotlight: "",
        features: [
          "One-click Screen switching with own wallpaper",
          "IP Chat and file transfer on the local network",
          "Private Screens for every Windows user",
        ],
      },
    ],
    commitments: [
      {
        icon: "Support",
        title: "Rapid Response",
        description:
          "Fast and dependable support to ensure smooth operations and minimal business disruption when it matters most.",
      },
      {
        icon: "Briefcase",
        title: "Business Focus",
        description:
          "Technology recommendations and solutions aligned with practical business goals, operational efficiency, and measurable outcomes.",
      },
      {
        icon: "Message",
        title: "Clear Communication",
        description:
          "Clear, professional, and jargon-free communication that keeps clients informed throughout every stage of engagement.",
      },
      {
        icon: "Shield",
        title: "Trusted Service",
        description:
          "Dedicated to delivering reliable solutions, proactive support, and long-term partnerships focused on client success.",
      },
    ],
  },
  expertisePage: {
    eyebrow: "Our Experties",
    title: "Experties",
    description:
      "",
    intro:
      "We combine industry knowledge with modern technology expertise to deliver digital solutions that help businesses innovate, streamline operations, and achieve sustainable growth. Our approach focuses on building practical, scalable, and future-ready systems tailored to evolving business needs.\nFrom business intelligence and cloud computing to cybersecurity, analytics, and application development, we provide comprehensive technology capabilities designed to improve efficiency, strengthen decision-making, and enhance operational reliability across organizations of all sizes.\nOur solutions are engineered with a strong emphasis on performance, security, and scalability, enabling businesses to adapt confidently in a fast-changing digital landscape while maintaining long-term operational success and competitive advantage.",
    highlights: [],
    items: [
      {
        icon: "Digital",
        title: "Digital Expertise",
        description:
          "Modern technology solutions designed to improve efficiency, innovation, and scalable business growth.",
        details: [
          "Industry-focused technology solutions",
          "Scalable digital transformation",
          "Future-ready business systems",
        ],
      },
      {
        icon: "Chart",
        title: "Business Intelligence",
        description:
          "Transform business data into actionable insights through intuitive analytics and reporting tools.",
        details: [
          "Interactive performance dashboards",
          "Automated reporting systems",
          "Trend and growth analysis",
        ],
      },
      {
        icon: "Cloud",
        title: "Cloud Computing",
        description:
          "Secure and scalable cloud solutions optimized for flexibility, reliability, and operational efficiency.",
        details: [
          "Cloud migration services",
          "Scalable infrastructure management",
          "Optimized cloud environments",
        ],
      },
      {
        icon: "Shield",
        title: "Cyber Security",
        description:
          "Comprehensive security solutions protecting systems, applications, and critical business information.",
        details: [
          "Threat prevention strategies",
          "Risk and compliance management",
          "Continuous security monitoring",
        ],
      },
      {
        icon: "Analytics",
        title: "Business Analytics",
        description:
          "Advanced analytics solutions enabling smarter planning, forecasting, and strategic decision-making.",
        details: [
          "Predictive business analytics",
          "Customer behavior insights",
          "Operational performance analysis",
        ],
      },
      {
        icon: "App",
        title: "App Development",
        description:
          "Custom web and mobile applications delivering seamless, scalable, and user-focused digital experiences.",
        details: [
          "Mobile and web applications",
          "Scalable application architecture",
          "User-centric digital experiences",
        ],
      },
    ],
  },
  whyChooseUsPage: {
    eyebrow: "Why Choose Us",
    title: "What Makes Us Unique",
    description:
      "With extensive experience across diverse and complex projects, we understand the importance of reliable execution, strategic planning, and consistent delivery. Our approach focuses on achieving measurable results while maintaining quality and operational efficiency.\n\nWe are committed to delivering projects on time and within budget, ensuring transparency, reliability, and a seamless experience without unexpected challenges or compromises.",
    intro:
      "We develop custom software solutions tailored to the unique operational needs of small and growing businesses, helping them improve efficiency, streamline workflows, and support scalable growth.\n\nBeyond development, we provide reliable technical support and ongoing assistance to ensure smooth system performance, stability, and uninterrupted business operations.",
    items: [
      {
        title: "Strategic Expertise",
        description:
          "Experienced professionals delivering practical, scalable, and future-ready technology solutions aligned with evolving business needs.",
      },
      {
        title: "Customized Execution",
        description:
          "Solutions designed specifically around operational workflows, business objectives, and long-term organizational growth strategies.",
      },
      {
        title: "Proven Reliability",
        description:
          "Structured project execution focused on quality, timely delivery, performance optimization, and scalable digital transformation.",
      },
      {
        title: "Collaborative Support",
        description:
          "Proactive communication and dependable assistance ensuring smooth coordination, faster resolutions, and long-term client relationships.",
      },
    ],
  },
  footer: {
    tagline: "Forging The Future of Intelligent Technology",
    copyright: `© ${new Date().getFullYear()} TechVanta Labs Pvt Ltd. All Rights Reserved`,
    legalLinks: [
      { label: "Terms & Conditions", href: "/terms-and-conditions" },
      { label: "Privacy Policy", href: "/privacy-policy" },
      { label: "Cancellation & Refund Policy", href: "/cancellation-refund-policy" },
    ],
  },
  contactInfo: {
    company: "TechVanta Labs Pvt Ltd",
    website: "www.techvantalabs.com",
    email: "info@techvantalabs.com",
    phones: ["+91-8109697020"],
    address: "118, Sunder Nagar, Ashoka Garden, Bhopal – 462023, Madhya Pradesh, India.",
  },
  legal: {
    terms: {
      eyebrow: "Terms & Conditions",
      title: "Terms & Conditions",
      updated: "Last Updated: 23/11/2026",
      sections: [
        {
          title: "Agreement",
          text: [
            "These terms govern access to and use of the TechVanta Labs website and associated services.",
            "By browsing or using the service, you agree to be bound by these terms.",
          ],
        },
        {
          title: "Ownership & Use",
          bullets: [
            "All content, software, graphics, logos, and materials remain the property of TechVanta Labs or its licensors.",
            "Users may not copy, modify, distribute, or use company trademarks without permission.",
            "Unauthorized use of the service or its content is prohibited.",
          ],
        },
        {
          title: "Permitted Use",
          bullets: [
            "Use the service only for lawful and legitimate purposes.",
            "Do not attempt unauthorized access, interfere with security, or upload harmful code.",
          ],
        },
        {
          title: "No Offer or Advice",
          text: [
            "Information on the website is provided for general informational purposes only.",
            "It does not constitute a contractual offer, a solicitation, or professional advice.",
          ],
        },
        {
          title: "Privacy & Data",
          text: [
            "Your use of the service is also governed by the Privacy Policy.",
            "By using the website, you consent to the data practices described there.",
          ],
        },
        {
          title: "Purchase Terms for Software Licences",
          bullets: [
            "Seller: TechVanta Labs Pvt Ltd, GSTIN 23AAMCT5122H1ZG, 118, Sunder Nagar, Ashoka Garden, Bhopal – 462023, Madhya Pradesh.",
            "A licence is sold per PC, for a one-time price plus 18% GST (SAC 997331 for licences and screens). \"Lifetime\" means the life of that PC and that product, not the life of the buyer.",
            licencePolicy.hardware,
            licencePolicy.updates,
            licencePolicy.support,
            "Licences are non-refundable and non-transferable, as set out in the Cancellation & Refund Policy. Rights that cannot be excluded by law are not affected.",
            "The notice on this page that terms may change without prior notice does not apply to a licence you have already paid for.",
          ],
        },
        {
          title: "Disclaimers & Liability",
          bullets: [
            "The service is provided as is and as available without warranties of any kind.",
            "TechVanta Labs does not guarantee uninterrupted, secure, or error-free service.",
            "Liability is limited to the fullest extent permitted by law.",
          ],
        },
        {
          title: "Updates & Third-Party Links",
          text: [
            "We may revise content and terms at any time without prior notice.",
            "Third-party links are provided for convenience and are used at your own risk.",
          ],
        },
        {
          title: "Termination & Governing Law",
          text: [
            "Access may be suspended or terminated if the terms are violated or unlawful activity is suspected.",
            "These terms are governed by the laws of India, with disputes subject to the courts in Bhopal, Madhya Pradesh.",
          ],
        },
      ],
      contactTitle: "Contact Information",
      contact: {
        company: "TechVanta Labs Pvt Ltd",
        email: "info@techvantalabs.com",
        address: "118, Sunder Nagar, Ashoka Garden, Bhopal – 462023, Madhya Pradesh, India.",
      },
    },
    privacy: {
      eyebrow: "Privacy Policy",
      title: "Privacy Policy",
      updated: "Last Updated: 23/11/2026",
      sections: [
        {
          title: "Information We Collect",
          bullets: [
            "Details you submit directly such as name, email, phone number, organization details, and inquiries.",
            "Basic usage data such as IP address, browser type, device info, pages visited, clicks, and referring URLs.",
            "Cookies and similar technologies may be used to improve experience and personalize content.",
            "If you buy a licence on the licence portal, it stores your account, order, invoice and machine-code data, to issue the licence and to meet GST and accounting rules.",
            "From version 1.14.1, Personal Desktop Screen (formerly Multi-Desktop Manager) may contact multidesk.techvantalabs.com when the PC is online, to read the correct date and record when the free trial started. It sends only an anonymous code made from the PC's hardware ID (a one-way hash), the kind of ID and the app version. It works offline as before.",
          ],
        },
        {
          title: "How We Use Information",
          bullets: [
            "Respond to inquiries and support requests.",
            "Improve the website, system performance, and user experience.",
            "Support marketing, product updates, announcements, and business insights.",
          ],
        },
        {
          title: "Sharing & Security",
          bullets: [
            "We may share data with trusted providers for hosting, analytics, or security needs.",
            "We may disclose information when required by law or to protect rights and safety.",
            "We apply security measures, but no digital system is completely secure.",
          ],
        },
        {
          title: "Retention & User Rights",
          bullets: [
            "Data is retained only as long as needed for business, legal, or security purposes.",
            "Depending on applicable law, users may request access, correction, deletion, or restriction of processing.",
            "Contact info@techvantalabs.com to exercise rights or ask questions.",
          ],
        },
        {
          title: "Updates & Contact",
          text: [
            "We may update the Privacy Policy from time to time and post the revised version on this page.",
            "TechVanta Labs Pvt Ltd, 118, Sunder Nagar, Ashoka Garden, Bhopal – 462023, Madhya Pradesh, India.",
          ],
        },
      ],
      contactTitle: "Contact Information",
      contact: {
        company: "TechVanta Labs Pvt Ltd",
        email: "info@techvantalabs.com",
        address: "118, Sunder Nagar, Ashoka Garden, Bhopal – 462023, Madhya Pradesh, India.",
      },
    },
    cancellation: {
      eyebrow: "Cancellation & Refund Policy",
      title: "Cancellation & Refund Policy",
      updated: "Last Updated: 23/11/2026",
      sections: [
        {
          title: "General Cancellation",
          bullets: [
            "Cancellation requests must be submitted in writing and reviewed by the support team.",
            "For services, cancellations are considered only within 24 hours of purchase and before work begins.",
            "Special pricing, promotional, urgent, and same-day services are non-cancellable.",
          ],
        },
        {
          title: "Refund Policy for Services",
          bullets: [
            "For services, refunds are not offered once payment is made, except where this policy allows.",
            "If a service cancellation is approved after work starts, payments may be credited toward future services for a limited period.",
            "Web/app development, cloud work, analytics, consulting, and marketing services are non-refundable once delivered or started.",
          ],
        },
        {
          title: "Software Licences (Personal Desktop Screen)",
          bullets: [
            "Licences are non-refundable and non-transferable. The 7-day free trial lets you test before you buy.",
            licencePolicy.hardware,
            licencePolicy.updates,
            licencePolicy.support,
            licencePolicy.tax,
            "A payment taken in error (a double charge, or money taken with no order created) is returned to the original payment method.",
            "Nothing in this policy affects any right that cannot be excluded by law.",
          ],
        },
        {
          title: "Grievances",
          bullets: [
            `Grievance Officer: ${grievanceOfficer.name}, ${grievanceOfficer.company}, ${grievanceOfficer.address} E-mail ${grievanceOfficer.email}, phone ${grievanceOfficer.phone}.`,
            grievanceOfficer.acknowledge,
          ],
        },
        {
          title: "Quality Concerns",
          bullets: [
            "For services, if delivered work does not match agreed requirements, notify us within 12 hours of delivery.",
            "We may offer clarifications, revisions, or additional support where appropriate.",
            "Refunds are not granted for subjective dissatisfaction or changing expectations.",
          ],
        },
        {
          title: "Third-Party Dependencies",
          bullets: [
            "Delays or failures caused by hosting, cloud, domain, API, or other third-party vendors are outside our responsibility.",
            "Any third-party coordination requested by the client may be billed at standard support or consulting rates.",
          ],
        },
        {
          title: "Termination & Disputes",
          bullets: [
            "No refunds are issued for completed milestones or ongoing work if a client ends a project mid-way.",
            "We may suspend or terminate service for non-payment, lack of approvals, repeated delays, or misconduct.",
            "Chargebacks without discussion may result in suspension, withholding of deliverables, or legal action.",
          ],
        },
        {
          title: "Contact Information",
          text: [
            "For cancellation or refund inquiries, contact info@techvantalabs.com.",
            "TechVanta Labs Pvt Ltd, 118, Sunder Nagar, Ashoka Garden, Bhopal – 462023, Madhya Pradesh, India.",
          ],
        },
      ],
      contactTitle: "Contact Information",
      contact: {
        company: "TechVanta Labs Pvt Ltd",
        email: "info@techvantalabs.com",
        address: "118, Sunder Nagar, Ashoka Garden, Bhopal – 462023, Madhya Pradesh, India.",
      },
    },
  },
} as const;
