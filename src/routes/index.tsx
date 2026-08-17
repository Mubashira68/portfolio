import { createFileRoute } from "@tanstack/react-router";
import heroImg from "@/assets/hero.jpg";
import petManiaImg from "@/assets/project-petmania.jpg";
import quizImg from "@/assets/project-quiz.jpg";

import {
  Mail,
  Github,
  Linkedin,
  ArrowUpRight,
  Sparkles,
  Bug,
  WifiOff,
  Layers,
  Brain,
  Compass,
  MapPin,
} from "lucide-react";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Mubashira — Android Developer Who Loves Fixing Hard Things" },
      {
        name: "description",
        content:
          "I'm Mubashira, an Android developer in Karachi. I care about apps that stay fast, work offline and don't crash. Here's how I think, what I build and what I'm learning next.",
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
    img: petManiaImg,
    name: "Pet Mania",
    tag: "Personal project",
    story:
      "I wanted a place where people could find, adopt and care for pets without a dozen WhatsApp groups. It taught me realtime data the hard way — auth, live listings and image uploads all talking to each other without stepping on toes.",
    stack: ["Kotlin", "Firebase Auth", "Realtime DB", "MVVM"],
  },
  {
    img: quizImg,
    name: "Quiz App",
    tag: "Where it started",
    story:
      "My first real app. Timed rounds, score tracking, a stubborn state bug that took me a weekend. Nothing fancy — but it's the project that convinced me I actually liked building things for a screen in someone's hand.",
    stack: ["Java", "Android SDK", "SQLite"],
  },
];

const nowNext = [
  {
    icon: Sparkles,
    label: "Right now",
    text: "Shipping Compose rewrites at Sybrid, and taking freelance mobile work on the side — recent projects put Flutter and .NET on my bench too.",
  },
  {
    icon: Brain,
    label: "Learning",
    text: "Starting an MS in Artificial Intelligence — I want to bring on-device intelligence into the apps I build.",
  },
  {
    icon: Compass,
    label: "Looking for",
    text: "Product teams who care about craft, and problems where performance and offline reliability actually matter.",
  },
];

const skills = [
  {
    category: "Android & UI",
    items: ["Kotlin", "Jetpack Compose", "XML Layouts", "Material Design 3"],
  },
  {
    category: "Architecture & State",
    items: ["MVVM", "Clean Architecture", "Coroutines", "Flow", "LiveData"],
  },
  {
    category: "Data & Backend",
    items: ["Room", "SQLite", "Firebase", "REST APIs", "Retrofit"],
  },
  {
    category: "Cross-platform & Backend",
    items: ["Flutter", ".NET", "C#", "ASP.NET Core"],
  },
  {
    category: "Tools & Craft",
    items: ["Git", "Android Studio", "Performance Profiling", "Crashlytics"],
  },
];

const marquee = [
  "Kotlin",
  "Jetpack Compose",
  "MVVM",
  "Coroutines",
  "Room",
  "Firebase",
  "Flutter",
  ".NET",
  "Offline-first",
  "Crash-free",
];

const nav = [
  { href: "#thinking", label: "Thinking" },
  { href: "#skills", label: "Skills" },
  { href: "#work", label: "Work" },
  { href: "#now", label: "Now" },
];

function Eyebrow({ children }: { children: React.ReactNode }) {
  return (
    <p className="font-mono text-[11px] uppercase tracking-[0.28em] text-primary">
      {children}
    </p>
  );
}

