import { ArrowRight, Brain, Code2, Layers } from "lucide-react";

export default function HomePage() {
  return (
    <div className="min-h-screen bg-surface font-sans text-foreground">
      <main>
        {/* Hero Section */}
        <header className="relative overflow-hidden pb-24 pt-16">
          <div className="mx-auto max-w-7xl px-6">
            <div className="grid gap-12 lg:grid-cols-2 lg:items-center">
              {/* Hero Content */}
              <div>
                <div className="mb-6 inline-flex items-center gap-2 rounded-full bg-blue-600 px-3 py-1 text-xs font-bold uppercase tracking-wide text-white">
                  <span className="relative flex h-2 w-2">
                    <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-blue-300 opacity-75" />
                    <span className="relative inline-flex h-2 w-2 rounded-full bg-blue-400" />
                  </span>

                  Live 2.0 Curriculum Now Active
                </div>

                <h1 className="font-display text-5xl font-extrabold leading-[1.1] tracking-tight text-foreground md:text-6xl lg:text-7xl">
                  Precision engineered{" "}
                  <span className="text-blue-700">tech education.</span>
                </h1>

                <p className="mt-6 max-w-lg text-lg leading-relaxed text-muted-foreground">
                  Move beyond basic tutorials. Master full-stack systems,
                  distributed architecture, and AI integration through
                  structured, industry-mapped pathways.
                </p>

                <div className="mt-10 flex flex-wrap items-center gap-4">
                  <button className="rounded-xl bg-blue-700 px-8 py-4 font-bold text-background transition-all hover:bg-foreground/90">
                    Explore Pathshala
                  </button>

                  <div className="flex items-center gap-3">
                    <div className="flex -space-x-2">
                      <div className="h-10 w-10 rounded-full border-2 border-white bg-slate-200" />
                      <div className="h-10 w-10 rounded-full border-2 border-white bg-slate-300" />
                      <div className="h-10 w-10 rounded-full border-2 border-white bg-slate-400" />
                    </div>

                    <span className="text-sm font-medium text-muted-foreground">
                      <span className="font-bold text-foreground">12k+</span>{" "}
                      students online
                    </span>
                  </div>
                </div>
              </div>

              {/* Hero Image */}
              <div className="relative">
                <img
                  src="https://images.pexels.com/photos/31115182/pexels-photo-31115182.jpeg"
                  alt="Interactive learning dashboard showing code progress and data visualization"
                  width={1200}
                  height={1008}
                  className="aspect-[6/5] w-full rounded-2xl bg-white object-cover shadow-2xl outline outline-1 -outline-offset-1 outline-black/5"
                />

                <div className="absolute -bottom-6 -right-6 h-32 w-32 rounded-full bg-accent/20 blur-3xl" />

                <div className="absolute -left-6 -top-6 h-32 w-32 rounded-full bg-primary/20 blur-3xl" />
              </div>
            </div>
          </div>
        </header>

        {/* Key Learning Tracks */}
        <section id="courses" className="bg-white py-24">
          <div className="mx-auto max-w-7xl px-6">
            <div className="mb-16 flex flex-col items-end justify-between gap-6 md:flex-row">
              <div className="max-w-2xl">
                <h2 className="font-display text-3xl font-extrabold text-foreground">
                  Industry Standard Tracks
                </h2>

                <p className="mt-2 text-muted-foreground">
                  Structured learning paths designed by engineers from top tech
                  companies and high-growth startups.
                </p>
              </div>

              <button className="group flex items-center gap-2 font-semibold text-primary">
                View all 42 courses

                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
              </button>
            </div>

            <div className="grid gap-8 md:grid-cols-3">
              {/* Full Stack */}
              <div className="group relative flex flex-col overflow-hidden rounded-2xl border border-border bg-muted/50 p-6 transition-all hover:border-primary/20 hover:bg-white hover:shadow-xl">
                <div className="mb-6 flex h-12 w-12 items-center justify-center rounded-xl bg-primary/10 text-primary">
                  <Code2 className="h-6 w-6" />
                </div>

                <h3 className="font-display text-xl font-bold text-foreground">
                  Full-Stack Mastery
                </h3>

                <p className="mt-3 flex-grow text-sm leading-relaxed text-muted-foreground">
                  From database normalization to frontend micro-services.
                  Master Next.js, Go, and PostgreSQL.
                </p>

                <div className="mt-6 flex items-center justify-between border-t border-border pt-4">
                  <span className="text-xs font-bold text-muted-foreground">
                    24 MODULES
                  </span>

                  <span className="rounded-lg bg-primary/5 px-2 py-1 text-xs font-bold text-primary">
                    ENROLL NOW
                  </span>
                </div>
              </div>

              {/* System Design */}
              <div className="group relative flex flex-col overflow-hidden rounded-2xl border border-border bg-muted/50 p-6 transition-all hover:border-accent/20 hover:bg-white hover:shadow-xl">
                <div className="mb-6 flex h-12 w-12 items-center justify-center rounded-xl bg-accent/10 text-accent">
                  <Layers className="h-6 w-6" />
                </div>

                <h3 className="font-display text-xl font-bold text-foreground">
                  System Design Pro
                </h3>

                <p className="mt-3 flex-grow text-sm leading-relaxed text-muted-foreground">
                  Learn to scale applications for millions. Caching strategies,
                  load balancing, and CAP theorem.
                </p>

                <div className="mt-6 flex items-center justify-between border-t border-border pt-4">
                  <span className="text-xs font-bold text-muted-foreground">
                    18 MODULES
                  </span>

                  <span className="rounded-lg bg-accent/5 px-2 py-1 text-xs font-bold text-accent">
                    TRENDING
                  </span>
                </div>
              </div>

              {/* AI */}
              <div className="group relative flex flex-col overflow-hidden rounded-2xl border border-border bg-muted/50 p-6 transition-all hover:border-foreground/20 hover:bg-white hover:shadow-xl">
                <div className="mb-6 flex h-12 w-12 items-center justify-center rounded-xl bg-foreground/10 text-foreground">
                  <Brain className="h-6 w-6" />
                </div>

                <h3 className="font-display text-xl font-bold text-foreground">
                  AI & ML Operations
                </h3>

                <p className="mt-3 flex-grow text-sm leading-relaxed text-muted-foreground">
                  Deploying LLMs and building agentic workflows. Focus on MLOps
                  and vector databases.
                </p>

                <div className="mt-6 flex items-center justify-between border-t border-border pt-4">
                  <span className="text-xs font-bold text-muted-foreground">
                    32 MODULES
                  </span>

                  <span className="rounded-lg bg-foreground/5 px-2 py-1 text-xs font-bold text-foreground">
                    NEW PATH
                  </span>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Community / Stats */}
        <section className="border-t border-border bg-surface py-20">
          <div className="mx-auto max-w-7xl px-6">
            <div className="grid gap-12 lg:grid-cols-4">
              <Stat value="98%" label="Completion Rate" />
              <Stat value="150+" label="Hiring Partners" />
              <Stat value="$85k" label="Avg. Salary Hike" />
              <Stat value="24/7" label="Expert Mentorship" />
            </div>
          </div>
        </section>

        {/* Feature Highlight */}
        <section id="features" className="py-24">
          <div className="mx-auto max-w-7xl px-6">
            <div className="flex flex-col gap-16 lg:flex-row lg:items-center">
              <div className="order-2 lg:order-1 lg:w-1/2">
                <img
                  src="https://images.pexels.com/photos/36765727/pexels-photo-36765727.jpeg"
                  alt="Live pair programming session with a mentor and code editor side-by-side"
                  width={1200}
                  height={800}
                  loading="lazy"
                  className="aspect-video w-full rounded-3xl bg-muted object-cover shadow-inner outline outline-1 -outline-offset-1 outline-black/5"
                />
              </div>

              <div className="order-1 lg:order-2 lg:w-1/2">
                <h2 className="font-display text-4xl font-extrabold leading-tight text-foreground">
                  Not just videos.
                  <br />
                  <span className="text-primary">Active Engineering.</span>
                </h2>

                <div className="mt-8 space-y-6">
                  <Feature
                    number="01"
                    title="Integrated Cloud IDE"
                    description="Code directly in your browser with pre-configured environments for every lesson."
                  />

                  <Feature
                    number="02"
                    title="PR-based Evaluation"
                    description="Get real human feedback on your GitHub pull requests from senior developers."
                  />

                  <Feature
                    number="03"
                    title="Proof of Work Portfolio"
                    description="Automatically build a verified portfolio as you complete production-grade projects."
                  />
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* CTA */}
        <section className="mx-auto max-w-7xl px-6 pb-24">
          <div className="rounded-[2.5rem] bg-foreground p-12 text-center text-background lg:p-20">
            <h2 className="mx-auto max-w-2xl font-display text-4xl font-extrabold md:text-5xl">
              Ready to upgrade your engineering career?
            </h2>

            <p className="mx-auto mt-6 max-w-lg text-lg text-muted-foreground">
              Join 50,000+ developers learning the skills that actually matter
              in the modern workplace.
            </p>

            <div className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row">
              <button className="w-full rounded-2xl bg-blue-700 px-8 py-4 font-bold text-primary-foreground shadow-xl shadow-primary/20 transition-all hover:bg-primary/90 sm:w-auto">
                Start for Free
              </button>

              <button className="w-full rounded-2xl border border-background/20 px-8 py-4 font-bold text-background transition-all hover:bg-background/10 sm:w-auto">
                Talk to an Advisor
              </button>
            </div>
          </div>
        </section>
      </main>

    </div>
  );
}

function Stat({
  value,
  label,
}: {
  value: string;
  label: string;
}) {
  return (
    <div className="text-center lg:text-left">
      <div className="font-display text-4xl font-extrabold text-foreground">
        {value}
      </div>

      <div className="mt-1 text-sm font-medium uppercase tracking-widest text-muted-foreground">
        {label}
      </div>
    </div>
  );
}

function Feature({
  number,
  title,
  description,
}: {
  number: string;
  title: string;
  description: string;
}) {
  return (
    <div className="flex gap-4">
      <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-primary text-xs font-bold text-primary-foreground">
        {number}
      </div>

      <div>
        <h4 className="font-bold text-foreground">{title}</h4>

        <p className="text-sm text-muted-foreground">{description}</p>
      </div>
    </div>
  );
}