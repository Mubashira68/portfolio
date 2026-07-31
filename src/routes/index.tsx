import { createFileRoute } from "@tanstack/react-router";
import heroImg from "@/assets/hero.jpg";
import petManiaImg from "@/assets/project-petmania.jpg";
import quizImg from "@/assets/project-quiz.jpg";

import {
  Mail,
  Phone,
  MapPin,
  Github,
  Linkedin,
  ArrowUpRight,
  Smartphone,
  Database,
  Cloud,
  Wrench,
} from "lucide-react";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Mubashira — Native Android Developer" },
      {
        name: "description",
        content:
          "Android developer in Karachi building Kotlin & Jetpack Compose apps with MVVM, Room and Firebase. 2 years at Sybrid, plus Flutter and .NET work.",
      },
      { property: "og:title", content: "Mubashira — Native Android Developer" },
      {
        property: "og:description",
        content:
          "Kotlin, Jetpack Compose, MVVM and offline-first Android apps. Portfolio, experience and projects.",
      },
    ],
  }),
  component: Portfolio,
});

const skills = [
  {
    icon: Smartphone,
    title: "Android",
    items: ["Kotlin", "Java", "Jetpack Compose", "Android SDK", "MVVM", "Coroutines"],
  },
  {
    icon: Database,
    title: "Data & State",
    items: ["Room Database", "LiveData", "ViewModel", "Retrofit", "Offline-first sync"],
  },
  {
    icon: Cloud,
    title: "APIs & Backend",
    items: ["RESTful APIs", "Firebase Auth", "Realtime DB", "Cloud Messaging", ".NET Web API"],
  },
  {
    icon: Wrench,
    title: "Tools & Practice",
    items: ["Android Studio", "Git / GitHub", "CI/CD", "Agile / Scrum", "Crashlytics", "Flutter"],
  },
];

const experience = [
  {
    role: "Android Developer",
    company: "Sybrid (A Lakson Group Company)",
    period: "Jul 2024 — Present",
    place: "Karachi, Pakistan",
    points: [
      "Diagnosed and resolved critical memory leaks and legacy bugs using Firebase Crashlytics and manual thread analysis — cut crash reports by 95% across core user flows.",
      "Rebuilt key screens in Jetpack Compose to replace older View-based layouts, smoothing out UI lag flagged in user feedback.",
      "Designed an offline-first data layer with Room DB and Coroutines so the app stays usable and syncs reliably on weak connections.",
      "Integrated Firebase Authentication and Cloud Messaging for login flows and re-engagement notifications.",
      "Own end-to-end delivery of assigned features — from technical requirements through code review to production release.",
    ],
  },
  {
    role: "Part-Time Mobile Developer",
    company: "Freelance",
    period: "Feb 2026 — Present",
    place: "Remote",
    points: [
      "Building a cross-platform app end-to-end — Flutter UI, .NET backend API and server deployment — currently in pre-launch testing ahead of Google Play submission.",
      "Set up a Git-triggered CI/CD pipeline that automates production deployment on every push.",
    ],
  },
  {
    role: "WordPress Developer",
    company: "ICTNED",
    period: "Jun 2022 — Mar 2023",
    place: "Karachi, Pakistan",
    points: [
      "Delivered custom WordPress websites for multiple clients, building early skills in requirements-gathering and client communication that carried over into mobile development.",
    ],
  },
];

const projects = [
  {
    name: "Pet Mania",
    tag: "Final Year Project",
    image: petManiaImg,
    description:
      "A pet marketplace and sitter-booking app with live chat, built on Firebase Auth, Realtime Database and Cloud Storage.",
    stack: ["Kotlin", "Firebase", "Realtime DB"],
  },
  {
    name: "Quiz App",
    tag: "Personal",
    image: quizImg,
    description:
      "A Java quiz app with Firebase-hosted question sets, so content updates ship without a new app release.",
    stack: ["Java", "Firebase"],
  },
];


const education = [
  {
    degree: "MS in Artificial Intelligence",
    school: "Bahria University Karachi",
    period: "Expected start Sep 2026",
  },
  {
    degree: "BS in Information Technology",
    school: "Bahria University Karachi",
    period: "2021 — 2024",
  },
];