function Portfolio() {
  return (
    <main className="min-h-screen bg-background text-foreground">
      {/* Nav */}
      <header className="sticky top-0 z-40 border-b border-border/60 bg-background/70 backdrop-blur-xl">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4">
          <a href="#top" className="font-display text-sm font-semibold tracking-tight">
            Mubashira<span className="text-primary">.</span>
          </a>
          <nav className="hidden items-center gap-7 md:flex">
            {nav.map((n) => (
              <a
                key={n.href}
                href={n.href}
                className="text-sm text-muted-foreground transition-colors hover:text-foreground"
              >
                {n.label}
              </a>
            ))}
          </nav>
          <a
            href="mailto:mubashira.0967@gmail.com"
            className="inline-flex items-center gap-2 rounded-full border border-border px-4 py-2 text-xs font-medium transition-colors hover:border-primary hover:text-primary"
          >
            <Mail className="h-3.5 w-3.5" /> Get in touch
          </a>
        </div>
      </header>

      {/* Hero bento */}
      <section id="top" className="hero-bg grain relative overflow-hidden">
        <div className="mx-auto max-w-6xl px-6 pb-16 pt-16 md:pt-24">
          <div className="grid gap-4 md:grid-cols-6 md:grid-rows-[auto_auto]">
            {/* Intro tile */}
            <div className="bento rise-in p-8 md:col-span-4 md:row-span-2 md:p-12">
              <div className="flex items-center gap-2 text-muted-foreground">
                <MapPin className="h-3.5 w-3.5 text-primary" />
                <span className="font-mono text-[11px] uppercase tracking-[0.28em]">
                  Karachi · Android
                </span>
              </div>
              <h1 className="mt-6 font-display text-4xl font-semibold leading-[1.03] tracking-tight sm:text-5xl md:text-6xl">
                Hi, I'm Mubashira.
                <span className="mt-2 block text-muted-foreground">
                  I build Android apps that{" "}
                  <span className="ember-text">earn their place on the home screen.</span>
                </span>
              </h1>
              <p className="mt-7 max-w-xl text-base leading-relaxed text-muted-foreground md:text-lg">
                I got into development because I liked the moment something
                finally works. These days that means Kotlin and Jetpack Compose
                — usually pointed at the messy parts: crashes nobody could
                reproduce, screens that stutter, data that has to survive a dead
                connection.
              </p>
              <div className="mt-9 flex flex-wrap gap-3">
                <a
                  href="#work"
                  className="inline-flex items-center gap-2 rounded-full bg-primary px-6 py-3 text-sm font-semibold text-primary-foreground shadow-soft transition-transform hover:scale-[1.03]"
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

            {/* Image tile */}
            <div className="bento rise-in relative min-h-56 md:col-span-2">
              <img
                src={heroImg}
                alt="Abstract render of Android app screens glowing in the dark"
                className="h-full w-full object-cover opacity-90"
                loading="eager"
              />
            </div>

            {/* Stat tiles */}
            <div className="grid gap-4 md:col-span-2 md:grid-cols-2">
              <div className="bento rise-in p-6">
                <p className="font-display text-3xl font-semibold text-primary">95%</p>
                <p className="mt-2 text-xs leading-relaxed text-muted-foreground">
                  fewer crash reports after one deep clean-up
                </p>
              </div>
              <div className="bento rise-in p-6">
                <p className="font-display text-3xl font-semibold text-primary">2+</p>
                <p className="mt-2 text-xs leading-relaxed text-muted-foreground">
                  years shipping production Android
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Marquee */}
        <div className="relative flex overflow-hidden border-y border-border/60 bg-surface/40 py-3">
          <div className="marquee-track flex shrink-0 gap-8 pr-8">
            {[...marquee, ...marquee].map((m, i) => (
              <span
                key={`${m}-${i}`}
                className="font-mono text-xs uppercase tracking-[0.22em] text-muted-foreground"
              >
                {m} <span className="text-primary">✦</span>
              </span>
            ))}
          </div>
        </div>
      </section>

      {/* Beliefs */}
      <section id="thinking" className="mx-auto max-w-6xl px-6 py-20 md:py-24">
        <Eyebrow>How I think</Eyebrow>
        <h2 className="mt-4 max-w-2xl font-display text-3xl font-semibold tracking-tight sm:text-4xl">
          Three things I keep coming back to, whatever the codebase
        </h2>
        <div className="mt-12 grid gap-4 md:grid-cols-3">
          {beliefs.map((b, i) => (
            <article
              key={b.title}
              className={`bento p-8 ${i === 0 ? "md:col-span-1" : ""}`}
            >
              <span className="inline-flex h-11 w-11 items-center justify-center rounded-xl border border-border bg-background">
                <b.icon className="h-5 w-5 text-primary" />
              </span>
              <h3 className="mt-6 font-display text-xl font-semibold">{b.title}</h3>
              <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
                {b.body}
              </p>
            </article>
          ))}
        </div>
      </section>

      {/* Skills bento */}
      <section id="skills" className="border-y border-border/60 bg-surface/30">
        <div className="mx-auto max-w-6xl px-6 py-20 md:py-24">
          <Eyebrow>The toolkit</Eyebrow>
          <h2 className="mt-4 font-display text-3xl font-semibold tracking-tight sm:text-4xl">
            What I play with
          </h2>
          <p className="mt-3 max-w-2xl text-muted-foreground">
            The stack I reach for when I'm turning an idea into something that
            fits in a pocket.
          </p>
          <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-6">
            {skills.map((group, i) => (
              <article
                key={group.category}
                className={`bento p-7 ${i < 2 ? "lg:col-span-3" : "lg:col-span-2"}`}
              >
                <div className="flex items-baseline justify-between gap-4">
                  <h3 className="font-display text-lg font-semibold">
                    {group.category}
                  </h3>
                  <span className="font-mono text-[11px] text-muted-foreground">
                    0{i + 1}
                  </span>
                </div>
                <ul className="mt-5 flex flex-wrap gap-2">
                  {group.items.map((item) => (
                    <li
                      key={item}
                      className="rounded-full border border-border bg-background px-3 py-1 font-mono text-xs text-muted-foreground transition-colors hover:border-primary/60 hover:text-foreground"
                    >
                      {item}
                    </li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Work */}
      <section id="work" className="mx-auto max-w-6xl px-6 py-20 md:py-24">
        <Eyebrow>Selected work</Eyebrow>
        <h2 className="mt-4 font-display text-3xl font-semibold tracking-tight sm:text-4xl">
          Things I've made
        </h2>
        <p className="mt-3 max-w-2xl text-muted-foreground">
          Fewer screenshots, more of the reason each one exists.
        </p>
        <div className="mt-12 grid gap-4 md:grid-cols-2">
          {projects.map((p) => (
            <article key={p.name} className="bento group flex flex-col">
              <div className="relative overflow-hidden">
                <img
                  src={p.img}
                  alt={`${p.name} app concept artwork`}
                  className="h-56 w-full object-cover transition-transform duration-700 group-hover:scale-[1.06]"
                  loading="lazy"
                />
                <span className="absolute left-4 top-4 rounded-full border border-border bg-background/80 px-3 py-1 font-mono text-[10px] uppercase tracking-[0.2em] text-accent backdrop-blur">
                  {p.tag}
                </span>
              </div>
              <div className="flex flex-1 flex-col p-8">
                <h3 className="font-display text-2xl font-semibold">{p.name}</h3>
                <p className="mt-4 flex-1 text-sm leading-relaxed text-muted-foreground">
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
      <section id="now" className="border-y border-border/60 bg-surface/30">
        <div className="mx-auto max-w-6xl px-6 py-20 md:py-24">
          <Eyebrow>Where I'm at</Eyebrow>
          <h2 className="mt-4 font-display text-3xl font-semibold tracking-tight sm:text-4xl">
            Now, next and what I'm after
          </h2>
          <div className="mt-12 grid gap-4 md:grid-cols-3">
            {nowNext.map((n) => (
              <div key={n.label} className="bento p-8">
                <div className="flex items-center gap-2 text-primary">
                  <n.icon className="h-4 w-4" />
                  <span className="font-mono text-[11px] uppercase tracking-[0.22em]">
                    {n.label}
                  </span>
                </div>
                <p className="mt-4 text-sm leading-relaxed text-muted-foreground">
                  {n.text}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Contact */}
      <section className="hero-bg grain relative">
        <div className="mx-auto max-w-3xl px-6 py-24 text-center">
          <h2 className="font-display text-3xl font-semibold tracking-tight sm:text-5xl">
            Want to build <span className="ember-text">something together?</span>
          </h2>
          <p className="mx-auto mt-5 max-w-xl text-muted-foreground">
            I like hearing about odd problems as much as tidy ones. Drop me a
            line and tell me what you're working on.
          </p>
          <div className="mt-9 flex flex-wrap items-center justify-center gap-3">
            <a
              href="mailto:mubashira.0967@gmail.com"
              className="inline-flex items-center gap-2 rounded-full bg-primary px-6 py-3 text-sm font-semibold text-primary-foreground shadow-soft transition-transform hover:scale-[1.03]"
            >
              <Mail className="h-4 w-4" /> mubashira.0967@gmail.com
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
          <p className="mt-16 font-mono text-[11px] uppercase tracking-[0.2em] text-muted-foreground">
            Mubashira · Android Developer · Karachi, Pakistan
          </p>
        </div>
      </section>
    </main>
  );
}
