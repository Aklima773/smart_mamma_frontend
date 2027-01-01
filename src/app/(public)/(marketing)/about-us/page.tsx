
import Link from "next/link";

const values = [
  {
    icon: "🌸",
    title: "Care & Understanding",
    description:
      "We believe every woman's journey deserves understanding, encouragement, and access to helpful information.",
    color: "bg-rose-100",
  },
  {
    icon: "🌿",
    title: "Knowledge & Awareness",
    description:
      "We make educational resources easier to explore so women can become more informed about their health and wellness.",
    color: "bg-purple-100",
  },
  {
    icon: "🤝",
    title: "Connection & Support",
    description:
      "We bring users, educational content, and specialist connections together in one digital platform.",
    color: "bg-orange-100",
  },
  {
    icon: "💗",
    title: "Personal Empowerment",
    description:
      "We encourage women to understand their own health information and take an active role in their wellness journey.",
    color: "bg-pink-100",
  },
];

const offerings = [
  {
    number: "01",
    title: "Personal Health Tracking",
    description:
      "Track menstrual cycles, record daily symptoms, and explore cycle-related information.",
    href: "/services",
    icon: "🌷",
  },
  {
    number: "02",
    title: "Educational Resources",
    description:
      "Explore learning opportunities about women's health, lifestyle, and wellness.",
    href: "/services",
    icon: "📚",
  },
  {
    number: "03",
    title: "Specialist Connections",
    description:
      "Discover specialist profiles and available consultation schedules.",
    href: "/specialists",
    icon: "👩‍⚕️",
  },
  {
    number: "04",
    title: "General Sessions",
    description:
      "Learn through educational video sessions created by specialists.",
    href: "/sessions",
    icon: "🎥",
  },
];

