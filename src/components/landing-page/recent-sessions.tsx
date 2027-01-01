
import Link from "next/link";

const sessions = [
  {
    id: "1",
    category: "Women's Wellness",
    title: "Understanding Your Health and Wellness",
    description:
      "Explore helpful educational information to become more aware of your health and everyday wellness.",
    thumbnail: "/images/sessions/session-1.jpg",
    duration: "Educational Session",
  },
  {
    id: "2",
    category: "Healthy Lifestyle",
    title: "Building Healthy Everyday Habits",
    description:
      "Learn about everyday lifestyle habits and practical ways to support your overall well-being.",
    thumbnail: "/images/sessions/session-2.jpg",
    duration: "Educational Session",
  },
  {
    id: "3",
    category: "Motherhood",
    title: "Learning and Growing Through Motherhood",
    description:
      "Discover educational resources and guidance for different stages of the motherhood journey.",
    thumbnail: "/images/sessions/session-3.jpg",
    duration: "Educational Session",
  },
];

export default function RecentSessionsSection() {
  return (
    <section className="relative overflow-hidden bg-background py-20 sm:py-24 lg:py-28">
      <div className="pointer-events-none absolute -left-32 top-20 h-72 w-72 rounded-full bg-rose-200/20 blur-3xl" />
      <div className="pointer-events-none absolute -right-32 bottom-10 h-72 w-72 rounded-full bg-purple-200/20 blur-3xl" />

      <div className="relative mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
        {/* Section Heading */}
        <div className="mb-14 flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div className="max-w-2xl">
            <span className="inline-flex rounded-full border border-primary/20 bg-accent px-4 py-2 text-sm font-medium text-primary">
              Learn With Smart Mamma
            </span>

            <h2 className="mt-5 text-3xl font-bold tracking-tight text-foreground sm:text-4xl lg:text-5xl">
              Explore Our Latest
              <span className="block text-primary">
                Educational Sessions
              </span>
            </h2>

            <p className="mt-5 text-base leading-8 text-muted-foreground sm:text-lg">
              Discover educational video sessions created by specialists
              to help you learn about health, wellness, and motherhood.
            </p>
          </div>

          <Link
            href="/sessions"
            className="inline-flex w-fit items-center gap-2 rounded-full border border-border bg-card px-6 py-3 text-sm font-semibold text-foreground transition-all hover:border-primary hover:text-primary"
          >
            View All Sessions
            <span aria-hidden="true">→</span>
          </Link>
        </div>

        {/* Session Cards */}
        <div className="grid gap-7 sm:grid-cols-2 lg:grid-cols-3">
          {sessions.map((session) => (
            <article
              key={session.id}
              className="group overflow-hidden rounded-3xl border border-border bg-card shadow-sm transition-all duration-300 hover:-translate-y-2 hover:shadow-xl"
            >
              {/* Thumbnail */}
              <div className="relative aspect-[16/10] overflow-hidden bg-accent">
                <div className="absolute inset-0 flex items-center justify-center bg-gradient-to-br from-rose-200 via-pink-100 to-purple-200">
                  <div className="flex h-16 w-16 items-center justify-center rounded-full border border-white/70 bg-white/80 text-2xl text-primary shadow-lg transition-transform duration-300 group-hover:scale-110">
                    ▶
                  </div>
                </div>

                <span className="absolute left-4 top-4 rounded-full bg-white/90 px-3 py-1.5 text-xs font-semibold text-primary">
                  {session.category}
                </span>
              </div>

              {/* Card Content */}
              <div className="p-6">
                <p className="text-xs font-medium text-muted-foreground">
                  {session.duration}
                </p>

                <h3 className="mt-3 text-xl font-bold leading-snug text-foreground">
                  {session.title}
                </h3>

                <p className="mt-3 text-sm leading-7 text-muted-foreground">
                  {session.description}
                </p>

                <div className="mt-6 border-t border-border pt-5">
                  <Link
                    href="/sessions"
                    className="inline-flex items-center gap-2 text-sm font-semibold text-primary transition-all group-hover:gap-3"
                  >
                    Explore Session
                    <span aria-hidden="true">→</span>
                  </Link>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
