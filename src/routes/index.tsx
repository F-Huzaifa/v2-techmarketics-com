import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useRef, useState, type ReactNode } from "react";
import {
  ArrowUpRight,
  ArrowRight,
  ArrowUp,
  Menu,
  ChartNoAxesCombined,
  Code2,
  PenTool,
  Clapperboard,
  Cpu,
  ShoppingBag,
  Factory,
  Landmark,
  Utensils,
  Plane,
  Layers3,
  Target,
  Sparkles,
  Mail,
  Phone,
  MapPin,
  MessageCircle,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  Sheet,
  SheetContent,
  SheetTitle,
  SheetDescription,
  SheetTrigger,
  SheetClose,
} from "@/components/ui/sheet";
import { ProjectPreview } from "@/components/studio/project-preview";
import { HeroMosaic } from "@/components/studio/hero-mosaic";
import { InquiryForm } from "@/components/studio/inquiry-form";
import {
  categories,
  contact,
  filterProjects,
  services,
  type Category,
  type Project,
} from "@/lib/studio-data";
import logo from "@/assets/tech-marketics-logo.png.asset.json";
import icon from "@/assets/tech-marketics-icon.png.asset.json";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Tech Marketics™ — Brands, Digital Products & Measurable Growth" },
      {
        name: "description",
        content:
          "Tech Marketics is a Bengaluru digital studio unifying performance marketing, web and app engineering, brand identity and video production. Let’s build your next chapter.",
      },
      { property: "og:title", content: "Tech Marketics™ — One Unified Growth Engine" },
      {
        property: "og:description",
        content:
          "Four disciplines. One independent Bengaluru studio. Discover our work in growth, engineering, design and media.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

const navItems = [
  { label: "Services", id: "services" },
  { label: "Work", id: "work" },
  { label: "Industries", id: "industries" },
  { label: "Process", id: "process" },
  { label: "Why Us", id: "why-us" },
  { label: "Contact", id: "contact" },
];
const serviceIcons = [ChartNoAxesCombined, Code2, PenTool, Clapperboard];
const industries = [
  {
    icon: Cpu,
    title: "Technology & SaaS",
    description:
      "Product-led websites and growth systems that turn complex technology into clear value.",
  },
  {
    icon: ShoppingBag,
    title: "Retail & D2C Brands",
    description:
      "Distinctive brands, conversion-first stores, and performance campaigns built for repeat growth.",
  },
  {
    icon: Factory,
    title: "Manufacturing & Industrial",
    description:
      "Credible digital experiences that connect technical expertise with qualified B2B demand.",
  },
  {
    icon: Landmark,
    title: "Finance & Consulting",
    description:
      "Trust-led identities and considered platforms that make expertise easy to understand.",
  },
  {
    icon: Utensils,
    title: "Food & Beverage",
    description:
      "Appetizing identities, scroll-stopping content, and campaigns that bring people to the table.",
  },
  {
    icon: Plane,
    title: "Travel & Hospitality",
    description:
      "Immersive brand experiences and booking journeys that turn inspiration into action.",
  },
];
const steps = [
  {
    title: "Discovery & Audit",
    description:
      "We get to know your brand, market, funnel gaps, and technical requirements. Clarity before creation.",
  },
  {
    title: "Strategy & Architecture",
    description:
      "One clear roadmap connecting your marketing channels, visual systems, and product architecture.",
  },
  {
    title: "Design, Build & Produce",
    description:
      "Coordinated execution across code, brand visuals, video assets, and campaigns. No disconnected handoffs.",
  },
  {
    title: "Launch, Track & Scale",
    description:
      "GA4 and GTM tracking, conversion optimization, and continuous iteration. Built to keep getting better.",
  },
];
const whyItems = [
  {
    icon: Layers3,
    title: "One Unified Team",
    description:
      "Your strategist, developer, designer, and video editor work as one. Less friction. More momentum.",
  },
  {
    icon: Target,
    title: "Engineered for ROI",
    description:
      "Every website, video, and campaign is built around real leads, pipeline, and revenue—not vanity metrics.",
  },
  {
    icon: Sparkles,
    title: "Senior-Level Craft",
    description:
      "Considered design. Clean engineering. Transparent timelines and accountable execution on every deliverable.",
  },
];

function Reveal({ children, className = "" }: { children: ReactNode; className?: string }) {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const element = ref.current;
    if (!element) return;
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          element.classList.add("is-visible");
          observer.disconnect();
        }
      },
      { threshold: 0.08 },
    );
    observer.observe(element);
    return () => observer.disconnect();
  }, []);
  return (
    <div ref={ref} className={`reveal ${className}`}>
      {children}
    </div>
  );
}
function Eyebrow({ children }: { children: ReactNode }) {
  return (
    <div className="eyebrow">
      <span className="eyebrow-dot" />
      {children}
    </div>
  );
}
function SectionHeading({
  eyebrow,
  title,
  description,
  counter,
}: {
  eyebrow: string;
  title: ReactNode;
  description?: string;
  counter?: string;
}) {
  return (
    <Reveal className="section-heading">
      <div>
        <Eyebrow>{eyebrow}</Eyebrow>
        <h2>{title}</h2>
      </div>
      {description ? (
        <p className="section-intro">{description}</p>
      ) : counter ? (
        <span className="section-counter">{counter}</span>
      ) : null}
    </Reveal>
  );
}

