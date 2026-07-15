import type {
  AboutContent,
  ContactInfo,
  FooterContent,
  HomePageContent,
  NavItem,
  Service,
  Testimonial,
} from "@/types/cms";

export const fallbackNavigation: NavItem[] = [
  { label: "Home", href: "/" },
  { label: "About", href: "/about" },
  { label: "Services", href: "/services" },
  { label: "Contact", href: "/contact" },
];

export const fallbackHomePage: HomePageContent = {
  hero: {
    eyebrow: "SGO Solutions",
    headline: "Secure Technology.\nGrounded Partnerships.",
    subheadline:
      "We help organizations build resilient IT foundations with clarity, trust, and long-term thinking.",
    primaryCtaLabel: "Our Services",
    primaryCtaHref: "/services",
    secondaryCtaLabel: "Contact Us",
    secondaryCtaHref: "/contact",
    backgroundImageUrl:
      "https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?auto=format&fit=crop&w=1800&q=80",
  },
  whySgoHeading: "Why SGO",
  whySgoItems: [
    {
      title: "Reliable",
      description:
        "Predictable support, transparent communication, and stable systems your team can count on.",
    },
    {
      title: "Secure",
      description:
        "Security-first architecture and practical controls designed for real business operations.",
    },
    {
      title: "Strategic",
      description:
        "Technology planning aligned to your long-term goals, not short-term vendor hype.",
    },
  ],
  servicesPreviewHeading: "Services",
  servicesPreviewIntro:
    "Practical solutions for security, infrastructure, and long-term digital resilience.",
  industriesHeading: "Industries We Support",
  industries: [
    "Healthcare",
    "Government",
    "Education",
    "Small Business",
    "Enterprise",
  ],
  testimonialsHeading: "Client Voices",
  ctaHeading: "Let's build technology you can depend on.",
  ctaBody:
    "Partner with a team focused on trust, clear outcomes, and infrastructure that lasts.",
  ctaButtonLabel: "Start a Conversation",
  ctaButtonHref: "/contact",
};

export const fallbackAbout: AboutContent = {
  mission:
    "Deliver secure, reliable technology services that help organizations operate confidently every day.",
  vision:
    "To be the most trusted long-term technology partner for organizations that value stability and growth.",
  values: ["Trust", "Relationships", "Integrity", "Long-term partnerships"],
};

export const fallbackServices: Service[] = [
  {
    title: "Cybersecurity",
    slug: "cybersecurity",
    description:
      "Risk-based security programs, threat mitigation, and practical controls tailored to your business.",
    benefits: [
      "Security assessments and roadmap",
      "Endpoint and identity hardening",
      "Incident response readiness",
    ],
    ctaLabel: "Discuss Security",
    ctaHref: "/contact",
  },
  {
    title: "Managed IT Services",
    slug: "managed-it-services",
    description:
      "Day-to-day IT operations, proactive monitoring, and responsive support to keep teams productive.",
    benefits: [
      "24/7 monitoring and alerting",
      "Help desk and device management",
      "Patch and lifecycle planning",
    ],
    ctaLabel: "Explore Managed IT",
    ctaHref: "/contact",
  },
  {
    title: "Cloud Infrastructure",
    slug: "cloud-infrastructure",
    description:
      "Design and optimization of cloud environments with reliability, cost visibility, and governance.",
    benefits: [
      "Architecture and migration planning",
      "Cost and performance optimization",
      "Backup and disaster recovery",
    ],
    ctaLabel: "Plan Cloud Infrastructure",
    ctaHref: "/contact",
  },
  {
    title: "Network Engineering",
    slug: "network-engineering",
    description:
      "Secure, scalable networks that support modern applications, hybrid work, and growth.",
    benefits: [
      "Network design and segmentation",
      "Wireless and branch connectivity",
      "Performance and resilience tuning",
    ],
    ctaLabel: "Improve Your Network",
    ctaHref: "/contact",
  },
  {
    title: "Compliance Consulting",
    slug: "compliance-consulting",
    description:
      "Operational guidance for meeting regulatory obligations without sacrificing efficiency.",
    benefits: [
      "Control mapping and gap analysis",
      "Policy and documentation support",
      "Audit preparation assistance",
    ],
    ctaLabel: "Get Compliance Support",
    ctaHref: "/contact",
  },
  {
    title: "Technology Strategy",
    slug: "technology-strategy",
    description:
      "Roadmaps and advisory that align technology investments to measurable business outcomes.",
    benefits: [
      "Executive-level technology planning",
      "Vendor and platform selection",
      "Modernization and transformation guidance",
    ],
    ctaLabel: "Build a Strategy",
    ctaHref: "/contact",
  },
];

export const fallbackTestimonials: Testimonial[] = [
  {
    quote:
      "SGO gave us confidence in our systems and a clear path for future growth.",
    name: "A. Reynolds",
    role: "COO",
    company: "Regional Healthcare Group",
  },
  {
    quote:
      "Their team combines technical depth with practical communication at every step.",
    name: "M. Patel",
    role: "Director of Operations",
    company: "Public Education Network",
  },
];

export const fallbackContactInfo: ContactInfo = {
  heading: "Get in touch",
  email: "hello@sgosolutions.com",
  phone: "(000) 000-0000",
  officeName: "SGO Solutions Headquarters",
  officeAddress: "123 Evergreen Way, Suite 200, Your City, ST 00000",
  mapEmbedUrl: "",
};

export const fallbackFooter: FooterContent = {
  tagline: "Technology that feels grounded.",
  copyrightText: `© ${new Date().getFullYear()} SGO Solutions. All rights reserved.`,
};
