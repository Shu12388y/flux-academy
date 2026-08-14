import React from "react";
import Link from "next/link";
import { Show, SignInButton, SignUpButton, UserButton } from "@clerk/nextjs";

function Header() {
  return (
    <nav className="sticky top-0 z-50 border-b border-border/60 bg-white/80 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-6">
        <div className="flex items-center gap-8">
          <Link
            href="/"
            className="font-display text-xl font-extrabold tracking-tight text-blue-700"
          >
            FLUX
            <span className="text-foreground">ACADEMY</span>
          </Link>

          <div className="hidden gap-6 md:flex">
            <Link
              href="/blogs"
              className="text-sm font-medium text-muted-foreground transition-colors hover:text-primary"
            >
              Blogs
            </Link>

            <a
              href="#features"
              className="text-sm font-medium text-muted-foreground transition-colors hover:text-primary"
            >
              Features
            </a>

            <a
              href="#"
              className="text-sm font-medium text-muted-foreground transition-colors hover:text-primary"
            >
              Resources
            </a>

            <a
              href="#"
              className="text-sm font-medium text-muted-foreground transition-colors hover:text-primary"
            >
              Enterprise
            </a>
          </div>
        </div>

        <Show when="signed-out">
          <div className="flex items-center gap-4">
            <SignInButton />

            <SignUpButton>
              <button className="rounded-full bg-blue-700 px-5 py-2.5 text-sm font-semibold text-primary-foreground shadow-lg shadow-primary/20 transition-transform active:scale-95">
                Start Learning
              </button>
            </SignUpButton>
          </div>
        </Show>
        <Show when="signed-in">
          <UserButton />
        </Show>
      </div>
    </nav>
  );
}

export default Header;
