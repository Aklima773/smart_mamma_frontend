
import Logo from "@/assets/svg/Logo";
import Link from "next/link";


const quickLinks = [
  { label: "Home", href: "/" },
  { label: "About Us", href: "/about-us" },
  { label: "Services", href: "/services" },
  { label: "Specialists", href: "/specialists" },
  { label: "General Sessions", href: "/sessions" },
];

const serviceLinks = [
  { label: "Period Tracking", href: "/services" },
  { label: "PCOS & Thyroid Tracking", href: "/services" },
  { label: "Specialist Consultation", href: "/specialists" },
  { label: "Educational Sessions", href: "/sessions" },
];

export default function FooterSection() {
  return (
    <footer className="relative overflow-hidden border-t border-border bg-card">
      <div className="pointer-events-none absolute -right-32 -top-32 h-72 w-72 rounded-full bg-purple-200/20 blur-3xl" />
      <div className="pointer-events-none absolute -bottom-32 -left-32 h-72 w-72 rounded-full bg-rose-200/20 blur-3xl" />

      <div className="relative mx-auto max-w-7xl px-5 pb-8 pt-16 sm:px-8 lg:px-12">
        <div className="grid gap-12 md:grid-cols-2 lg:grid-cols-4">
          {/* Brand */}
          <div className="lg:col-span-1">
            <Link href="/" className="inline-flex">
              <Logo /> 

            </Link>
            

            <p className="mt-5 max-w-xs text-sm leading-7 text-muted-foreground">
              Smart Mamma brings personal tracking tools, educational
              resources, and specialist connections together to support
              a more informed wellness journey.
            </p>

            <div className="mt-6 flex items-center gap-3">
              <Link
                href="/about-us"
                aria-label="Learn about Smart Mamma"
                className="flex h-10 w-10 items-center justify-center rounded-full border border-border text-primary transition-colors hover:border-primary hover:bg-accent"
              >
                <span aria-hidden="true">♡</span>
              </Link>

              <Link
                href="/sessions"
                aria-label="Explore educational sessions"
                className="flex h-10 w-10 items-center justify-center rounded-full border border-border text-primary transition-colors hover:border-primary hover:bg-accent"
              >
                <span aria-hidden="true">▶</span>
              </Link>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-base font-bold text-foreground">
              Quick Links
            </h3>

            <ul className="mt-6 space-y-4">
              {quickLinks.map((link) => (
                <li key={link.label}>
                  <Link
                    href={link.href}
                    className="text-sm text-muted-foreground transition-colors hover:text-primary"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Services */}
          <div>
            <h3 className="text-base font-bold text-foreground">
              Our Services
            </h3>

            <ul className="mt-6 space-y-4">
              {serviceLinks.map((link) => (
                <li key={link.label}>
                  <Link
                    href={link.href}
                    className="text-sm text-muted-foreground transition-colors hover:text-primary"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="text-base font-bold text-foreground">
              Get in Touch
            </h3>

            <p className="mt-6 text-sm leading-7 text-muted-foreground">
              Have questions or need assistance? Visit our platform
              to learn more about Smart Mamma.
            </p>

            <Link
              href="/about-us"
              className="mt-5 inline-flex items-center gap-2 text-sm font-semibold text-primary hover:gap-3"
            >
              Contact Us
              <span aria-hidden="true">→</span>
            </Link>
          </div>
        </div>

        {/* Bottom Footer */}
        <div className="mt-14 flex flex-col gap-5 border-t border-border pt-7 sm:flex-row sm:items-center sm:justify-between">
          <p className="text-center text-xs text-muted-foreground sm:text-left">
            © {new Date().getFullYear()} Smart Mamma. All rights reserved.
          </p>

          <div className="flex flex-wrap items-center justify-center gap-5">
            <Link
              href="/privacy-policy"
              className="text-xs text-muted-foreground transition-colors hover:text-primary"
            >
              Privacy Policy
            </Link>

            <Link
              href="/terms-and-conditions"
              className="text-xs text-muted-foreground transition-colors hover:text-primary"
            >
              Terms & Conditions
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
