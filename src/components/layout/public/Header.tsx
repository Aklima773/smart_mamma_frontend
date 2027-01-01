
"use client";

import { useState } from "react";
import { useQueryClient } from "@tanstack/react-query";
import Link from "next/link";
import Logo from "@/assets/svg/Logo";
import { Button } from "@/components/ui/button";
import { toast } from "@/components/ui/toast";
import { useGetMe, useLogout } from "@/hooks";
import type { UserRole } from "@/types";

export default function Header() {
  const [menuOpen, setMenuOpen] = useState(false);

  const routes = [
    { name: "Home", url: "/" },
    { name: "About Us", url: "/about-us" },
    { name: "Our Services", url: "/services" },
    { name: "General Sessions", url: "/sessions" },
    { name: "Apply As a Specialist", url: "/apply" },
  ];

  const dashboardRoute: Record<UserRole, string> = {
    SUPER_ADMIN: "/admin",
    ADMIN: "/admin",
    SPECIALIST: "/specialist",
    USER: "/dashboard",
    CONTENT_WRITER: "/content-writer",
  };

  const { data, isLoading } = useGetMe();
  const { mutate: logout } = useLogout();
  const queryClient = useQueryClient();

  const userRole = data?.data?.role as UserRole | undefined;

  const handleLogout = () => {
    logout(undefined, {
      onSuccess: () => {
        toast.add({
          title: "Tata",
          description: "Logged out successfully",
          type: "success",
        });

        queryClient.removeQueries({ queryKey: ["user"] });
        setMenuOpen(false);
      },
      onError: () => {
        toast.add({
          title: "Logout failed",
          description: "Something Went Wrong",
          type: "error",
        });
      },
    });
  };

  const closeMenu = () => setMenuOpen(false);

  return (
    <header className="sticky top-0 z-50 w-full border-b border-border bg-background">
      <div className="mx-auto flex min-h-[88px] max-w-[1440px] items-center justify-between px-5 sm:px-8 lg:px-12">

        {/* Logo */}
        <Link
          href="/"
          onClick={closeMenu}
          className="flex shrink-0 items-center gap-2"
        >
          <Logo />
          <span className="text-xl font-semibold tracking-wide text-primary sm:text-2xl">
            Smart Mamma
          </span>
        </Link>

        {/* Desktop Navigation */}
        <nav className="hidden items-center gap-5 xl:flex 2xl:gap-8">
          {routes.map((route) => (
            <Link
              key={route.url}
              href={route.url}
              className="whitespace-nowrap text-sm font-medium text-foreground/80 transition-colors hover:text-primary"
            >
              {route.name}
            </Link>
          ))}

          {userRole && (
            <Link
              href={dashboardRoute[userRole]}
              className="whitespace-nowrap text-sm font-medium text-foreground/80 transition-colors hover:text-primary"
            >
              Dashboard
            </Link>
          )}
        </nav>

        {/* Desktop Actions */}
        <div className="hidden shrink-0 items-center gap-3 xl:flex">
          <Link
            href="/specialists"
            className="whitespace-nowrap rounded-lg bg-primary px-6 py-3 text-sm font-semibold text-primary-foreground shadow-sm transition-all hover:bg-primary/90 hover:shadow-md"
          >
            Book a Consultation
          </Link>

          {!isLoading && !data && (
            <Button
              variant="outline"
              render={<Link href="/login" />}
              nativeButton={false}
            >
              Login
            </Button>
          )}

          {!isLoading && data && (
            <Button onClick={handleLogout} variant="outline">
              Logout
            </Button>
          )}
        </div>

        {/* Mobile Menu Button */}
        <button
          type="button"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label={menuOpen ? "Close menu" : "Open menu"}
          aria-expanded={menuOpen}
          className="flex h-10 w-10 items-center justify-center rounded-lg border border-border text-primary transition hover:bg-accent xl:hidden"
        >
          {menuOpen ? (
            <span className="text-2xl leading-none">&times;</span>
          ) : (
            <span className="text-2xl leading-none">&#9776;</span>
          )}
        </button>
      </div>

      {/* Mobile Navigation */}
      {menuOpen && (
        <div className="border-t border-border bg-background px-5 pb-6 pt-3 xl:hidden">
          <nav className="flex flex-col">
            {routes.map((route) => (
              <Link
                key={route.url}
                href={route.url}
                onClick={closeMenu}
                className="border-b border-border py-3 text-sm font-medium text-foreground/80 transition-colors hover:text-primary"
              >
                {route.name}
              </Link>
            ))}

            {userRole && (
              <Link
                href={dashboardRoute[userRole]}
                onClick={closeMenu}
                className="border-b border-border py-3 text-sm font-medium text-foreground/80 hover:text-primary"
              >
                Dashboard
              </Link>
            )}

            <Link
              href="/specialists"
              onClick={closeMenu}
              className="mt-5 rounded-lg bg-primary px-5 py-3 text-center text-sm font-semibold text-primary-foreground transition hover:bg-primary/90"
            >
              Book a Consultation
            </Link>

            {!isLoading && !data && (
              <Link
                href="/login"
                onClick={closeMenu}
                className="mt-3 rounded-lg border border-border px-5 py-3 text-center text-sm font-semibold text-foreground transition hover:bg-accent"
              >
                Login
              </Link>
            )}

            {!isLoading && data && (
              <Button
                onClick={handleLogout}
                variant="outline"
                className="mt-3 w-full"
              >
                Logout
              </Button>
            )}
          </nav>
        </div>
      )}
    </header>
  );
}