function Index() {
  const [category, setCategory] = useState<Category>("All");
  const [selected, setSelected] = useState<Project | null>(null);
  const shown = filterProjects(category);
  return (
    <>
      <header className="studio-nav">
        <div className="studio-container nav-inner">
          <a className="brand" href="#top" aria-label="Tech Marketics home">
            <img src={icon.url} alt="" />
            <span>
              Tech Marketics<sup>™</sup>
            </span>
          </a>
          <nav className="nav-links" aria-label="Main navigation">
            {navItems.map((item) => (
              <a key={item.id} href={`#${item.id}`}>
                {item.label}
              </a>
            ))}
          </nav>
          <Button asChild variant="studio" className="nav-cta">
            <a href="#contact">
              Start a Project <ArrowUpRight />
            </a>
          </Button>
          <Sheet>
            <SheetTrigger asChild>
              <Button
                variant="ghost"
                size="icon"
                className="mobile-nav-trigger"
                aria-label="Open navigation"
              >
                <Menu />
              </Button>
            </SheetTrigger>
            <SheetContent>
              <SheetTitle>Tech Marketics™</SheetTitle>
              <SheetDescription className="sr-only">Studio navigation</SheetDescription>
              <nav className="flex flex-col gap-6 mt-10" aria-label="Mobile navigation">
                {navItems.map((item) => (
                  <SheetClose asChild key={item.id}>
                    <a href={`#${item.id}`} className="font-display text-xl">
                      {item.label}
                    </a>
                  </SheetClose>
                ))}
                <SheetClose asChild>
                  <Button variant="studio" asChild>
                    <a href="#contact">
                      Start a Project <ArrowUpRight />
                    </a>
                  </Button>
                </SheetClose>
              </nav>
            </SheetContent>
          </Sheet>
        </div>
      </header>
      <main id="top">
        <section className="hero studio-container" aria-labelledby="hero-title">
          <div className="hero-frame hero-enter">
            <div className="hero-main">
              <div>
                <div className="eyebrow hero-badge">
                  <span className="eyebrow-dot" />
                  Tech Marketics™ · BENGALURU · GLOBAL DIGITAL STUDIO
                </div>
                <h1 id="hero-title">
                  We build brands
                  <span className="hero-glyph" aria-hidden="true">
                    <i />
                    <i />
                    <i />
                    <i />
                    <i />
                    <i />
                  </span>
                  <br />
                  <span className="hero-pill hero-pill-lime">digital products</span> &amp;
                  <br />
                  <span className="hero-pill hero-pill-violet">measurable growth.</span>
                </h1>
                <p className="hero-description">
                  Tech Marketics brings together performance marketing, web &amp; app engineering,
                  brand design, and video production under one unified studio—helping ambitious
                  businesses scale with clarity and speed.
                </p>
                <div className="hero-actions">
                  <Button variant="outline" className="work-link" asChild>
                    <a href="#work">
                      View Selected Work <ArrowRight />
                    </a>
                  </Button>
                </div>
              </div>
              <div className="hero-art">
                <HeroMosaic />
              </div>
            </div>
            <div className="hero-strip">
              <div className="hero-strip-cta">
                <Button variant="studio" asChild>
                  <a href="#contact">
                    Start a Project <ArrowUpRight />
                  </a>
                </Button>
              </div>
              {[
                {
                  icon: Layers3,
                  title: "Four disciplines",
                  text: "Growth, engineering, brand and media under one roof.",
                  href: "#services",
                },
                {
                  icon: Target,
                  title: "Built for ROI",
                  text: "Every launch tracked against real leads and revenue.",
                  href: "#why-us",
                },
                {
                  icon: Sparkles,
                  title: "See our work",
                  text: "Concept projects across six industries.",
                  href: "#work",
                },
              ].map((f) => (
                <a href={f.href} className="hero-feature" key={f.title}>
                  <span className="hero-feature-icon">
                    <f.icon />
                  </span>
                  <span>
                    <strong>
                      {f.title} <ArrowRight />
                    </strong>
                    <p>{f.text}</p>
                  </span>
                </a>
              ))}
            </div>
          </div>
          <div className="hero-below availability">
            <span className="flex items-center gap-2">
              <span className="eyebrow-dot" />
              OPEN FOR AMBITIOUS PROJECTS
            </span>
            <span>12.9716° N · 77.5946° E</span>
          </div>
        </section>
        <section id="services" className="studio-section studio-container">
          <SectionHeading
            eyebrow="WHAT WE DO"
            title={
              <>
                Four Disciplines.
                <br />
                One Unified Growth Engine.
              </>
            }
            description="Strategy, technology, and creative craft. Connected from the first idea to the next stage of growth."
          />
          <div className="service-grid">
            {services.map((service, index) => {
              const Icon = serviceIcons[index] ?? Code2;
              return (
                <Reveal key={service.number}>
                  <article className="service-card">
                    <div className="service-top">
                      <span className="service-number">{service.number} /</span>
                      <span className="service-icon">
                        <Icon />
                      </span>
                    </div>
                    <h3>{service.title}</h3>
                    <p>{service.description}</p>
                    <a
                      href="#contact"
                      className="service-arrow"
                      aria-label={`Discuss ${service.short}`}
                    >
                      <ArrowUpRight size={17} />
                    </a>
                    <div className="deliverables">
                      {service.deliverables.map((item) => (
                        <span key={item}>{item}</span>
                      ))}
                    </div>
                  </article>
                </Reveal>
              );
            })}
          </div>
        </section>
        <section id="work" className="studio-section studio-container work-section">
          <SectionHeading
            eyebrow="SELECTED WORK"
            title={<>Proof Across Every Discipline.</>}
            counter="01—06 / SELECTED CONCEPTS"
          />
          <div className="work-filters" aria-label="Filter selected work">
            {categories.map((item) => (
              <Button
                variant="filter"
                key={item}
                aria-pressed={category === item}
                onClick={() => setCategory(item)}
              >
                {category === item && <span className="filter-dot" />}
                {item}
              </Button>
            ))}
          </div>
          <div className="project-grid">
            {shown.map((project) => (
              <article key={`${category}-${project.id}`} className="project-card">
                <Button
                  variant="ghost"
                  className="project-image-button"
                  aria-label={`View ${project.title} case study`}
                  onClick={() => setSelected(project)}
                >
                  <ProjectPreview id={project.id} />
                  <span className="project-open">
                    <ArrowUpRight />
                  </span>
                </Button>
                <div className="project-tags">
                  <span>{project.categories.join(" + ").toUpperCase()}</span>
                  <span className="tag-divider">/</span>
                  <span>{project.industry.toUpperCase()}</span>
                </div>
                <div className="project-title-row">
                  <h3>{project.title}</h3>
                  <Button variant="link" className="case-link" onClick={() => setSelected(project)}>
                    View Case Study <ArrowUpRight />
                  </Button>
                </div>
                <p className="project-summary">{project.summary}</p>
              </article>
            ))}
          </div>
          <p className="work-note">
            Curated concept projects. A look at how we think, design, and build.
          </p>
        </section>
        <div
          className="marquee"
          aria-label="Digital marketing, web and app engineering, brand identity, video production, SEO and paid growth, UI/UX systems"
        >
          <div className="marquee-track" aria-hidden="true">
            {[0, 1].map((copy) => (
              <div className="marquee-set" key={copy}>
                {[
                  "DIGITAL MARKETING",
                  "WEB & APP ENGINEERING",
                  "BRAND IDENTITY",
                  "VIDEO PRODUCTION",
                  "SEO & PAID GROWTH",
                  "UI/UX SYSTEMS",
                ].map((discipline) => (
                  <span className="flex items-center gap-7" key={discipline}>
                    {discipline}
                    <i />
                  </span>
                ))}
              </div>
            ))}
          </div>
        </div>
        <section id="industries" className="studio-section studio-container">
          <SectionHeading
            eyebrow="WHO WE BUILD FOR"
            title={
              <>
                Different Industries.
                <br />
                The Same Ambition.
              </>
            }
            description="Context matters. We adapt our approach to your market, your audience, and your next big move."
          />
          <div className="industry-grid">
            {industries.map((industry) => (
              <Reveal key={industry.title}>
                <article className="industry-card">
                  <industry.icon />
                  <h3>{industry.title}</h3>
                  <p>{industry.description}</p>
                </article>
              </Reveal>
            ))}
          </div>
        </section>
        <section id="process" className="studio-section studio-container process-section">
          <SectionHeading
            eyebrow="HOW WE WORK"
            title={
              <>
                From First Conversation
                <br />
                to Lasting Momentum.
              </>
            }
            description="A clear process. A shared direction. No guesswork between where you are and where you want to go."
          />
          <div className="process-grid">
            {steps.map((step, index) => (
              <Reveal key={step.title}>
                <article className="process-card">
                  <span className="process-num">0{index + 1} /</span>
                  <h3>{step.title}</h3>
                  <p>{step.description}</p>
                </article>
              </Reveal>
            ))}
          </div>
        </section>
        <section id="why-us" className="studio-section why-section">
          <div className="studio-container">
            <SectionHeading
              eyebrow="THE TECH MARKETICS DIFFERENCE"
              title={
                <>
                  Less Fragmentation.
                  <br />
                  More Forward Motion.
                </>
              }
              description="Not four separate vendors. One studio that sees the whole picture—and takes responsibility for it."
            />
            <div className="why-grid">
              {whyItems.map((item) => (
                <Reveal key={item.title}>
                  <article className="why-item">
                    <item.icon />
                    <h3>{item.title}</h3>
                    <p>{item.description}</p>
                  </article>
                </Reveal>
              ))}
            </div>
          </div>
        </section>
        <section id="contact" className="studio-section studio-container">
          <div className="contact-grid">
            <Reveal className="contact-left">
              <Eyebrow>LET’S MAKE YOUR NEXT MOVE</Eyebrow>
              <h2>
                Ready to build
                <br />
                and scale
                <br />
                your brand?
              </h2>
              <p className="contact-lead">
                A bold idea, a new chapter, or a business ready for more. We’d love to hear what you
                have in mind.
              </p>
              <div className="contact-details">
                <div className="contact-detail">
                  <Mail />
                  <div>
                    <small>EMAIL US</small>
                    <a href={`mailto:${contact.email}`}>
                      <span>{contact.email}</span>
                    </a>
                  </div>
                  <ArrowUpRight className="ml-auto" />
                </div>
                <div className="contact-detail">
                  <Phone />
                  <div>
                    <small>CALL / WHATSAPP</small>
                    <a href="tel:+919043571021">
                      <span>{contact.phone}</span>
                    </a>
                  </div>
                  <ArrowUpRight className="ml-auto" />
                </div>
                <div className="contact-detail">
                  <MapPin />
                  <div>
                    <small>BASED IN BENGALURU</small>
                    <span>Karnataka, India · Working worldwide</span>
                  </div>
                </div>
              </div>
              <Button variant="outline" className="whatsapp-cta" asChild>
                <a href={contact.whatsapp} target="_blank" rel="noopener noreferrer">
                  <MessageCircle />
                  Chat on WhatsApp <ArrowUpRight />
                </a>
              </Button>
            </Reveal>
            <Reveal>
              <InquiryForm />
            </Reveal>
          </div>
        </section>
      </main>
      <footer className="footer">
        <div className="studio-container">
          <div className="footer-top">
            <div className="footer-brand">
              <a href="#top" aria-label="Tech Marketics home">
                <div className="footer-logo-panel">
                  <img
                    src={logo.url}
                    alt="Tech Marketics™ — Growth · Tech · Design & Media"
                    loading="lazy"
                  />
                </div>
              </a>
              <p>
                Independent minds. Unified execution.
                <br />
                Your next chapter starts here.
              </p>
            </div>
            <div className="footer-col">
              <h3>EXPLORE</h3>
              {navItems.map((item) => (
                <a href={`#${item.id}`} key={item.id}>
                  {item.label}
                </a>
              ))}
            </div>
            <div className="footer-col">
              <h3>OUR DISCIPLINES</h3>
              {services.map((service) => (
                <a href="#services" key={service.short}>
                  {service.short}
                </a>
              ))}
            </div>
            <div className="footer-col">
              <h3>LET’S CONNECT</h3>
              <a href={`mailto:${contact.email}`}>{contact.email}</a>
              <a href="tel:+919043571021">{contact.phone}</a>
              <a href={contact.whatsapp} target="_blank" rel="noopener noreferrer">
                WhatsApp <ArrowUpRight className="inline size-3" />
              </a>
              <p className="text-muted-foreground text-[10px] mt-5">
                Bengaluru, India. Working worldwide.
              </p>
            </div>
          </div>
          <div className="footer-bottom">
            <span>© 2026 Tech Marketics™. All rights reserved.</span>
            <span>BUILT WITH CLARITY. MADE FOR GROWTH.</span>
            <a href="#top" className="footer-back">
              BACK TO TOP <ArrowUp size={12} />
            </a>
          </div>
        </div>
      </footer>
      <Sheet
        open={selected !== null}
        onOpenChange={(open) => {
          if (!open) setSelected(null);
        }}
      >
        <SheetContent className="case-drawer">
          {selected ? (
            <>
              <div className="eyebrow mt-3">
                <span className="eyebrow-dot" />
                CONCEPT CASE STUDY / {selected.industry.toUpperCase()}
              </div>
              <SheetTitle>{selected.title}</SheetTitle>
              <SheetDescription>{selected.summary}</SheetDescription>
              <ProjectPreview id={selected.id} />
              <h3>Overview</h3>
              <p>{selected.overview}</p>
              <h3>Services Delivered</h3>
              <ul>
                {selected.delivered.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
              <h3>Tools Used</h3>
              <div className="deliverables">
                {selected.tools.map((tool) => (
                  <span key={tool}>{tool}</span>
                ))}
              </div>
              <div className="case-impact">
                <h3>Key Impact</h3>
                <p>{selected.impact}</p>
              </div>
              <SheetClose asChild>
                <Button variant="studio" asChild>
                  <a href="#contact">
                    Build Something Like This <ArrowUpRight />
                  </a>
                </Button>
              </SheetClose>
            </>
          ) : (
            <SheetTitle className="sr-only">Case study</SheetTitle>
          )}
        </SheetContent>
      </Sheet>
    </>
  );
}
