"use client";

import { FormEvent, useEffect, useState } from "react";
import Image from "next/image";
import {
  ArrowDown,
  ArrowUpRight,
  Check,
  Copy,
  FileText,
  Github,
  Linkedin,
  Mail,
  Menu,
  Send,
  Sparkles,
  X,
} from "lucide-react";
import {
  motion,
  useScroll,
  useSpring,
  useTransform,
} from "motion/react";
import { Button } from "@/components/ui/button";
import { GithubActivity } from "@/components/github-activity";
import { capabilities, experience, profile, projects } from "@/lib/content";

const navLinks = [
  { href: "#work", label: "Work" },
  { href: "#experience", label: "Experience" },
  { href: "#about", label: "About" },
  { href: "#contact", label: "Contact" },
  { href: profile.resume, label: "Resume", external: true },
];

function SectionLabel({
  number,
  children,
}: {
  number: string;
  children: React.ReactNode;
}) {
  return (
    <div className="section-label">
      <span>{number}</span>
      <p>{children}</p>
      <div />
    </div>
  );
}

function Reveal({
  children,
  className = "",
  delay = 0,
}: {
  children: React.ReactNode;
  className?: string;
  delay?: number;
}) {
  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y: 28 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-80px" }}
      transition={{ duration: 0.75, delay, ease: [0.22, 1, 0.36, 1] }}
    >
      {children}
    </motion.div>
  );
}

function Navigation() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    onScroll();
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header className={`nav-shell ${scrolled ? "is-scrolled" : ""}`}>
      <a className="monogram" href="#top" aria-label="Back to top">
        {profile.initials}
      </a>

      <nav className="desktop-nav" aria-label="Primary navigation">
        {navLinks.map((link) => (
          <a
            key={link.href}
            href={link.href}
            target={link.external ? "_blank" : undefined}
            rel={link.external ? "noreferrer" : undefined}
          >
            {link.label}
          </a>
        ))}
      </nav>

      <div className="nav-actions">
        <a
          className="nav-status"
          href={`mailto:${profile.email}`}
          aria-label={profile.availability}
        >
          <span />
          Available
        </a>
        <button
          className="menu-button"
          onClick={() => setOpen(!open)}
          aria-label="Toggle menu"
          aria-expanded={open}
        >
          {open ? <X size={18} /> : <Menu size={18} />}
        </button>
      </div>

      {open && (
        <motion.nav
          className="mobile-nav"
          initial={{ opacity: 0, y: -12 }}
          animate={{ opacity: 1, y: 0 }}
          aria-label="Mobile navigation"
        >
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              target={link.external ? "_blank" : undefined}
              rel={link.external ? "noreferrer" : undefined}
              onClick={() => setOpen(false)}
            >
              {link.label}
              <ArrowUpRight size={16} />
            </a>
          ))}
        </motion.nav>
      )}
    </header>
  );
}

function Hero() {
  const { scrollY } = useScroll();
  const y = useTransform(scrollY, [0, 700], [0, 150]);
  const opacity = useTransform(scrollY, [0, 600], [1, 0.15]);

  return (
    <section className="hero" id="top">
      <motion.div className="hero-orb orb-one" style={{ y }} />
      <motion.div className="hero-orb orb-two" style={{ y }} />

      <motion.div
        className="hero-kicker"
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.15, duration: 0.7 }}
      >
        <span className="status-dot" />
        {profile.availability}
      </motion.div>

      <motion.div className="hero-copy" style={{ opacity }}>
        <motion.p
          className="hero-eyebrow"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.3, duration: 0.8 }}
        >
          {profile.name} <span>·</span> {profile.location}
        </motion.p>
        <h1>
          <motion.span
            initial={{ y: "110%" }}
            animate={{ y: 0 }}
            transition={{ duration: 1, ease: [0.22, 1, 0.36, 1] }}
          >
            Full stack
          </motion.span>
          <motion.span
            className="hero-serif"
            initial={{ y: "110%" }}
            animate={{ y: 0 }}
            transition={{
              duration: 1,
              delay: 0.08,
              ease: [0.22, 1, 0.36, 1],
            }}
          >
            engineer<span className="lime-dot">.</span>
          </motion.span>
        </h1>
      </motion.div>

      <motion.div
        className="hero-footer"
        initial={{ opacity: 0, y: 18 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.7, duration: 0.8 }}
      >
        <div className="hero-intro">
          <strong>{profile.tagline}</strong>
          <p>{profile.intro}</p>
        </div>
        <div className="hero-ctas">
          <Button asChild>
            <a href="#work">
              Explore my work <ArrowDown size={15} />
            </a>
          </Button>
          <Button asChild variant="outline">
            <a href={profile.resume} target="_blank" rel="noreferrer">
              View resume <FileText size={15} />
            </a>
          </Button>
        </div>
      </motion.div>

      <div className="hero-index">
        <span>PORTFOLIO / 2026</span>
        <span>SCROLL TO EXPLORE</span>
      </div>
    </section>
  );
}

