import React from "react";

function Footer() {
  return (
    <footer className="border-t border-border py-12">
      <div className="mx-auto max-w-7xl px-6">
        <div className="flex flex-col justify-between gap-8 md:flex-row md:items-center">
          <p className="text-sm text-muted-foreground">
            &copy; {new Date().getFullYear()} FluxAcademy. Built for the modern
            practitioner.
          </p>

          <div className="flex gap-8">
            <a
              href="#"
              className="text-xs font-medium uppercase tracking-widest text-muted-foreground transition-colors hover:text-foreground"
            >
              Privacy
            </a>

            <a
              href="#"
              className="text-xs font-medium uppercase tracking-widest text-muted-foreground transition-colors hover:text-foreground"
            >
              Terms
            </a>

            <a
              href="#"
              className="text-xs font-medium uppercase tracking-widest text-muted-foreground transition-colors hover:text-foreground"
            >
              Contact
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
