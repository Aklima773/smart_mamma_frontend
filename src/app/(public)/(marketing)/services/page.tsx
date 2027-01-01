
import Link from "next/link";

const services = [
  {
    number: "01",
    icon: "🌸",
    category: "Personal Health Tracking",
    title: "Period Tracking",
    description:
      "Understand your menstrual cycle with a personal tracking space. Record periods, daily symptoms, moods, and cycle information.",
    features: [
      "Menstrual cycle calendar",
      "Daily symptom and mood logs",
      "Cycle predictions and insights",
      "Period history and reports",
    ],
    color: "bg-rose-100",
    accent: "text-rose-700",
    href: "/login",
    button: "Start Tracking",
    available: true,
  },
  {
    number: "02",
    icon: "🌿",
    category: "Health Awareness",
    title: "PCOS & Thyroid Wellness",
    description:
      "Explore educational information about PCOS, thyroid health, and everyday wellness habits to help you become more informed.",
    features: [
      "Health awareness resources",
      "Lifestyle and wellness education",
      "Helpful learning materials",
      "A space for future tracking tools",
    ],
    color: "bg-purple-100",
    accent: "text-purple-700",
    href: "",
    button: "Coming Soon",
    available: false,
  },
  {
    number: "03",
    icon: "👩‍⚕️",
    category: "Professional Support",
    title: "Specialist Consultation",
    description:
      "Explore specialist profiles, discover available schedules, and book consultations through the Smart Mamma platform.",
    features: [
      "Browse specialist profiles",
      "View available schedules",
      "Book consultations",
      "Manage your appointments",
    ],
    color: "bg-orange-100",
    accent: "text-orange-700",
    href: "/specialists",
    button: "Find a Specialist",
    available: true,
  },
  {
    number: "04",
    icon: "🎥",
    category: "Learn & Discover",
    title: "General Sessions",
    description:
      "Access educational video sessions created by specialists. Learn about health, wellness, and different stages of motherhood.",
    features: [
      "Specialist-led video sessions",
      "Educational content",
      "Session enrollment",
      "Learning at your own pace",
    ],
    color: "bg-emerald-100",
    accent: "text-emerald-700",
    href: "/sessions",
    button: "Explore Sessions",
    available: true,
  },
];

const steps = [
  {
    number: "01",
    title: "Explore",
    description:
      "Discover the tools, educational resources, and services available on Smart Mamma.",
  },
  {
    number: "02",
    title: "Get Started",
    description:
      "Create your account and explore the features that match your needs.",
  },
  {
    number: "03",
    title: "Stay Informed",
    description:
      "Use your tracking tools, learn from educational sessions, and connect with specialists.",
  },
];

