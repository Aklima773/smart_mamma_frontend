
import Link from "next/link";

const highlights = [
  {
    number: "01",
    title: "Understand Your Health",
    description:
      "Keep track of your menstrual cycle and become more aware of your personal health patterns.",
  },
  {
    number: "02",
    title: "Learn and Grow",
    description:
      "Explore educational resources and specialist-led sessions to support your wellness journey.",
  },
  {
    number: "03",
    title: "Connect with Specialists",
    description:
      "Discover specialist profiles and available consultation schedules through one platform.",
  },
];

export default function AboutSection() {
  return (
    <section
      id="about"
      className="relative overflow-hidden bg-background py-20 sm:py-24 lg:py-28"
    >
      {/* Background decorations */}
      <div className="pointer-events-none absolute -left-32 top-20 h-72 w-72 rounded-full bg-rose-200/20 blur-3xl" />
      <div className="pointer-events-none absolute -right-32 bottom-10 h-72 w-72 rounded-full bg-purple-200/20 blur-3xl" />

      <div className="relative mx-auto grid max-w-7xl items-center gap-14 px-5 sm:px-8 lg:grid-cols-2 lg:gap-20 lg:px-12">
        {/* Left Content */}
        <div>
          <span className="inline-flex rounded-full border border-primary/20 bg-accent px-4 py-2 text-sm font-medium text-primary">
            About Smart Mamma
          </span>

          <h2 className="mt-6 text-3xl font-bold leading-tight tracking-tight text-foreground sm:text-4xl lg:text-5xl">
            A Smarter Way to
            <span className="block text-primary">
              Understand Your Wellness
            </span>
          </h2>

          <p className="mt-6 text-base leading-8 text-muted-foreground sm:text-lg">
            Smart Mamma is a digital platform designed to make health
            information, personal tracking, and educational resources
            more accessible in one place.
          </p>

          <p className="mt-4 text-base leading-8 text-muted-foreground">
            From menstrual cycle tracking to specialist consultations
            and educational video sessions, our goal is to help women
            stay informed and make more confident decisions about
            their wellness journey.
          </p>

          <Link
            href="/about-us"
            className="mt-8 inline-flex items-center gap-3 rounded-full bg-primary px-7 py-3.5 text-sm font-semibold text-primary-foreground shadow-lg shadow-primary/20 transition-all duration-300 hover:-translate-y-1 hover:shadow-xl"
          >
            Learn More About Us
            <span aria-hidden="true">→</span>
          </Link>
        </div>

        {/* Right Content */}
        <div className="relative">
          <div className="absolute -right-5 -top-5 h-40 w-40 rounded-full bg-purple-200/50 blur-3xl" />
          <div className="absolute -bottom-5 -left-5 h-40 w-40 rounded-full bg-rose-200/60 blur-3xl" />

          <div className="relative rounded-[2rem] border border-border bg-card p-6 shadow-xl shadow-primary/5 sm:p-9">
            <div className="mb-8">
              <span className="text-sm font-semibold uppercase tracking-[0.2em] text-primary">
                Our Purpose
              </span>

              <h3 className="mt-3 text-2xl font-bold text-foreground sm:text-3xl">
                Supporting Every Step of Your Journey
              </h3>

              <p className="mt-3 leading-7 text-muted-foreground">
                Bringing useful tools, learning opportunities, and
                connections together in one supportive digital space.
              </p>
            </div>

            <div className="space-y-6">
              {highlights.map((item) => (
                <div key={item.number} className="flex gap-4">
                  <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-accent text-sm font-bold text-primary">
                    {item.number}
                  </div>

                  <div>
                    <h4 className="font-semibold text-foreground">
                      {item.title}
                    </h4>
                    <p className="mt-1 text-sm leading-6 text-muted-foreground">
                      {item.description}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