function Portfolio() {
  return (
    <main className="min-h-screen">
      {/* Hero */}
      <section className="hero-bg relative overflow-hidden border-b border-border">
        <div className="mx-auto grid w-full max-w-6xl items-center gap-14 px-6 py-24 md:py-32 lg:grid-cols-[1.05fr_1fr]">
          <div>
            <p className="font-mono text-xs uppercase tracking-[0.3em] text-primary">
              Karachi, Pakistan
            </p>
            <h1 className="mt-6 text-5xl font-bold leading-[1.05] md:text-7xl">
              <span className="text-gradient">Mubashira</span>
            </h1>
            <p className="mt-4 text-xl text-accent md:text-2xl">Native Android Developer</p>
            <p className="mt-8 max-w-xl text-base leading-relaxed text-muted-foreground">
              Two years building production Android apps at Sybrid with Kotlin, Java and Jetpack
              Compose. I work in MVVM, handle data offline, and spend a lot of time hunting crashes
              so apps stay stable. I've also shipped a cross-platform app on my own — Flutter front
              end, .NET backend, all the way to deployment.
            </p>

            <div className="mt-10 flex flex-wrap gap-3">
              <a
                href="mailto:mubashira.0967@gmail.com"
                className="inline-flex items-center gap-2 rounded-lg bg-primary px-5 py-3 text-sm font-medium text-primary-foreground shadow-soft transition-opacity hover:opacity-90"
              >
                <Mail className="h-4 w-4" />
                Get in touch
              </a>
              <a
                href="tel:+923111069850"
                className="inline-flex items-center gap-2 rounded-lg border border-border bg-surface px-5 py-3 text-sm font-medium transition-colors hover:border-primary"
              >
                <Phone className="h-4 w-4" />
                +92 311 1069850
              </a>
            </div>

            <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-3 font-mono text-xs text-muted-foreground">
              <span className="inline-flex items-center gap-2">
                <MapPin className="h-3.5 w-3.5" /> Karachi, Pakistan
              </span>
              <a
                href="https://github.com/"
                className="inline-flex items-center gap-2 transition-colors hover:text-primary"
              >
                <Github className="h-3.5 w-3.5" /> GitHub
              </a>
              <a
                href="https://linkedin.com/"
                className="inline-flex items-center gap-2 transition-colors hover:text-primary"
              >
                <Linkedin className="h-3.5 w-3.5" /> LinkedIn
              </a>
            </div>
          </div>

          <div className="relative">
            <div className="overflow-hidden rounded-2xl border border-border shadow-soft">
              <img
                src={heroImg}
                alt="Glowing glass smartphone screens displaying Android code"
                width={1280}
                height={960}
                className="h-full w-full object-cover"
              />
            </div>
            <div className="mt-4 grid grid-cols-3 gap-3">
              {[
                { value: "2+", label: "Years" },
                { value: "95%", label: "Fewer crashes" },
                { value: "Kotlin", label: "First language" },
              ].map((stat) => (
                <div
                  key={stat.label}
                  className="rounded-xl border border-border bg-card px-4 py-3 text-center"
                >
                  <p className="font-display text-lg font-bold text-primary">{stat.value}</p>
                  <p className="mt-0.5 font-mono text-[10px] uppercase tracking-wider text-muted-foreground">
                    {stat.label}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>


      {/* Skills */}
      <section className="border-b border-border">
        <div className="mx-auto w-full max-w-5xl px-6 py-20">
          <h2 className="font-mono text-xs uppercase tracking-[0.3em] text-primary">Core skills</h2>
          <div className="mt-10 grid gap-4 sm:grid-cols-2">
            {skills.map((group) => (
              <div
                key={group.title}
                className="rounded-xl border border-border bg-card p-6 transition-colors hover:border-primary/50"
              >
                <div className="flex items-center gap-3">
                  <group.icon className="h-5 w-5 text-primary" />
                  <h3 className="text-lg font-semibold">{group.title}</h3>
                </div>
                <ul className="mt-4 flex flex-wrap gap-2">
                  {group.items.map((item) => (
                    <li
                      key={item}
                      className="rounded-md bg-secondary px-2.5 py-1 font-mono text-xs text-muted-foreground"
                    >
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Experience */}
      <section className="border-b border-border">
        <div className="mx-auto w-full max-w-5xl px-6 py-20">
          <h2 className="font-mono text-xs uppercase tracking-[0.3em] text-primary">Experience</h2>
          <div className="mt-10 space-y-12">
            {experience.map((job) => (
              <div key={job.role + job.company} className="grid gap-6 md:grid-cols-[200px_1fr]">
                <div>
                  <p className="font-mono text-xs text-primary">{job.period}</p>
                  <p className="mt-1 font-mono text-xs text-muted-foreground">{job.place}</p>
                </div>
                <div>
                  <h3 className="text-xl font-semibold">{job.role}</h3>
                  <p className="mt-1 text-sm text-muted-foreground">{job.company}</p>
                  <ul className="mt-4 space-y-3">
                    {job.points.map((point) => (
                      <li
                        key={point}
                        className="relative pl-5 text-sm leading-relaxed text-muted-foreground before:absolute before:left-0 before:top-2.5 before:h-1 before:w-1 before:rounded-full before:bg-primary"
                      >
                        {point}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Projects */}
      <section className="border-b border-border">
        <div className="mx-auto w-full max-w-5xl px-6 py-20">
          <h2 className="font-mono text-xs uppercase tracking-[0.3em] text-primary">Projects</h2>
          <div className="mt-10 grid gap-4 md:grid-cols-2">
            {projects.map((project) => (
              <article
                key={project.name}
                className="group overflow-hidden rounded-xl border border-border bg-card transition-colors hover:border-primary/50"
              >
                <div className="aspect-[3/2] overflow-hidden border-b border-border">
                  <img
                    src={project.image}
                    alt={`${project.name} app concept artwork`}
                    loading="lazy"
                    width={960}
                    height={640}
                    className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                </div>
                <div className="p-7">
                <div className="flex items-start justify-between gap-4">
                  <h3 className="text-xl font-semibold">{project.name}</h3>
                  <ArrowUpRight className="h-4 w-4 shrink-0 text-muted-foreground transition-colors group-hover:text-primary" />
                </div>
                <p className="mt-1 font-mono text-xs text-accent">{project.tag}</p>

                <p className="mt-4 text-sm leading-relaxed text-muted-foreground">
                  {project.description}
                </p>
                <ul className="mt-5 flex flex-wrap gap-2">
                  {project.stack.map((tech) => (
                    <li
                      key={tech}
                      className="rounded-md bg-secondary px-2.5 py-1 font-mono text-xs text-muted-foreground"
                    >
                      {tech}
                    </li>
                  ))}
                </ul>
                </div>
              </article>

            ))}
          </div>
        </div>
      </section>

      {/* Education + contact */}
      <section>
        <div className="mx-auto w-full max-w-5xl px-6 py-20">
          <h2 className="font-mono text-xs uppercase tracking-[0.3em] text-primary">Education</h2>
          <div className="mt-10 space-y-6">
            {education.map((item) => (
              <div
                key={item.degree}
                className="flex flex-col gap-1 border-b border-border pb-6 md:flex-row md:items-baseline md:justify-between"
              >
                <div>
                  <h3 className="text-lg font-semibold">{item.degree}</h3>
                  <p className="mt-1 text-sm text-muted-foreground">{item.school}</p>
                </div>
                <p className="font-mono text-xs text-muted-foreground">{item.period}</p>
              </div>
            ))}
          </div>

          <div className="mt-20 rounded-xl border border-border bg-card p-10 text-center shadow-soft">
            <h2 className="text-2xl font-semibold md:text-3xl">Let's build something stable</h2>
            <p className="mx-auto mt-3 max-w-md text-sm text-muted-foreground">
              Open to Android roles and freelance mobile work.
            </p>
            <a
              href="mailto:mubashira.0967@gmail.com"
              className="mt-7 inline-flex items-center gap-2 rounded-lg bg-primary px-6 py-3 text-sm font-medium text-primary-foreground transition-opacity hover:opacity-90"
            >
              <Mail className="h-4 w-4" />
              mubashira.0967@gmail.com
            </a>
          </div>

          <p className="mt-12 text-center font-mono text-xs text-muted-foreground">
            © {new Date().getFullYear()} Mubashira
          </p>
        </div>
      </section>
    </main>
  );
}