function Work() {
  return (
    <section className="section work-section" id="work">
      <SectionLabel number="01">Selected proof of work</SectionLabel>
      <Reveal className="section-heading-grid">
        <h2>
          Built with intent,
          <br />
          <em>not just code.</em>
        </h2>
        <p>
          A selection of projects where engineering depth, product thinking,
          and careful execution come together.
        </p>
      </Reveal>

      <div className="project-grid">
        {projects.map((project, index) => (
          <Reveal key={project.number} delay={index * 0.08}>
            <motion.a
              className={`project-card accent-${project.accent}`}
              href={project.href}
              target={project.href.startsWith("http") ? "_blank" : undefined}
              rel={project.href.startsWith("http") ? "noreferrer" : undefined}
              whileHover={{ y: -8 }}
              transition={{ duration: 0.3 }}
            >
              <div className="project-top">
                <span>{project.number}</span>
                <ArrowUpRight size={21} />
              </div>
              <div className="project-visual" aria-hidden="true">
                <div className="visual-window">
                  <span />
                  <span />
                  <span />
                  <strong>{project.number}</strong>
                </div>
                <div className="visual-glow" />
              </div>
              <div className="project-content">
                <p className="project-impact">{project.impact}</p>
                <h3>{project.title}</h3>
                <p>{project.description}</p>
                <div className="tag-list">
                  {project.stack.map((technology) => (
                    <span key={technology}>{technology}</span>
                  ))}
                </div>
              </div>
            </motion.a>
          </Reveal>
        ))}
      </div>

      <Reveal className="work-note">
        <Sparkles size={18} />
        <p>
          Project case studies are being polished. The final version will
          explain the problem, decisions, and measurable impact behind each
          build.
        </p>
      </Reveal>
    </section>
  );
}

