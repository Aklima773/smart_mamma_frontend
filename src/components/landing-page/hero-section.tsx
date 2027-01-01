
import Link from "next/link";

export default function HeroSection() {
  return (
    <section
      id="home"
      className="relative overflow-hidden bg-background"
    >
      <div className="mx-auto grid max-w-7xl items-center gap-12 px-5 py-20 md:grid-cols-2 lg:px-8 lg:py-28">

        {/* Left Content */}
        <div className="relative z-10">
          <span className="mb-6 inline-flex items-center rounded-full border border-primary/20 bg-accent px-4 py-2 text-sm font-medium text-primary">
            ♥ Your Health, Your Journey
          </span>

          <h1 className="max-w-xl text-4xl font-bold leading-tight tracking-tight text-foreground sm:text-5xl lg:text-6xl">
            Your Journey to a
            <span className="block text-primary">
              Healthier, Happier
            </span>
            Motherhood.
          </h1>

          <p className="mt-6 max-w-lg text-base leading-8 text-muted-foreground md:text-lg">
            Discover a smarter way to care for your wellness.
            Track your health, connect with specialists, and
            explore educational resources throughout your
            motherhood journey.
          </p>

          {/* Action Buttons */}
          <div className="mt-9 flex flex-wrap gap-4">
            <Link
              href="#services"
              className="rounded-full bg-primary px-7 py-3.5 text-sm font-semibold text-primary-foreground shadow-lg transition duration-300 hover:-translate-y-1 hover:bg-primary/90 hover:shadow-xl"
            >
              Explore Our Services →
            </Link>

            <Link
              href="#about"
              className="rounded-full border border-border bg-card px-7 py-3.5 text-sm font-semibold text-foreground transition duration-300 hover:border-primary hover:text-primary"
            >
              Discover Smart Mamma
            </Link>
          </div>

          {/* Highlights */}
          <div className="mt-12 flex flex-wrap gap-8 border-t border-border pt-7">
            <div>
              <p className="text-xl font-bold text-foreground">
                Health
              </p>
              <p className="mt-1 text-xs text-muted-foreground">
                Tracking & Wellness
              </p>
            </div>

            <div>
              <p className="text-xl font-bold text-foreground">
                Expert
              </p>
              <p className="mt-1 text-xs text-muted-foreground">
                Guided Sessions
              </p>
            </div>

            <div>
              <p className="text-xl font-bold text-foreground">
                Care
              </p>
              <p className="mt-1 text-xs text-muted-foreground">
                Every Step
              </p>
            </div>
          </div>
        </div>

        {/* Right Visual - Original Rose/Pink/Purple Gradient */}
        <div className="relative mx-auto w-full max-w-xl">
          {/* Decorative Background */}
          <div className="absolute -right-5 -top-5 h-40 w-40 rounded-full bg-purple-200/60 blur-3xl" />

          <div className="absolute -bottom-8 -left-8 h-48 w-48 rounded-full bg-rose-200/70 blur-3xl" />

          {/* Gradient Container */}
          <div className="relative flex min-h-[400px] items-center justify-center overflow-hidden rounded-[2rem] border border-white bg-gradient-to-br from-rose-200 via-pink-100 to-purple-200 p-8 shadow-2xl shadow-rose-100 md:min-h-[500px]">

            {/* Decorative Circles */}
            <div className="absolute left-8 top-8 h-20 w-20 rounded-full border border-white/60" />

            <div className="absolute bottom-10 right-8 h-32 w-32 rounded-full border border-white/50" />

            {/* Main Card */}
            <div className="relative max-w-sm rounded-3xl border border-white/70 bg-white/75 p-8 text-center shadow-xl backdrop-blur-md">

              <div className="mx-auto mb-5 flex h-20 w-20 items-center justify-center rounded-full bg-rose-100 text-4xl">
                🌸
              </div>

              <h2 className="text-2xl font-bold text-[#554b46]">
                Care Begins With You
              </h2>

              <p className="mt-3 text-sm leading-7 text-[#75665f]">
                Understand your health, build healthy habits,
                and make informed wellness decisions.
              </p>

              {/* Decorative Indicators */}
              <div className="mt-6 flex justify-center gap-2">
                <span className="h-2 w-8 rounded-full bg-rose-500" />

                <span className="h-2 w-2 rounded-full bg-purple-300" />

                <span className="h-2 w-2 rounded-full bg-rose-200" />
              </div>
            </div>
          </div>
        </div>

      </div>
    </section>
  );
}
