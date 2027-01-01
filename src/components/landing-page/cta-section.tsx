
import Link from "next/link";

export default function CTASection() {
  return (
    <section className="relative overflow-hidden bg-background px-5 py-20 sm:px-8 sm:py-24 lg:py-28">
      <div className="relative mx-auto max-w-7xl overflow-hidden rounded-[2rem] bg-gradient-to-br from-rose-100 via-orange-50 to-purple-100 px-6 py-16 shadow-xl shadow-primary/5 sm:px-12 lg:px-20 lg:py-20">
        {/* Decorative backgrounds */}
        <div className="pointer-events-none absolute -right-20 -top-20 h-72 w-72 rounded-full bg-purple-300/40 blur-3xl" />
        <div className="pointer-events-none absolute -bottom-24 -left-20 h-72 w-72 rounded-full bg-rose-300/40 blur-3xl" />

        <div className="relative mx-auto max-w-3xl text-center">
          <span className="inline-flex rounded-full border border-primary/20 bg-white/70 px-4 py-2 text-sm font-semibold text-primary backdrop-blur-sm">
            Your Journey Starts Here
          </span>

          <h2 className="mt-6 text-3xl font-bold leading-tight tracking-tight text-foreground sm:text-4xl lg:text-5xl">
            Take a Positive Step
            <span className="block text-primary">
              Towards Understanding Your Health
            </span>
          </h2>

          <p className="mx-auto mt-6 max-w-2xl text-base leading-8 text-foreground/70 sm:text-lg">
            Explore personal tracking tools, discover educational
            sessions, and connect with specialists through Smart Mamma.
            Start exploring a more informed wellness journey today.
          </p>

          <div className="mt-9 flex flex-col items-center justify-center gap-4 sm:flex-row">
            <Link
              href="/register"
              className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-primary px-8 py-4 text-sm font-semibold text-primary-foreground shadow-lg shadow-primary/20 transition-all duration-300 hover:-translate-y-1 hover:shadow-xl sm:w-auto"
            >
              Join Smart Mamma
              <span aria-hidden="true">→</span>
            </Link>

            <Link
              href="/services"
              className="inline-flex w-full items-center justify-center rounded-full border border-primary/20 bg-white/70 px-8 py-4 text-sm font-semibold text-foreground transition-all duration-300 hover:border-primary hover:bg-white sm:w-auto"
            >
              Explore Our Services
            </Link>
          </div>

          <p className="mt-7 text-sm text-foreground/60">
            One platform. Helpful tools. A more informed journey.
          </p>
        </div>
      </div>
    </section>
  );
}
