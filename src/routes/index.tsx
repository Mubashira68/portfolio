import { createFileRoute } from "@tanstack/react-router";
import heroImg from "@/assets/hero.jpg";
import petManiaImg from "@/assets/project-petmania.jpg";
import quizImg from "@/assets/project-quiz.jpg";
import eyeCareImg from "@/assets/project-eyecare.jpg";

import {
  Mail,
  Phone,
  Github,
  Linkedin,
  ArrowUpRight,
  Sparkles,
  Bug,
  WifiOff,
  Layers,
  Brain,
  Compass,
} from "lucide-react";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Mubashira — Android Developer Who Loves Fixing Hard Things" },
      {
        name: "description",
        content:
          "I'm Mubashira, an Android developer in Karachi with 2.5+ years of production experience in Kotlin and Jetpack Compose. Here's how I think, what I build and what I'm learning next.",
      },
      {
        property: "og:title",
        content: "Mubashira — Android Developer Who Loves Fixing Hard Things",
      },
      {
        property: "og:description",
        content:
          "Kotlin & Jetpack Compose developer in Karachi. A portfolio about how I work, not a list of job duties.",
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
    title: "A crash is a broken promise",
    body: "My favourite kind of work is the unglamorous kind: chasing a memory leak through thread dumps until the crash graph flatlines. Reliability is a feature users feel even when they can't name it.",
  },
  {
    icon: WifiOff,
    title: "Build for the weakest signal",
    body: "Most of the people using our apps are on a patchy connection in a moving rickshaw. I design the data layer offline-first so the app never blames the user for their network.",
  },
  {
    icon: Layers,
    title: "Simple screens are the hard ones",
    body: "I'd rather delete a layer than add one. Compose gave me the vocabulary to make screens that are readable in code and calm on the eye.",
  },
];

const projects = [
  {
    img: eyeCareImg,
    name: "20-20-20 Eye Care App",
    tag: "Google Play, coming soon",
    story:
      "Every 20 minutes, look 20 feet away for 20 seconds — a tiny rule that saves your eyes, wrapped into a native Kotlin app that nudges you at the right moment. Built it end to end for my own screen-tired eyes, and it's days away from a Play Store release.",
    stack: ["Kotlin", "Android SDK", "Native UI"],
  },
  {
    img: petManiaImg,
    name: "Pet Mania",
    tag: "Final year project",
    story:
      "A marketplace where people find, adopt and book sitters for pets — live chat included. It taught me realtime data the hard way: auth, live listings, chat and image uploads all talking to each other without stepping on toes.",
    stack: ["Kotlin", "Firebase Auth", "Realtime DB", "Cloud Storage"],
  },
  {
    img: quizImg,
    name: "Quiz App",
    tag: "Where it started",
    story:
      "My first real app. Timed rounds, score tracking, and questions hosted on Firebase — so content updates without shipping a new version. A stubborn state bug cost me a weekend, and convinced me I actually liked building for a screen in someone's hand.",
    stack: ["Java", "Android SDK", "Firebase"],
  },
];

const nowNext = [
  {
    icon: Sparkles,
    label: "Right now",
    text: "2.5+ years into building production Android at Sybrid, and taking freelance mobile work on the side — most recently a Flutter + .NET app I carried from UI to a deployed server.",
  },
  {
    icon: Brain,
    label: "Learning",
    text: "Pursuing an MS in Artificial Intelligence at Bahria University — I want to bring on-device intelligence into the apps I build.",
  },
  {
    icon: Compass,
    label: "Looking for",
    text: "Product teams who care about craft, and problems where performance and offline reliability actually matter.",
  },
];

const skills = [
  {
    category: "Languages",
    items: ["Kotlin", "Java", "Dart"],
  },
  {
    category: "Android",
    items: [
      "Jetpack Compose",
      "Android SDK",
      "ViewModel",
      "LiveData",
      "Material Design 3",
    ],
  },
  {
    category: "Architecture & State",
    items: ["MVVM", "Coroutines", "Room", "Retrofit"],
  },
  {
    category: "Backend & APIs",
    items: [
      "REST APIs",
      ".NET Web API",
      "Firebase Auth",
      "Realtime DB",
      "Cloud Messaging",
      "Crashlytics",
    ],
  },
  {
    category: "Cross-platform",
    items: ["Flutter", "C#", ".NET"],
  },
  {
    category: "Tools & Practices",
    items: [
      "Android Studio",
      "Visual Studio",
      "Git & GitHub",
      "CI/CD",
      "Agile/Scrum",
      "Crash analysis",
      "Code review",
      "Testing",
    ],
  },
  {
    category: "AI & Prompting",
    items: [
      "Prompt engineering",
      "AI-assisted development",
      "Working with LLMs",
      "MS in AI (in progress)",
    ],
  },
];