export default function ServicesPage() {
  return (
    <main className="min-h-screen bg-background">
      {/* Hero Section */}
      <section className="relative overflow-hidden bg-gradient-to-br from-rose-50 via-background to-purple-50 py-20 sm:py-24 lg:py-28">
        <div className="pointer-events-none absolute -left-24 top-10 h-72 w-72 rounded-full bg-rose-200/40 blur-3xl" />
        <div className="pointer-events-none absolute -right-24 bottom-0 h-72 w-72 rounded-full bg-purple-200/40 blur-3xl" />

        <div className="relative mx-auto max-w-5xl px-5 text-center sm:px-8">
          <span className="inline-flex rounded-full border border-primary/20 bg-white/70 px-5 py-2 text-sm font-semibold text-primary backdrop-blur-sm">
            Discover Smart Mamma
          </span>

          <h1 className="mt-7 text-4xl font-bold leading-tight tracking-tight text-foreground sm:text-5xl lg:text-6xl">
            Everything You Need for
            <span className="block text-primary">
              Your Wellness Journey
            </span>
          </h1>

          <p className="mx-auto mt-6 max-w-2xl text-base leading-8 text-muted-foreground sm:text-lg">
            Discover personal health tracking, educational resources,
            specialist consultations, and learning opportunities
            designed to support a more informed wellness journey.
          </p>

          <div className="mt-9 flex flex-col justify-center gap-4 sm:flex-row">
            <Link
              href="#our-services"
              className="inline-flex items-center justify-center gap-2 rounded-full bg-primary px-8 py-4 text-sm font-semibold text-primary-foreground shadow-lg shadow-primary/20 transition-all hover:-translate-y-1 hover:shadow-xl"
            >
              Explore Our Services
              <span aria-hidden="true">↓</span>
            </Link>

            <Link
              href="/specialists"
              className="inline-flex items-center justify-center rounded-full border border-border bg-card/80 px-8 py-4 text-sm font-semibold text-foreground transition-colors hover:border-primary hover:text-primary"
            >
              Find a Specialist
            </Link>
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section
        id="our-services"
        className="relative overflow-hidden bg-background py-20 sm:py-24 lg:py-28"
      >
        <div className="pointer-events-none absolute -right-32 top-40 h-72 w-72 rounded-full bg-purple-200/20 blur-3xl" />

        <div className="relative mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
          <div className="mx-auto mb-14 max-w-2xl text-center">
            <span className="inline-flex rounded-full border border-primary/20 bg-accent px-4 py-2 text-sm font-medium text-primary">
              What We Offer
            </span>

            <h2 className="mt-5 text-3xl font-bold tracking-tight text-foreground sm:text-4xl lg:text-5xl">
              Explore Our
              <span className="block text-primary">Services</span>
            </h2>

            <p className="mt-5 text-base leading-8 text-muted-foreground sm:text-lg">
              One platform bringing together personal tracking,
              educational opportunities, and specialist connections.
            </p>
          </div>

          <div className="grid gap-7 md:grid-cols-2">
            {services.map((service) => (
              <article
                key={service.number}
                className="group flex h-full flex-col rounded-3xl border border-border bg-card p-7 shadow-sm transition-all duration-300 hover:-translate-y-2 hover:border-primary/30 hover:shadow-xl sm:p-9"
              >
                <div className="flex items-center justify-between">
                  <div
                    className={`flex h-16 w-16 items-center justify-center rounded-2xl ${service.color} text-3xl transition-transform duration-300 group-hover:scale-110`}
                  >
                    {service.icon}
                  </div>

                  <span className="text-sm font-semibold text-muted-foreground/50">
                    {service.number}
                  </span>
                </div>

                <div className="mt-7">
                  <p
                    className={`text-xs font-semibold uppercase tracking-[0.16em] ${service.accent}`}
                  >
                    {service.category}
                  </p>

                  <h3 className="mt-3 text-2xl font-bold text-foreground">
                    {service.title}
                  </h3>

                  <p className="mt-4 text-sm leading-7 text-muted-foreground sm:text-base">
                    {service.description}
                  </p>
                </div>

                <div className="mt-7 flex-1 rounded-2xl bg-muted/40 p-5">
                  <h4 className="text-sm font-semibold text-foreground">
                    What you can explore
                  </h4>

                  <ul className="mt-4 space-y-3">
                    {service.features.map((feature) => (
                      <li
                        key={feature}
                        className="flex items-start gap-3 text-sm text-foreground/80"
                      >
                        <span
                          className={`mt-0.5 font-bold ${service.accent}`}
                        >
                          ✓
                        </span>
                        <span>{feature}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-7">
                  {service.available ? (
                    <Link
                      href={service.href}
                      className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-primary px-6 py-3.5 text-sm font-semibold text-primary-foreground transition-all hover:-translate-y-0.5 hover:shadow-lg hover:shadow-primary/20"
                    >
                      {service.button}
                      <span aria-hidden="true">→</span>
                    </Link>
                  ) : (
                    <span className="inline-flex w-full items-center justify-center rounded-full border border-border bg-muted/50 px-6 py-3.5 text-sm font-semibold text-muted-foreground">
                      {service.button}
                    </span>
                  )}
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section className="bg-accent/40 py-20 sm:py-24">
        <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
          <div className="mx-auto mb-14 max-w-2xl text-center">
            <span className="inline-flex rounded-full border border-primary/20 bg-background px-4 py-2 text-sm font-medium text-primary">
              Getting Started
            </span>

            <h2 className="mt-5 text-3xl font-bold text-foreground sm:text-4xl">
              Your Journey Starts
              <span className="block text-primary">With Three Steps</span>
            </h2>

            <p className="mt-5 leading-8 text-muted-foreground">
              Getting started with Smart Mamma is simple.
              Explore the platform and discover what it offers.
            </p>
          </div>

          <div className="grid gap-8 md:grid-cols-3">
            {steps.map((step) => (
              <div
                key={step.number}
                className="rounded-3xl border border-border bg-card p-8 text-center shadow-sm transition-all hover:-translate-y-1 hover:shadow-lg"
              >
                <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-primary text-lg font-bold text-primary-foreground">
                  {step.number}
                </div>

                <h3 className="mt-6 text-xl font-bold text-foreground">
                  {step.title}
                </h3>

                <p className="mt-3 text-sm leading-7 text-muted-foreground">
                  {step.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="bg-background px-5 py-20 sm:px-8 sm:py-24">
        <div className="relative mx-auto max-w-7xl overflow-hidden rounded-[2rem] bg-gradient-to-br from-rose-100 via-orange-50 to-purple-100 px-6 py-16 text-center sm:px-12 lg:py-20">
          <div className="pointer-events-none absolute -right-20 -top-20 h-64 w-64 rounded-full bg-purple-300/40 blur-3xl" />
          <div className="pointer-events-none absolute -bottom-20 -left-20 h-64 w-64 rounded-full bg-rose-300/40 blur-3xl" />

          <div className="relative mx-auto max-w-3xl">
            <h2 className="text-3xl font-bold leading-tight text-foreground sm:text-4xl lg:text-5xl">
              Start Exploring
              <span className="block text-primary">Smart Mamma Today</span>
            </h2>

            <p className="mx-auto mt-5 max-w-xl leading-8 text-foreground/70">
              Take the next step toward a more informed wellness
              journey with helpful tools, learning resources,
              and specialist connections.
            </p>

            <div className="mt-8 flex flex-col justify-center gap-4 sm:flex-row">
              <Link
                href="/login"
                className="inline-flex items-center justify-center gap-2 rounded-full bg-primary px-8 py-4 text-sm font-semibold text-primary-foreground shadow-lg shadow-primary/20 transition-all hover:-translate-y-1"
              >
                Get Started
                <span aria-hidden="true">→</span>
              </Link>

              <Link
                href="/sessions"
                className="inline-flex items-center justify-center rounded-full border border-primary/20 bg-white/70 px-8 py-4 text-sm font-semibold text-foreground transition-colors hover:bg-white"
              >
                Explore Sessions
              </Link>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
