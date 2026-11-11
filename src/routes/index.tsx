import { createFileRoute } from "@tanstack/react-router";
import { useEffect } from "react";
import heroImg from "@/assets/hero.jpg";
import petManiaImg from "@/assets/project-petmania.jpg";
import quizImg from "@/assets/project-quiz.jpg";
import eyeCareImg from "@/assets/project-eyecare.jpg";
import {
  ArrowDown,
  ArrowUpRight,
  Atom,
  Braces,
  Bug,
  Code2,
  Github,
  Heart,
  Layers3,
  Linkedin,
  Mail,
  MapPin,
  MessageCircle,
  Phone,
  Sparkles,
  WifiOff,
} from "lucide-react";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Mubashira | Mobile Developer & App Maker" },
      {
        name: "description",
        content:
          "Meet Mubashira, a Karachi-based mobile developer building thoughtful Android and Flutter apps with Kotlin, Java, Dart, and .NET.",
      },
      { property: "og:title", content: "Mubashira | Mobile Developer & App Maker" },
      {
        property: "og:description",
        content:
          "Thoughtful mobile apps, dependable by design. Explore Mubashira's projects, skills, and story.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Portfolio,
});

const beliefs = [
  {
    icon: Bug,
    title: "Reliability is a feeling",
    text: "A crash is a broken promise. I like tracking the stubborn edge cases until an app feels dependable, even when nobody notices the fix.",
    tone: "belief-coral",
  },
  {
    icon: WifiOff,
    title: "Real life has weak signal",
    text: "People use apps on the move, on patchy connections. I think about offline-first data so a dropped network doesn't have to stop the day.",
    tone: "belief-mint",
  },
  {
    icon: Layers3,
    title: "Clarity takes craft",
    text: "The simplest screen is often the hardest one to get right. I enjoy shaping interfaces that are calm to use and clear to build on.",
    tone: "belief-yellow",
  },
];

const projects = [
  {
    image: eyeCareImg,
    alt: "Concept artwork of a phone with an eye-care reminder",
    name: "20-20-20 Eye Care",
    label: "A small pause for your eyes",
    story:
      "A native Android app built around a simple habit: every 20 minutes, look 20 feet away for 20 seconds. I made the reminder feel like a gentle nudge, not another noisy notification.",
    stack: ["Kotlin", "Android", "Native UI"],
    color: "project-mint",
  },
  {
    image: petManiaImg,
    alt: "Pet adoption and sitter booking app concept on a phone",
    name: "Pet Mania",
    label: "Made for the four-legged family",
    story:
      "A final-year Flutter project for finding pets, arranging adoptions, and booking sitters. Live chat, listings, sign-in, and pet photos all come together in one community marketplace.",
    stack: ["Flutter", "Firebase", "Realtime chat"],
    color: "project-coral",
  },
  {
    image: quizImg,
    alt: "Blue quiz question marks representing a mobile quiz app",
    name: "Quiz App",
    label: "The app that started it all",
    story:
      "My first real app turned timed rounds and scorekeeping into a weekend-long lesson in app state. Questions come from Firebase, so new content doesn't need a new app release.",
    stack: ["Java", "Firebase", "Android"],
    color: "project-yellow",
  },
];

const skills = [
  {
    title: "Languages",
    icon: Code2,
    items: ["Kotlin", "Java", "Dart"],
    tone: "skill-coral",
  },
  {
    title: "Mobile & UI",
    icon: Layers3,
    items: ["Flutter", "Jetpack Compose", "Android SDK", "Material Design 3"],
    tone: "skill-mint",
  },
  {
    title: "Architecture & data",
    icon: Braces,
    items: ["MVVM", "Coroutines", "Room", "LiveData", "ViewModel", "Retrofit"],
    tone: "skill-yellow",
  },
  {
    title: "Testing & quality",
    icon: Bug,
    items: ["Testing", "Edge-case reproduction", "Crash analysis", "Code review"],
    tone: "skill-lilac",
  },
  {
    title: "Backend & APIs",
    icon: WifiOff,
    items: ["REST APIs", ".NET Web API", "Firebase Auth", "Realtime DB", "Cloud Messaging", "Crashlytics"],
    tone: "skill-peach",
  },
  {
    title: "AI, tools & teamwork",
    icon: Sparkles,
    items: ["Prompt engineering", "AI agents", "AI-assisted development", "CI/CD", "Git & GitHub", "Android Studio", "Visual Studio", "Agile/Scrum"],
    tone: "skill-blue",
  },
];