export default function AboutUsPage() {
  return (
    <main className="min-h-screen bg-background">
      {/* Hero Section */}
      <section className="relative overflow-hidden bg-gradient-to-br from-rose-50 via-background to-purple-50 py-20 sm:py-24 lg:py-32">
        <div className="pointer-events-none absolute -left-28 top-10 h-80 w-80 rounded-full bg-rose-200/40 blur-3xl" />
        <div className="pointer-events-none absolute -right-28 bottom-0 h-80 w-80 rounded-full bg-purple-200/40 blur-3xl" />

        <div className="relative mx-auto max-w-5xl px-5 text-center sm:px-8">
          <span className="inline-flex rounded-full border border-primary/20 bg-white/70 px-5 py-2 text-sm font-semibold text-primary backdrop-blur-sm">
            Get to Know Us
          </span>

          <h1 className="mt-7 text-4xl font-bold leading-tight tracking-tight text-foreground sm:text-5xl lg:text-6xl">
            About
            <span className="text-primary"> Smart Mamma</span>
          </h1>

          <p className="mx-auto mt-7 max-w-3xl text-base leading-8 text-muted-foreground sm:text-lg">
            A digital space bringing together personal health tracking,
            educational resources, and specialist connections to help
            women become more informed about their health and wellness.
          </p>

          <div className="mt-9 flex flex-col justify-center gap-4 sm:flex-row">
            <Link
              href="/services"
              className="inline-flex items-center justify-center gap-2 rounded-full bg-primary px-8 py-4 text-sm font-semibold text-primary-foreground shadow-lg shadow-primary/20 transition-all hover:-translate-y-1 hover:shadow-xl"
            >
              Explore Our Services
              <span aria-hidden="true">→</span>
            </Link>

            <Link
              href="/sessions"
              className="inline-flex items-center justify-center rounded-full border border-border bg-card/80 px-8 py-4 text-sm font-semibold text-foreground transition-colors hover:border-primary hover:text-primary"
            >
              Explore Sessions
            </Link>
          </div>
        </div>
      </section>

      {/* Who We Are */}
      <section className="relative overflow-hidden bg-background py-20 sm:py-24 lg:py-28">
        <div className="pointer-events-none absolute -left-32 top-20 h-72 w-72 rounded-full bg-purple-200/20 blur-3xl" />

        <div className="relative mx-auto grid max-w-7xl items-center gap-14 px-5 sm:px-8 lg:grid-cols-2 lg:gap-20 lg:px-12">
          <div>
            <span className="inline-flex rounded-full border border-primary/20 bg-accent px-4 py-2 text-sm font-medium text-primary">
              Who We Are
            </span>

            <h2 className="mt-6 text-3xl font-bold leading-tight text-foreground sm:text-4xl lg:text-5xl">
              Making Health Information
              <span className="block text-primary">
                More Accessible
              </span>
            </h2>

            <p className="mt-6 text-base leading-8 text-muted-foreground">
              Smart Mamma is a digital women's wellness platform
              designed to bring useful tools and learning opportunities
              into one convenient place.
            </p>

            <p className="mt-4 text-base leading-8 text-muted-foreground">
              We understand that women's health journeys involve
              different experiences and questions. That's why our
              platform brings together menstrual cycle tracking,
              educational sessions, and specialist consultation
              opportunities.
            </p>

            <p className="mt-4 text-base leading-8 text-muted-foreground">
              Our goal is to make it easier to keep track of personal
              information, discover educational content, and find
              relevant specialist support when needed.
            </p>
          </div>

          {/* Brand Visual */}
          <div className="relative">
            <div className="absolute -right-5 -top-5 h-40 w-40 rounded-full bg-purple-200/50 blur-3xl" />
            <div className="absolute -bottom-5 -left-5 h-40 w-40 rounded-full bg-rose-200/60 blur-3xl" />

            <div className="relative overflow-hidden rounded-[2rem] border border-border bg-gradient-to-br from-rose-100 via-orange-50 to-purple-100 p-8 shadow-xl shadow-primary/5 sm:p-12">
              <div className="rounded-3xl border border-white/70 bg-white/60 p-8 text-center backdrop-blur-sm sm:p-10">
                <div className="mx-auto flex h-24 w-24 items-center justify-center rounded-[2rem] bg-primary text-4xl font-bold text-primary-foreground shadow-lg shadow-primary/20">
                  SM
                </div>

                <h3 className="mt-7 text-3xl font-bold tracking-tight text-foreground">
                  Smart Mamma
                </h3>

                <p className="mt-3 text-sm font-medium tracking-wide text-primary">
                  Track · Learn · Connect · Thrive
                </p>

                <div className="mx-auto mt-8 h-1 w-20 rounded-full bg-primary/40" />

                <p className="mt-6 text-sm leading-7 text-muted-foreground">
                  Your digital space for personal tracking,
                  learning, and specialist connections.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Mission & Vision */}
      <section className="bg-accent/40 py-20 sm:py-24 lg:py-28">
        <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
          <div className="mx-auto mb-14 max-w-2xl text-center">
            <span className="inline-flex rounded-full border border-primary/20 bg-background px-4 py-2 text-sm font-medium text-primary">
              Our Purpose
            </span>

            <h2 className="mt-5 text-3xl font-bold text-foreground sm:text-4xl lg:text-5xl">
              What Drives
              <span className="text-primary"> Smart Mamma</span>
            </h2>

            <p className="mt-5 leading-8 text-muted-foreground">
              Our purpose is to make useful health information,
              personal tracking, and learning opportunities
              easier to access.
            </p>
          </div>

          <div className="grid gap-7 md:grid-cols-2">
            <article className="rounded-3xl border border-border bg-card p-8 shadow-sm transition-all hover:-translate-y-1 hover:shadow-lg sm:p-10">
              <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-rose-100 text-3xl">
                🎯
              </div>

              <h3 className="mt-7 text-2xl font-bold text-foreground">
                Our Mission
              </h3>

              <p className="mt-5 text-base leading-8 text-muted-foreground">
                To provide a convenient digital platform where women
                can organize personal health information, access
                educational resources, and connect with specialists.
              </p>
            </article>

            <article className="rounded-3xl border border-border bg-card p-8 shadow-sm transition-all hover:-translate-y-1 hover:shadow-lg sm:p-10">
              <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-purple-100 text-3xl">
                ✨
              </div>

              <h3 className="mt-7 text-2xl font-bold text-foreground">
                Our Vision
              </h3>

              <p className="mt-5 text-base leading-8 text-muted-foreground">
                To build an accessible and supportive digital
                ecosystem where women can learn about their health,
                stay informed, and find relevant support throughout
                different stages of life.
              </p>
            </article>
          </div>
        </div>
      </section>

      {/* Core Values */}
      <section className="bg-background py-20 sm:py-24 lg:py-28">
        <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
          <div className="mx-auto mb-14 max-w-2xl text-center">
            <span className="inline-flex rounded-full border border-primary/20 bg-accent px-4 py-2 text-sm font-medium text-primary">
              What Matters to Us
            </span>

            <h2 className="mt-5 text-3xl font-bold text-foreground sm:text-4xl lg:text-5xl">
              The Values Behind
              <span className="block text-primary">Our Platform</span>
            </h2>

            <p className="mt-5 leading-8 text-muted-foreground">
              These principles guide the experience we aim to create
              through Smart Mamma.
            </p>
          </div>

          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {values.map((value) => (
              <article
                key={value.title}
                className="rounded-3xl border border-border bg-card p-7 shadow-sm transition-all duration-300 hover:-translate-y-2 hover:border-primary/30 hover:shadow-xl"
              >
                <div
                  className={`flex h-16 w-16 items-center justify-center rounded-2xl ${value.color} text-3xl`}
                >
                  {value.icon}
                </div>

                <h3 className="mt-7 text-xl font-bold text-foreground">
                  {value.title}
                </h3>

                <p className="mt-4 text-sm leading-7 text-muted-foreground">
                  {value.description}
                </p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* What We Bring Together */}
      <section className="bg-accent/40 py-20 sm:py-24 lg:py-28">
        <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
          <div className="mx-auto mb-14 max-w-2xl text-center">
            <span className="inline-flex rounded-full border border-primary/20 bg-background px-4 py-2 text-sm font-medium text-primary">
              Discover the Platform
            </span>

            <h2 className="mt-5 text-3xl font-bold text-foreground sm:text-4xl lg:text-5xl">
              Everything in One
              <span className="block text-primary">Digital Space</span>
            </h2>

            <p className="mt-5 leading-8 text-muted-foreground">
              Explore the different experiences available through
              Smart Mamma.
            </p>
          </div>

          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {offerings.map((offering) => (
              <article
                key={offering.number}
                className="rounded-3xl border border-border bg-card p-6 shadow-sm transition-all hover:-translate-y-2 hover:shadow-lg"
              >
                <div className="flex items-center justify-between">
                  <span className="text-3xl">{offering.icon}</span>
                  <span className="text-sm font-semibold text-muted-foreground/50">
                    {offering.number}
                  </span>
                </div>

                <h3 className="mt-7 text-xl font-bold text-foreground">
                  {offering.title}
                </h3>

                <p className="mt-3 min-h-20 text-sm leading-7 text-muted-foreground">
                  {offering.description}
                </p>

                <Link
                  href={offering.href}
                  className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-primary transition-all hover:gap-3"
                >
                  Learn More
                  <span aria-hidden="true">→</span>
                </Link>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <section className="bg-background px-5 py-20 sm:px-8 sm:py-24">
        <div className="relative mx-auto max-w-7xl overflow-hidden rounded-[2rem] bg-gradient-to-br from-rose-100 via-orange-50 to-purple-100 px-6 py-16 text-center sm:px-12 lg:py-20">
          <div className="pointer-events-none absolute -right-20 -top-20 h-64 w-64 rounded-full bg-purple-300/40 blur-3xl" />
          <div className="pointer-events-none absolute -bottom-20 -left-20 h-64 w-64 rounded-full bg-rose-300/40 blur-3xl" />

          <div className="relative mx-auto max-w-3xl">
            <span className="inline-flex rounded-full border border-primary/20 bg-white/70 px-4 py-2 text-sm font-semibold text-primary">
              Be Part of the Journey
            </span>

            <h2 className="mt-6 text-3xl font-bold leading-tight text-foreground sm:text-4xl lg:text-5xl">
              Discover a More
              <span className="block text-primary">
                Informed Wellness Journey
              </span>
            </h2>

            <p className="mx-auto mt-5 max-w-xl leading-8 text-foreground/70">
              Explore Smart Mamma and discover tools, learning
              opportunities, and specialist connections in one place.
            </p>

            <div className="mt-8 flex flex-col justify-center gap-4 sm:flex-row">
              <Link
                href="/services"
                className="inline-flex items-center justify-center gap-2 rounded-full bg-primary px-8 py-4 text-sm font-semibold text-primary-foreground shadow-lg shadow-primary/20 transition-all hover:-translate-y-1"
              >
                Explore Services
                <span aria-hidden="true">→</span>
              </Link>

              <Link
                href="/specialists"
                className="inline-flex items-center justify-center rounded-full border border-primary/20 bg-white/70 px-8 py-4 text-sm font-semibold text-foreground transition-colors hover:bg-white"
              >
                Find a Specialist
              </Link>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
