
import Link from "next/link";

const features = [
  {
    number: "01",
    icon: "🌸",
    title: "Period Tracking",
    description:
      "Understand your menstrual cycle, track daily symptoms, monitor your period history, and explore personalized cycle insights.",
    highlights: [
      "Menstrual cycle calendar",
      "Daily symptom tracking",
      "Cycle predictions & insights",
    ],
    href: "/services",
    linkText: "Explore Period Tracking",
    color: "bg-rose-50",
    iconBg: "bg-rose-100",
    accent: "text-rose-600",
  },
  {
    number: "02",
    icon: "🌿",
    title: "PCOS & Thyroid Tracking",
    description:
      "Keep your health information organized and build awareness of your daily wellness habits with helpful educational resources.",
    highlights: [
      "Health information tracking",
      "Lifestyle & wellness habits",
      "Educational resources",
    ],
    href: "/services",
    linkText: "Explore Health Tracking",
    color: "bg-purple-50",
    iconBg: "bg-purple-100",
    accent: "text-purple-700",
  },
  {
    number: "03",
    icon: "👩‍⚕️",
    title: "Specialist Consultation",
    description:
      "Connect with available specialists, explore their schedules, and book a consultation through Smart Mamma.",
    highlights: [
      "Explore specialist profiles",
      "Check available schedules",
      "Book paid consultations",
    ],
    href: "/specialists",
    linkText: "Find a Specialist",
    color: "bg-orange-50",
    iconBg: "bg-orange-100",
    accent: "text-orange-700",
  },
  {
    number: "04",
    icon: "🎥",
    title: "General Sessions",
    description:
      "Discover educational video sessions created by specialists to learn more about health, wellness, and motherhood.",
    highlights: [
      "Specialist-led video sessions",
      "Educational content",
      "Learn at your own pace",
    ],
    href: "/sessions",
    linkText: "Explore Sessions",
    color: "bg-emerald-50",
    iconBg: "bg-emerald-100",
    accent: "text-emerald-700",
  },
];

export default function FeaturesSection() {
  return (
    <section
      id="services"
      className="relative overflow-hidden bg-background py-20 sm:py-24 lg:py-28"
    >
      {/* Decorative Background */}
      <div className="pointer-events-none absolute -left-32 top-20 h-72 w-72 rounded-full bg-primary/5 blur-3xl" />

      <div className="pointer-events-none absolute -right-32 bottom-10 h-72 w-72 rounded-full bg-purple-200/20 blur-3xl" />

      <div className="relative mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">

        {/* Section Heading */}
        <div className="mx-auto mb-14 max-w-2xl text-center">
          <span className="inline-flex rounded-full border border-primary/20 bg-accent px-4 py-2 text-sm font-medium text-primary">
            What We Offer
          </span>

          <h2 className="mt-5 text-3xl font-bold tracking-tight text-foreground sm:text-4xl lg:text-5xl">
            Everything You Need for Your
            <span className="block text-primary">
              Wellness Journey
            </span>
          </h2>

          <p className="mt-5 text-base leading-8 text-muted-foreground sm:text-lg">
            From understanding your menstrual cycle to connecting
            with specialists and exploring educational sessions,
            Smart Mamma supports you with useful tools and resources.
          </p>
        </div>

        {/* Feature Cards */}
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {features.map((feature) => (
            <article
              key={feature.number}
              className="group flex h-full flex-col rounded-3xl border border-border bg-card p-6 shadow-sm transition-all duration-300 hover:-translate-y-2 hover:border-primary/30 hover:shadow-xl"
            >
              {/* Card Header */}
              <div className="flex items-center justify-between">
                <div
                  className={`flex h-16 w-16 items-center justify-center rounded-2xl ${feature.color} text-3xl transition-transform duration-300 group-hover:scale-110`}
                >
                  {feature.icon}
                </div>

                <span className="text-sm font-semibold text-muted-foreground/50">
                  {feature.number}
                </span>
              </div>

              {/* Card Content */}
              <div className="mt-7">
                <h3 className="text-xl font-bold leading-snug text-foreground">
                  {feature.title}
                </h3>

                <p className="mt-3 text-sm leading-7 text-muted-foreground">
                  {feature.description}
                </p>
              </div>

              {/* Feature List */}
              <ul className="mt-6 flex-1 space-y-3">
                {feature.highlights.map((item) => (
                  <li
                    key={item}
                    className="flex items-start gap-2 text-sm text-foreground/80"
                  >
                    <span className={`mt-0.5 font-bold ${feature.accent}`}>
                      ✓
                    </span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>

              {/* Card Link */}
              <div className="mt-8 border-t border-border pt-5">
                <Link
                  href={feature.href}
                  className={`inline-flex items-center gap-2 text-sm font-semibold ${feature.accent} transition-all duration-200 group-hover:gap-3`}
                >
                  {feature.linkText}
                  <span aria-hidden="true">→</span>
                </Link>
              </div>
            </article>
          ))}
        </div>

        {/* Bottom Message */}
        <div className="mt-14 text-center">
          <p className="text-sm text-muted-foreground">
            Your health journey deserves attention, understanding, and care.
          </p>
        </div>
      </div>
    </section>
  );
}