const roles = [
  {
    role: "Android Developer",
    place: "Sybrid · A Lakson Group Company · Karachi",
    dates: "Jul 2024 – Present",
    tech: "Java · Kotlin · Flutter",
    points: [
      "Develop and maintain production mobile apps mainly in Java and Kotlin, while building features in Flutter.",
      "Reproduce edge cases and trace memory leaks and legacy bugs with Firebase Crashlytics and manual thread analysis—cutting crash reports by 95% across core user flows.",
      "Rebuilt key View-based screens in Jetpack Compose, addressing the UI lag users flagged in feedback.",
      "Built an offline-first data layer with Room and Coroutines, keeping the app usable and syncing cleanly on weak or dropped connections.",
      "Added Firebase Authentication and Cloud Messaging for sign-in and re-engagement notifications.",
      "Own features end to end: requirements, testing, code review, and production release.",
    ],
    mark: "01",
  },
  {
    role: "Freelance Mobile Developer",
    place: "Part-time",
    dates: "Feb 2026 – Sep 2026",
    tech: "Flutter · .NET Web API · CI/CD",
    points: [
      "Built a cross-platform app solo, from its Flutter interface to a .NET Web API backend and server deployment; took it through pre-launch testing ahead of Google Play submission.",
      "Set up a Git-triggered CI/CD pipeline to deploy to the production server on every push, removing manual release steps.",
    ],
    mark: "02",
  },
  {
    role: "WordPress Developer",
    place: "ICTNED · Karachi",
    dates: "Jun 2022 – Mar 2023",
    tech: "WordPress · Client collaboration",
    points: [
      "Delivered custom WordPress websites for multiple clients, handling requirements and client communication directly.",
    ],
    mark: "03",
  },
];

