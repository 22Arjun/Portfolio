"use client";

import { FormEvent, useState } from "react";
import Image from "next/image";
import {
  ArrowDown,
  ArrowUpRight,
  Check,
  Copy,
  Download,
  Github,
  Linkedin,
  Mail,
  Send,
} from "lucide-react";
import { motion, useScroll, useSpring } from "motion/react";
import { GithubActivity } from "@/components/github-activity";
import {
  capabilities,
  certifications,
  education,
  experience,
  profile,
  projects,
} from "@/lib/content";

const links = [
  { label: "Work", href: "#work" },
  { label: "Experience", href: "#experience" },
  { label: "Skills", href: "#skills" },
  { label: "GitHub", href: "#github" },
];

function Reveal({
  children,
  className = "",
}: {
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y: 14 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
    >
      {children}
    </motion.div>
  );
}

function Header() {
  return (
    <header className="site-header">
      <div className="header-inner">
        <a className="site-name" href="#top">
          {profile.name}
        </a>
        <nav aria-label="Main navigation">
          {links.map((link) => (
            <a href={link.href} key={link.href}>
              {link.label}
            </a>
          ))}
          <a href={profile.resume} target="_blank" rel="noreferrer">
            Résumé
          </a>
        </nav>
      </div>
    </header>
  );
}

function Introduction() {
  return (
    <section className="introduction" id="top">
      <div className="intro-copy">
        <p className="eyebrow">
          {profile.role} · {profile.location}
        </p>
        <h1>{profile.name}</h1>
        <p className="intro-summary">{profile.intro}</p>

        <div className="primary-links">
          <a href="#work">
            Selected work <ArrowDown size={15} />
          </a>
          <a href={profile.resume} target="_blank" rel="noreferrer">
            Résumé <Download size={14} />
          </a>
          <a href={`mailto:${profile.email}`}>
            Email <Mail size={14} />
          </a>
        </div>
      </div>

      <figure className="intro-portrait">
        <Image
          src={profile.photo}
          alt={`Portrait of ${profile.name}`}
          fill
          priority
          sizes="(max-width: 720px) 150px, 220px"
        />
      </figure>

      <dl className="intro-facts">
        <div>
          <dt>Current</dt>
          <dd>Full-Stack Software Engineer at Aalekh.ai</dd>
        </div>
        <div>
          <dt>Focus</dt>
          <dd>Full-stack web systems and AI-powered features</dd>
        </div>
        <div>
          <dt>Education</dt>
          <dd>B.Tech, Artificial Intelligence & Machine Learning</dd>
        </div>
        <div>
          <dt>Availability</dt>
          <dd>Open to Full Stack Software Engineer roles</dd>
        </div>
      </dl>
    </section>
  );
}

function SectionHeading({
  number,
  title,
  note,
}: {
  number: string;
  title: string;
  note?: string;
}) {
  return (
    <div className="section-heading">
      <span>{number}</span>
      <h2>{title}</h2>
      {note && <p>{note}</p>}
    </div>
  );
}

function Work() {
  return (
    <section className="editorial-section" id="work">
      <SectionHeading
        number="01"
        title="Selected work"
        note="Projects that best demonstrate my full-stack engineering work."
      />

      <div className="project-list">
        {projects.map((project) => (
          <Reveal key={project.number}>
            <article className="project-entry">
              <div className="project-index">{project.number}</div>
              <div className="project-main">
                <p className="entry-meta">{project.impact}</p>
                <h3>{project.title}</h3>
                <p className="entry-description">{project.description}</p>
                <ul className="proof-list">
                  {project.proof.map((proof) => (
                    <li key={proof}>{proof}</li>
                  ))}
                </ul>
              </div>
              <div className="project-side">
                <ul className="technology-list">
                  {project.stack.map((technology) => (
                    <li key={technology}>{technology}</li>
                  ))}
                </ul>
                <a
                  href={project.href}
                  target={project.href.startsWith("http") ? "_blank" : undefined}
                  rel={project.href.startsWith("http") ? "noreferrer" : undefined}
                >
                  {project.action} <ArrowUpRight size={14} />
                </a>
              </div>
            </article>
          </Reveal>
        ))}
      </div>
    </section>
  );
}