function Portfolio() {
  return (
    <main className="min-h-screen bg-background text-foreground">
      {/* Hero */}
      <section className="relative overflow-hidden">
        <div
          className="pointer-events-none absolute -top-40 -right-32 h-96 w-96 rounded-full opacity-25 blur-3xl"
          style={{ background: "var(--glow)" }}
          aria-hidden
        />
        <div className="mx-auto grid max-w-6xl items-center gap-12 px-6 py-20 md:grid-cols-[1.15fr_1fr] md:py-28">
          <div>
            <p className="font-mono text-xs uppercase tracking-[0.25em] text-primary">
              Karachi · Android
            </p>
            <h1 className="mt-5 font-display text-4xl leading-[1.05] tracking-tight sm:text-5xl md:text-6xl">
              Hi, I'm Mubashira.
              <span className="block text-muted-foreground">
                I build Android apps that
                <span className="text-primary"> earn their place on the home screen.</span>
              </span>
            </h1>
            <p className="mt-6 max-w-xl text-lg leading-relaxed text-muted-foreground">
              I got into development because I liked the moment something
              finally works. These days that means Kotlin and Jetpack Compose —
              usually pointed at the messy parts: crashes nobody could
              reproduce, screens that stutter, data that has to survive a dead
              connection.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <a
                href="#work"
                className="inline-flex items-center gap-2 rounded-full bg-primary px-6 py-3 text-sm font-medium text-primary-foreground transition-transform hover:scale-[1.03]"
              >
                See what I've built <ArrowUpRight className="h-4 w-4" />
              </a>
              <a
                href="mailto:mubashira.0967@gmail.com"
                className="inline-flex items-center gap-2 rounded-full border border-border px-6 py-3 text-sm font-medium transition-colors hover:border-primary hover:text-primary"
              >
                <Mail className="h-4 w-4" /> Say hello
              </a>
            </div>
          </div>

          <div className="relative">
            <div className="overflow-hidden rounded-2xl border border-border">
              <img
                src={heroImg}
                alt="Abstract render of Android app screens glowing in the dark"
                className="h-full w-full object-cover"
                loading="eager"
              />
            </div>
            <div className="absolute -bottom-6 -left-4 rounded-xl border border-border bg-card/90 px-5 py-4 backdrop-blur">
              <p className="font-display text-2xl text-primary">95%</p>
              <p className="text-xs text-muted-foreground">
                fewer crash reports after one deep clean-up
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Beliefs */}
      <section className="border-t border-border/60 bg-surface/40">
        <div className="mx-auto max-w-6xl px-6 py-20">
          <h2 className="font-display text-3xl tracking-tight sm:text-4xl">
            How I think about the work
          </h2>
          <p className="mt-3 max-w-2xl text-muted-foreground">
            Three things I keep coming back to, whatever the codebase.
          </p>
          <div className="mt-12 grid gap-6 md:grid-cols-3">
            {beliefs.map((b) => (
              <article
                key={b.title}
                className="rounded-2xl border border-border bg-card p-7 transition-colors hover:border-primary/50"
              >
                <b.icon className="h-6 w-6 text-primary" />
                <h3 className="mt-5 font-display text-xl">{b.title}</h3>
                <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
                  {b.body}
                </p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Skills */}
      <section className="mx-auto max-w-6xl px-6 py-20">
        <h2 className="font-display text-3xl tracking-tight sm:text-4xl">
          What I play with
        </h2>
        <p className="mt-3 max-w-2xl text-muted-foreground">
          The stack I reach for when I'm turning an idea into something that fits in a pocket.
        </p>
        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {skills.map((group) => (
            <article
              key={group.category}
              className="rounded-2xl border border-border bg-card p-7 transition-colors hover:border-primary/50"
            >
              <h3 className="font-display text-lg">{group.category}</h3>
              <ul className="mt-5 flex flex-wrap gap-2">
                {group.items.map((item) => (
                  <li
                    key={item}
                    className="rounded-full border border-border bg-background px-3 py-1 font-mono text-xs text-muted-foreground"
                  >
                    {item}
                  </li>
                ))}
              </ul>
            </article>
          ))}
        </div>
      </section>

      {/* Work */}
      <section id="work" className="mx-auto max-w-6xl px-6 py-20">
        <h2 className="font-display text-3xl tracking-tight sm:text-4xl">
          Things I've made
        </h2>
        <p className="mt-3 max-w-2xl text-muted-foreground">
          Fewer screenshots, more of the reason each one exists.
        </p>
        <div className="mt-12 space-y-8">
          {projects.map((p, i) => (
            <article
              key={p.name}
              className="group grid gap-8 overflow-hidden rounded-2xl border border-border bg-card md:grid-cols-2"
            >
              <div
                className={`overflow-hidden ${i % 2 ? "md:order-2" : ""}`}
              >
                <img
                  src={p.img}
                  alt={`${p.name} app concept artwork`}
                  className="h-64 w-full object-cover transition-transform duration-500 group-hover:scale-105 md:h-full"
                  loading="lazy"
                />
              </div>
              <div className="p-8">
                <p className="font-mono text-xs uppercase tracking-[0.2em] text-accent">
                  {p.tag}
                </p>
                <h3 className="mt-3 font-display text-2xl">{p.name}</h3>
                <p className="mt-4 leading-relaxed text-muted-foreground">
                  {p.story}
                </p>
                <ul className="mt-6 flex flex-wrap gap-2">
                  {p.stack.map((s) => (
                    <li
                      key={s}
                      className="rounded-full border border-border px-3 py-1 font-mono text-xs text-muted-foreground"
                    >
                      {s}
                    </li>
                  ))}
                </ul>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* Now / next */}
      <section className="border-y border-border/60 bg-surface/40">
        <div className="mx-auto max-w-6xl px-6 py-20">
          <h2 className="font-display text-3xl tracking-tight sm:text-4xl">
            Where I'm at
          </h2>
          <div className="mt-10 grid gap-6 md:grid-cols-3">
            {nowNext.map((n) => (
              <div key={n.label} className="rounded-2xl border border-border bg-card p-7">
                <div className="flex items-center gap-2 text-primary">
                  <n.icon className="h-4 w-4" />
                  <span className="font-mono text-xs uppercase tracking-[0.2em]">
                    {n.label}
                  </span>
                </div>
                <p className="mt-4 leading-relaxed text-muted-foreground">
                  {n.text}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Contact */}
      <section className="mx-auto max-w-3xl px-6 py-24 text-center">
        <h2 className="font-display text-3xl tracking-tight sm:text-4xl">
          Want to build something together?
        </h2>
        <p className="mx-auto mt-4 max-w-xl text-muted-foreground">
          I like hearing about odd problems as much as tidy ones. Drop me a line
          and tell me what you're working on.
        </p>
        <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
          <a
            href="mailto:mubashira.0967@gmail.com"
            className="inline-flex items-center gap-2 rounded-full bg-primary px-6 py-3 text-sm font-medium text-primary-foreground transition-transform hover:scale-[1.03]"
          >
            <Mail className="h-4 w-4" /> mubashira.0967@gmail.com
          </a>
          <a
            href="tel:+923111069850"
            className="inline-flex items-center gap-2 rounded-full border border-border px-5 py-3 text-sm transition-colors hover:border-primary hover:text-primary"
          >
            <Phone className="h-4 w-4" /> +92 311 1069850
          </a>
          <a
            href="https://github.com/"
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-2 rounded-full border border-border px-5 py-3 text-sm transition-colors hover:border-primary hover:text-primary"
          >
            <Github className="h-4 w-4" /> GitHub
          </a>
          <a
            href="https://www.linkedin.com/"
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-2 rounded-full border border-border px-5 py-3 text-sm transition-colors hover:border-primary hover:text-primary"
          >
            <Linkedin className="h-4 w-4" /> LinkedIn
          </a>
        </div>
        <p className="mt-14 font-mono text-xs text-muted-foreground">
          Mubashira · Android Developer · Karachi, Pakistan
        </p>
      </section>
    </main>
  );
}