function Experience() {
  return (
    <section className="section experience-section" id="experience">
      <SectionLabel number="02">Experience</SectionLabel>
      <div className="experience-layout">
        <Reveal>
          <p className="aside-copy">
            Internships and collaborations that shaped how I build, think, and
            work with people.
          </p>
          <Button asChild variant="outline">
            <a href={profile.resume} target="_blank" rel="noreferrer">
              <FileText size={15} /> View full resume
            </a>
          </Button>
        </Reveal>

        <div className="timeline">
          {experience.map((item, index) => (
            <Reveal key={`${item.role}-${index}`} delay={index * 0.1}>
              <article className="timeline-item">
                <div className="timeline-marker">
                  <span />
                </div>
                <p className="timeline-period">{item.period}</p>
                <div>
                  <h3>{item.role}</h3>
                  <p className="timeline-company">
                    {item.company} <span>{item.mode}</span>
                  </p>
                  <p className="timeline-detail">{item.detail}</p>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

function About() {
  return (
    <section className="section about-section" id="about">
      <SectionLabel number="03">Capabilities & approach</SectionLabel>
      <Reveal className="about-statement">
        <p>{profile.tagline}</p>
        <h2>
          Engineering modern products,
          <em> from interface to intelligence.</em>
        </h2>
      </Reveal>

      <Reveal className="identity-panel">
        <div className="identity-portrait">
          <Image
            src={profile.photo}
            alt={`${profile.name} at a waterfall`}
            fill
            sizes="(max-width: 700px) 100vw, 42vw"
          />
          <div className="portrait-caption">
            <span>Based in</span>
            <strong>{profile.location}</strong>
          </div>
        </div>
        <div className="identity-copy">
          <p className="identity-overline">Profile / 2026</p>
          <h3>{profile.name}</h3>
          <p className="identity-role">{profile.role}</p>
          <p className="identity-intro">{profile.intro}</p>
          <div className="identity-education">
            <span>Education</span>
            <strong>{profile.education}</strong>
            <p>{profile.university}</p>
          </div>
          <div className="identity-actions">
            <Button asChild>
              <a href={profile.resume} target="_blank" rel="noreferrer">
                View resume <FileText size={15} />
              </a>
            </Button>
            <Button asChild variant="outline">
              <a href={`mailto:${profile.email}`}>Email me</a>
            </Button>
          </div>
        </div>
      </Reveal>

      <div className="capability-grid">
        {capabilities.map((group, index) => (
          <Reveal key={group.label} delay={index * 0.06}>
            <div className="capability-card">
              <span>0{index + 1}</span>
              <h3>{group.label}</h3>
              <ul>
                {group.skills.map((skill) => (
                  <li key={skill}>{skill}</li>
                ))}
              </ul>
            </div>
          </Reveal>
        ))}
      </div>

      <Reveal>
        <GithubActivity />
      </Reveal>
    </section>
  );
}

function ContactForm() {
  const [status, setStatus] = useState<"idle" | "sending" | "sent" | "error">(
    "idle",
  );
  const [feedback, setFeedback] = useState("");

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setStatus("sending");
    setFeedback("");
    const form = event.currentTarget;
    const data = Object.fromEntries(new FormData(form));

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });
      const result = await response.json();
      if (!response.ok) throw new Error(result.error);
      setStatus("sent");
      form.reset();
    } catch (error) {
      setStatus("error");
      setFeedback(
        error instanceof Error ? error.message : "Please email me directly.",
      );
    }
  }

  return (
    <form className="contact-form" onSubmit={submit}>
      <label>
        <span>Your name</span>
        <input name="name" required placeholder="Jane Smith" />
      </label>
      <label>
        <span>Email address</span>
        <input name="email" required type="email" placeholder="jane@company.com" />
      </label>
      <label>
        <span>What would you like to discuss?</span>
        <textarea
          name="message"
          required
          minLength={10}
          rows={4}
          placeholder="Tell me a little about the role, product, or opportunity..."
        />
      </label>
      <Button type="submit" disabled={status === "sending"}>
        {status === "sending" ? "Sending..." : "Send message"}
        {status === "sent" ? <Check size={15} /> : <Send size={15} />}
      </Button>
      {status === "sent" && (
        <p className="form-feedback success">Message sent. I’ll be in touch.</p>
      )}
      {status === "error" && <p className="form-feedback">{feedback}</p>}
    </form>
  );
}

function Contact() {
  const [copied, setCopied] = useState(false);

  async function copyEmail() {
    await navigator.clipboard.writeText(profile.email);
    setCopied(true);
    window.setTimeout(() => setCopied(false), 1800);
  }

  return (
    <section className="contact-section" id="contact">
      <div className="contact-grid section">
        <Reveal className="contact-copy">
          <p className="contact-kicker">
            <span />
            Open to meaningful opportunities
          </p>
          <h2>
            Let&apos;s make
            <br />
            something <em>matter.</em>
          </h2>
          <p>
            Have a role, an ambitious product, or an interesting problem? My
            inbox is open.
          </p>
          <button className="email-copy" onClick={copyEmail}>
            {profile.email}
            {copied ? <Check size={16} /> : <Copy size={16} />}
          </button>
        </Reveal>
        <Reveal delay={0.12}>
          <ContactForm />
        </Reveal>
      </div>

      <footer>
        <a className="monogram" href="#top" aria-label="Back to top">
          {profile.initials}
        </a>
        <p>Designed and engineered with care.</p>
        <div className="social-links">
          <a href={profile.github} target="_blank" rel="noreferrer" aria-label="GitHub">
            <Github size={17} />
          </a>
          <a
            href={profile.linkedin}
            target="_blank"
            rel="noreferrer"
            aria-label="LinkedIn"
          >
            <Linkedin size={17} />
          </a>
          <a
            href={profile.twitter}
            target="_blank"
            rel="noreferrer"
            aria-label="X"
          >
            <span className="x-icon">X</span>
          </a>
          <a href={`mailto:${profile.email}`} aria-label="Email">
            <Mail size={17} />
          </a>
        </div>
      </footer>
    </section>
  );
}

export function Portfolio() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 160,
    damping: 30,
    restDelta: 0.001,
  });

  return (
    <>
      <motion.div className="scroll-progress" style={{ scaleX }} />
      <Navigation />
      <main>
        <Hero />
        <Work />
        <Experience />
        <About />
        <Contact />
      </main>
    </>
  );
}