function Experience() {
  return (
    <section className="editorial-section" id="experience">
      <SectionHeading
        number="02"
        title="Experience"
        note="Remote engineering roles completed alongside my undergraduate degree."
      />

      <div className="experience-list">
        {experience.map((item) => (
          <Reveal key={`${item.company}-${item.period}`}>
            <article className="experience-entry">
              <p className="experience-period">{item.period}</p>
              <div>
                <h3>{item.role}</h3>
                <p className="experience-company">
                  {item.company} · {item.mode}
                </p>
                <p className="entry-description">{item.detail}</p>
                {item.highlights.length > 0 && (
                  <ul className="inline-list">
                    {item.highlights.map((highlight) => (
                      <li key={highlight}>{highlight}</li>
                    ))}
                  </ul>
                )}
              </div>
            </article>
          </Reveal>
        ))}
      </div>
    </section>
  );
}

function Skills() {
  return (
    <section className="editorial-section" id="skills">
      <SectionHeading
        number="03"
        title="Technical skills"
        note="Technologies I have used in projects, internships, and coursework."
      />
      <div className="skills-grid">
        {capabilities.map((group) => (
          <div key={group.label}>
            <h3>{group.label}</h3>
            <p>{group.skills.join(", ")}</p>
          </div>
        ))}
      </div>
    </section>
  );
}

function Education() {
  return (
    <section className="editorial-section">
      <SectionHeading number="04" title="Education & certifications" />
      <div className="education-layout">
        <article>
          <p className="entry-meta">{education.period}</p>
          <h3>{education.degree}</h3>
          <p>{education.institution}</p>
          <span>{education.cgpa}</span>
        </article>
        <ul>
          {certifications.map((certification) => (
            <li key={certification}>{certification}</li>
          ))}
        </ul>
      </div>
    </section>
  );
}

function GitHubSection() {
  return (
    <section className="editorial-section" id="github">
      <SectionHeading
        number="05"
        title="GitHub activity"
        note="Public contribution activity from the past year. Select a day to inspect its count."
      />
      <GithubActivity />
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
      <div>
        <label htmlFor="name">Name</label>
        <input id="name" name="name" required />
      </div>
      <div>
        <label htmlFor="email">Email</label>
        <input id="email" name="email" required type="email" />
      </div>
      <div>
        <label htmlFor="message">Message</label>
        <textarea id="message" name="message" required minLength={10} rows={4} />
      </div>
      <button type="submit" disabled={status === "sending"}>
        {status === "sending" ? "Sending…" : "Send message"}
        {status === "sent" ? <Check size={14} /> : <Send size={14} />}
      </button>
      {status === "sent" && <p className="form-status">Message sent.</p>}
      {status === "error" && <p className="form-status error">{feedback}</p>}
    </form>
  );
}

function Contact() {
  const [copied, setCopied] = useState(false);

  async function copyEmail() {
    await navigator.clipboard.writeText(profile.email);
    setCopied(true);
    window.setTimeout(() => setCopied(false), 1600);
  }

  return (
    <section className="editorial-section contact-section" id="contact">
      <SectionHeading
        number="06"
        title="Contact"
        note="For full-stack engineering roles, internships, or relevant collaborations."
      />
      <div className="contact-layout">
        <div>
          <button className="copy-email" onClick={copyEmail}>
            {profile.email}
            {copied ? <Check size={14} /> : <Copy size={14} />}
          </button>
          <div className="social-links">
            <a href={profile.github} target="_blank" rel="noreferrer">
              <Github size={15} /> GitHub
            </a>
            <a href={profile.linkedin} target="_blank" rel="noreferrer">
              <Linkedin size={15} /> LinkedIn
            </a>
            <a href={profile.twitter} target="_blank" rel="noreferrer">
              X / Twitter
            </a>
          </div>
        </div>
        <ContactForm />
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer className="site-footer">
      <span>© 2026 {profile.name}</span>
      <a href="#top">Back to top ↑</a>
    </footer>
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
      <a className="skip-link" href="#work">
        Skip to selected work
      </a>
      <motion.div className="scroll-progress" style={{ scaleX }} />
      <Header />
      <main className="page-shell">
        <Introduction />
        <Work />
        <Experience />
        <Skills />
        <Education />
        <GitHubSection />
        <Contact />
        <Footer />
      </main>
    </>
  );
}