function Portfolio() {
  useEffect(() => {
    const root = document.documentElement;
    root.classList.add("motion-ready");
    const items = document.querySelectorAll<HTMLElement>(".reveal");
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      items.forEach((item) => item.classList.add("is-visible"));
      return () => root.classList.remove("motion-ready");
    }
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12 },
    );
    items.forEach((item) => observer.observe(item));
    return () => {
      observer.disconnect();
      root.classList.remove("motion-ready");
    };
  }, []);

  return (
    <main className="min-h-screen overflow-hidden bg-background text-foreground">
      <header className="site-header">
        <nav className="site-nav" aria-label="Main navigation">
          <a className="brand-mark" href="#home" aria-label="Mubashira home">
            m<span>.</span>
          </a>
          <div className="nav-links">
            <a href="#about">About</a>
            <a href="#work">Work</a>
            <a href="#skills">Skills</a>
            <a href="#journey">Journey</a>
          </div>
          <a className="nav-contact" href="#contact">
            Let’s talk <ArrowUpRight aria-hidden="true" />
          </a>
        </nav>
      </header>

      <section id="home" className="hero-section">
        <div className="hero-inner">
          <div className="hero-copy">
            <p className="eyebrow"><span className="availability-dot" /> Mobile developer · Karachi, Pakistan</p>
            <h1>
              I build apps that make everyday feel <span className="headline-highlight">a little easier.</span>
            </h1>
            <p className="hero-intro">
              Hey, I’m <strong>Mubashira</strong> — an Android and Flutter developer who cares about the details you feel: smooth screens, fewer surprises, and apps that keep their promises.
            </p>
            <div className="hero-actions">
              <a className="button button-primary" href="#work">
                Explore my work <ArrowDown aria-hidden="true" />
              </a>
              <a className="button button-quiet" href="mailto:mubashira.0967@gmail.com">
                <Mail aria-hidden="true" /> Say hello
              </a>
            </div>
            <div className="hero-socials" aria-label="Social links">
              <a href="https://www.linkedin.com/in/mubashira68" target="_blank" rel="noreferrer" aria-label="LinkedIn">
                <Linkedin aria-hidden="true" />
              </a>
              <a href="https://github.com/Mubashira68" target="_blank" rel="noreferrer" aria-label="GitHub">
                <Github aria-hidden="true" />
              </a>
              <span className="hero-social-note">Open to good ideas and kind people.</span>
            </div>
          </div>

          <div className="hero-visual reveal">
            <div className="hero-image-wrap">
              <img src={heroImg} alt="Glowing mobile app screens, a glimpse into Mubashira’s world of app building" fetchPriority="high" />
            </div>
            <div className="hero-sticker">
              <span className="sticker-spark"><Sparkles aria-hidden="true" /></span>
              <span>Thoughtful<br />by design</span>
            </div>
            <div className="impact-note">
              <span className="impact-number">95%</span>
              <span>fewer crash reports<br />across core app flows</span>
            </div>
            <span className="hero-caption"><span /> A little care goes a long way</span>
          </div>
        </div>
        <div className="hero-bottomline" aria-hidden="true"><span /> Built with curiosity, care & a lot of testing <span /></div>
      </section>

      <section id="about" className="about-section section-pad">
        <div className="section-heading reveal">
          <p className="eyebrow section-eyebrow">A little about how I work</p>
          <h2>Good apps feel simple.<br /><span>Getting there takes care.</span></h2>
          <p className="section-lede">
            I’ve spent 2.5+ years making production apps, and I’m happiest when the complicated bits disappear behind a clear, dependable experience.
          </p>
        </div>
        <div className="belief-grid">
          {beliefs.map((belief, index) => (
            <article className={`belief-card ${belief.tone} reveal`} key={belief.title}>
              <span className="belief-index">0{index + 1}</span>
              <div className="belief-icon"><belief.icon aria-hidden="true" /></div>
              <h3>{belief.title}</h3>
              <p>{belief.text}</p>
            </article>
          ))}
        </div>
      </section>

      <section id="work" className="work-section section-pad">
        <div className="section-heading section-heading-row reveal">
          <div>
            <p className="eyebrow section-eyebrow">Made with a reason</p>
            <h2>Small screens.<br /><span>Big thought behind them.</span></h2>
          </div>
          <p className="section-lede">Each project taught me something new about people, product details, and what it takes to make an app feel right.</p>
        </div>
        <div className="project-grid">
          {projects.map((project, index) => (
            <article className={`project-card ${project.color} reveal`} key={project.name}>
              <div className="project-image">
                <img src={project.image} alt={project.alt} loading="lazy" />
                <span className="project-number">0{index + 1}</span>
              </div>
              <div className="project-content">
                <p className="project-label">{project.label}</p>
                <h3>{project.name}</h3>
                <p className="project-story">{project.story}</p>
                <ul className="tag-list" aria-label={`${project.name} technologies`}>
                  {project.stack.map((item) => <li key={item}>{item}</li>)}
                </ul>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section id="skills" className="skills-section section-pad">
        <div className="section-heading reveal">
          <p className="eyebrow section-eyebrow">My toolkit</p>
          <h2>Curiosity in one hand,<br /><span>the right tool in the other.</span></h2>
          <p className="section-lede">From the first sketch of a screen to the last edge case before release, here’s what I bring to the build.</p>
        </div>
        <div className="skills-grid">
          {skills.map((group, index) => (
            <article className={`skill-card ${group.tone} reveal`} key={group.title}>
              <div className="skill-card-top">
                <span className="skill-icon"><group.icon aria-hidden="true" /></span>
                <span className="skill-count">0{index + 1}</span>
              </div>
              <h3>{group.title}</h3>
              <ul className="skill-tags">
                {group.items.map((item) => <li key={item}>{item}</li>)}
              </ul>
            </article>
          ))}
        </div>
        <div className="ai-note reveal">
          <div className="ai-note-icon"><Atom aria-hidden="true" /></div>
          <div>
            <p className="eyebrow">A curious mind, always learning</p>
            <p>I’m pursuing an <strong>MS in Artificial Intelligence</strong> and exploring prompt engineering and AI agents as thoughtful partners in building and shipping software.</p>
          </div>
        </div>
      </section>

      <section id="journey" className="journey-section section-pad">
        <div className="journey-inner">
          <div className="journey-heading reveal">
            <p className="eyebrow section-eyebrow">The path so far</p>
            <h2>Learning by<br /><span>making things real.</span></h2>
            <p className="section-lede">Every role added a new layer: understanding people, building for real conditions, and taking the work all the way to release.</p>
            <div className="journey-location"><MapPin aria-hidden="true" /> Karachi, Pakistan</div>
          </div>
          <div className="timeline">
            {roles.map((role) => (
              <article className="timeline-item reveal" key={role.role}>
                <div className="timeline-marker"><span>{role.mark}</span></div>
                <div className="timeline-content">
                  <div className="timeline-title-row">
                    <div><h3>{role.role}</h3><p className="timeline-place">{role.place}</p></div>
                    <span className="timeline-dates">{role.dates}</span>
                  </div>
                  <p className="timeline-tech">{role.tech}</p>
                  <ul className="timeline-points">
                    {role.points.map((point) => <li key={point}>{point}</li>)}
                  </ul>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="education-section section-pad">
        <div className="education-banner reveal">
          <div className="education-intro">
            <p className="eyebrow">Always learning</p>
            <h2>There’s always<br />another question.</h2>
            <p>My curiosity about how technology thinks—and how people use it—keeps sending me back to the classroom.</p>
          </div>
          <div className="education-list">
            <article className="education-item">
              <span className="education-icon"><Sparkles aria-hidden="true" /></span>
              <div><p className="education-degree">MS in Artificial Intelligence</p><p className="education-school">Bahria University Karachi</p></div>
              <span className="education-date">Sep 2026 – Present</span>
            </article>
            <article className="education-item">
              <span className="education-icon"><Heart aria-hidden="true" /></span>
              <div><p className="education-degree">BS in Information Technology</p><p className="education-school">Bahria University Karachi</p></div>
              <span className="education-date">2021 – 2025</span>
            </article>
          </div>
        </div>
      </section>

      <footer id="contact" className="contact-section section-pad">
        <div className="contact-inner reveal">
          <div className="contact-decoration" aria-hidden="true"><MessageCircle /><Sparkles /></div>
          <p className="eyebrow">Have a good one in mind?</p>
          <h2>Let’s make something<br /><span>people love using.</span></h2>
          <p className="contact-copy">I’m always up for a kind conversation about a curious problem, a thoughtful product, or what we could build together.</p>
          <a className="button button-contact" href="mailto:mubashira.0967@gmail.com">
            <Mail aria-hidden="true" /> mubashira.0967@gmail.com <ArrowUpRight aria-hidden="true" />
          </a>
          <div className="contact-links">
            <a href="tel:+923111069850"><Phone aria-hidden="true" /> +92 311 1069850</a>
            <a href="https://www.linkedin.com/in/mubashira68" target="_blank" rel="noreferrer"><Linkedin aria-hidden="true" /> LinkedIn</a>
            <a href="https://github.com/Mubashira68" target="_blank" rel="noreferrer"><Github aria-hidden="true" /> GitHub</a>
          </div>
          <div className="footer-bottom"><a className="brand-mark" href="#home" aria-label="Back to top">m<span>.</span></a><span>Made with care by Mubashira · Karachi, Pakistan</span><a href="#home" className="back-to-top">Back to top ↑</a></div>
        </div>
      </footer>
    </main>
  );
}