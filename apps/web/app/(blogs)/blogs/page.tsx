import Link from "next/link";
import Image from "next/image";
import {
  ArrowUpRight,
  Bookmark,
  Clock3,
  Flame,
  MessageCircle,
  MoreHorizontal,
  Search,
  TrendingUp,
} from "lucide-react";

import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardFooter,
  CardHeader,
} from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Separator } from "@/components/ui/separator";

const categories = [
  "All",
  "Engineering",
  "System Design",
  "AI & ML",
  "DevOps",
  "Career",
  "Open Source",
];

const posts = [
  {
    title: "How We Designed a Backend That Handles 10M+ Requests a Day",
    excerpt:
      "A practical look at caching, queues, database partitioning, observability, and the architectural decisions behind a high-scale backend.",
    author: "Arjun Mehta",
    role: "Backend Engineer",
    date: "Aug 12, 2026",
    readTime: "8 min read",
    category: "System Design",
    tags: ["Architecture", "Backend", "Scalability"],
    image: "/images/blog/backend-architecture.jpg",
    avatar: "/images/avatars/arjun.jpg",
    likes: 482,
    comments: 38,
  },
  {
    title: "Building Production-Ready APIs with Next.js",
    excerpt:
      "Patterns for authentication, validation, error handling, caching and observability that make Next.js APIs easier to operate.",
    author: "Priya Sharma",
    role: "Full Stack Engineer",
    date: "Aug 10, 2026",
    readTime: "6 min read",
    category: "Engineering",
    tags: ["Next.js", "TypeScript"],
    image: "/images/blog/nextjs-api.jpg",
    avatar: "/images/avatars/priya.jpg",
    likes: 327,
    comments: 24,
  },
  {
    title: "What Actually Happens When You Type a URL?",
    excerpt:
      "DNS, TCP, TLS, HTTP, browser rendering and everything that happens between pressing Enter and seeing a webpage.",
    author: "Rahul Sen",
    role: "Systems Engineer",
    date: "Aug 08, 2026",
    readTime: "10 min read",
    category: "Engineering",
    tags: ["Networking", "Systems"],
    image: "/images/blog/url-browser.jpg",
    avatar: "/images/avatars/rahul.jpg",
    likes: 291,
    comments: 19,
  },
  {
    title: "The Practical Guide to Building AI Agents",
    excerpt:
      "From tool calling and memory to retrieval and evaluation, understand the architecture behind reliable AI agents.",
    author: "Neha Kapoor",
    role: "ML Engineer",
    date: "Aug 06, 2026",
    readTime: "12 min read",
    category: "AI & ML",
    tags: ["AI", "Agents", "LLM"],
    image: "/images/blog/ai-agents.jpg",
    avatar: "/images/avatars/neha.jpg",
    likes: 613,
    comments: 51,
  },
];

const trending = [
  {
    title: "Redis Isn't Just a Cache",
    author: "Vikram Rao",
    views: "18.4K",
  },
  {
    title: "Understanding Kubernetes the Hard Way",
    author: "Ananya Das",
    views: "14.8K",
  },
  {
    title: "PostgreSQL Indexes Explained Visually",
    author: "Kunal Shah",
    views: "12.2K",
  },
  {
    title: "Why Your Microservices Are Too Complicated",
    author: "Rohan Gupta",
    views: "9.7K",
  },
  {
    title: "From Junior Developer to Staff Engineer",
    author: "Meera Iyer",
    views: "8.9K",
  },
];

function Author({
  avatar,
  name,
  role,
}: {
  avatar: string;
  name: string;
  role: string;
}) {
  return (
    <div className="flex items-center gap-3">
      <Avatar className="h-9 w-9">
        <AvatarImage src={avatar} alt={name} />
        <AvatarFallback>
          {name
            .split(" ")
            .map((part) => part[0])
            .join("")}
        </AvatarFallback>
      </Avatar>

      <div className="min-w-0">
        <p className="truncate text-sm font-semibold text-foreground">
          {name}
        </p>

        <p className="truncate text-xs text-muted-foreground">
          {role}
        </p>
      </div>
    </div>
  );
}

function Page() {
  return (
    <section
      id="blog"
      className="border-t bg-background py-24"
    >
      <div className="mx-auto max-w-7xl px-6">
        {/* Header */}
        <div className="mb-12 flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-2xl">
            <div className="mb-4 inline-flex items-center gap-2 rounded-full border bg-muted/50 px-3 py-1 text-xs font-semibold text-muted-foreground">
              <Flame className="h-3.5 w-3.5 text-primary" />
              ENGINEERING STORIES
            </div>

            <h2 className="font-display text-4xl font-extrabold tracking-tight md:text-5xl">
              Ideas worth
              <span className="text-primary"> shipping.</span>
            </h2>

            <p className="mt-4 text-base leading-7 text-muted-foreground md:text-lg">
              Deep technical articles, engineering lessons, architecture
              breakdowns, and practical guides written by developers building
              real systems.
            </p>
          </div>

          <Button variant="outline" className="w-fit rounded-full" >
            <Link href="/blog">
              Explore all articles
              <ArrowUpRight className="ml-2 h-4 w-4" />
            </Link>
          </Button>
        </div>

        {/* Category Navigation */}
        <div className="mb-10 flex items-center gap-2 overflow-x-auto pb-2">
          {categories.map((category, index) => (
            <Button
              key={category}
              variant={index === 0 ? "default" : "ghost"}
              className="shrink-0 rounded-full"
              size="sm"
            >
              {category}
            </Button>
          ))}
        </div>

        <div className="grid gap-10 lg:grid-cols-[minmax(0,1fr)_320px]">
          {/* Main Content */}
          <div className="space-y-8">
            {/* Featured Article */}
            <Card className="group overflow-hidden rounded-3xl border bg-card shadow-none transition-all hover:border-primary/20 hover:shadow-xl">
              <div className="grid lg:grid-cols-[1.15fr_0.85fr]">
                <div className="relative min-h-[320px] overflow-hidden bg-muted">
                  <Image
                    src="/images/blog/featured.jpg"
                    alt="Featured engineering article"
                    fill
                    className="object-cover transition-transform duration-500 group-hover:scale-105"
                  />

                  <div className="absolute left-5 top-5">
                    <Badge className="rounded-full bg-background/90 text-foreground backdrop-blur">
                      Featured
                    </Badge>
                  </div>
                </div>

                <div className="flex flex-col justify-between p-7 md:p-9">
                  <div>
                    <div className="mb-4 flex items-center gap-2">
                      <Badge
                        variant="secondary"
                        className="rounded-full"
                      >
                        System Design
                      </Badge>

                      <span className="text-xs text-muted-foreground">
                        14 min read
                      </span>
                    </div>

                    <h3 className="font-display text-2xl font-bold leading-tight tracking-tight md:text-3xl">
                      Building Systems That Survive Their First 10 Million
                      Users
                    </h3>

                    <p className="mt-4 text-sm leading-6 text-muted-foreground">
                      The architecture lessons we learned while scaling a
                      modern developer platform from thousands to millions of
                      requests.
                    </p>
                  </div>

                  <div className="mt-8">
                    <Author
                      avatar="/images/avatars/aditya.jpg"
                      name="Aditya Verma"
                      role="Principal Engineer"
                    />

                    <div className="mt-5 flex items-center justify-between text-xs text-muted-foreground">
                      <span>Aug 14, 2026</span>

                      <div className="flex items-center gap-4">
                        <span className="flex items-center gap-1">
                          <MessageCircle className="h-3.5 w-3.5" />
                          84
                        </span>

                        <span className="flex items-center gap-1">
                          <Bookmark className="h-3.5 w-3.5" />
                          231
                        </span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </Card>

            {/* Article Feed */}
            <div className="space-y-1">
              {posts.map((post) => (
                <article
                  key={post.title}
                  className="group flex gap-5 border-b py-7 first:pt-4 last:border-b-0"
                >
                  <div className="flex-1">
                    <div className="mb-3">
                      <Author
                        avatar={post.avatar}
                        name={post.author}
                        role={post.role}
                      />
                    </div>

                    <Link href="/blog/article">
                      <h3 className="font-display text-xl font-bold leading-snug tracking-tight transition-colors group-hover:text-primary md:text-2xl">
                        {post.title}
                      </h3>
                    </Link>

                    <p className="mt-2 line-clamp-2 max-w-2xl text-sm leading-6 text-muted-foreground">
                      {post.excerpt}
                    </p>

                    <div className="mt-4 flex flex-wrap items-center gap-2">
                      <Badge
                        variant="secondary"
                        className="rounded-full font-medium"
                      >
                        {post.category}
                      </Badge>

                      {post.tags.slice(0, 2).map((tag) => (
                        <span
                          key={tag}
                          className="text-xs text-muted-foreground"
                        >
                          #{tag}
                        </span>
                      ))}

                      <span className="mx-1 text-muted-foreground">
                        ·
                      </span>

                      <span className="flex items-center gap-1 text-xs text-muted-foreground">
                        <Clock3 className="h-3 w-3" />
                        {post.readTime}
                      </span>

                      <span className="text-xs text-muted-foreground">
                        · {post.date}
                      </span>
                    </div>

                    <div className="mt-4 flex items-center gap-5 text-xs text-muted-foreground">
                      <span>{post.likes} likes</span>

                      <span className="flex items-center gap-1">
                        <MessageCircle className="h-3.5 w-3.5" />
                        {post.comments}
                      </span>

                      <button className="ml-auto opacity-0 transition-opacity group-hover:opacity-100">
                        <Bookmark className="h-4 w-4" />
                      </button>
                    </div>
                  </div>

                  <div className="relative hidden h-32 w-44 shrink-0 overflow-hidden rounded-xl bg-muted sm:block">
                    <Image
                      src={post.image}
                      alt={post.title}
                      fill
                      className="object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                  </div>
                </article>
              ))}
            </div>

            {/* Load More */}
            <div className="flex justify-center pt-4">
              <Button
                variant="outline"
                className="rounded-full px-8"
              >
                Load more stories
              </Button>
            </div>
          </div>

          {/* Sidebar */}
          <aside className="hidden lg:block">
            <div className="sticky top-24 space-y-8">
              {/* Search */}
              <div>
                <div className="relative">
                  <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />

                  <Input
                    placeholder="Search articles..."
                    className="h-11 rounded-xl pl-9"
                  />
                </div>
              </div>

              {/* Trending */}
              <Card className="rounded-2xl shadow-none">
                <CardHeader className="pb-4">
                  <div className="flex items-center gap-2">
                    <TrendingUp className="h-4 w-4 text-primary" />

                    <h3 className="font-bold">
                      Trending on FluxAcademy
                    </h3>
                  </div>
                </CardHeader>

                <CardContent className="space-y-6">
                  {trending.map((article, index) => (
                    <Link
                      key={article.title}
                      href="/blog/article"
                      className="group flex gap-4"
                    >
                      <span className="font-display text-2xl font-extrabold text-muted-foreground/30">
                        0{index + 1}
                      </span>

                      <div>
                        <h4 className="text-sm font-semibold leading-5 transition-colors group-hover:text-primary">
                          {article.title}
                        </h4>

                        <p className="mt-1 text-xs text-muted-foreground">
                          {article.author} · {article.views} views
                        </p>
                      </div>
                    </Link>
                  ))}
                </CardContent>
              </Card>

              {/* Newsletter */}
              <Card className="rounded-2xl border-primary/10 bg-primary/[0.03] shadow-none">
                <CardHeader>
                  <Badge className="w-fit rounded-full">
                    WEEKLY
                  </Badge>

                  <h3 className="pt-2 text-xl font-bold">
                    The Engineering Brief
                  </h3>

                  <p className="text-sm leading-6 text-muted-foreground">
                    One email every week with the best engineering stories,
                    architecture breakdowns, and developer resources.
                  </p>
                </CardHeader>

                <CardContent>
                  <Input
                    placeholder="you@example.com"
                    className="mb-3 rounded-xl bg-background"
                  />

                  <Button className="w-full rounded-xl">
                    Subscribe
                  </Button>
                </CardContent>

                <CardFooter>
                  <p className="text-[11px] text-muted-foreground">
                    No spam. Unsubscribe anytime.
                  </p>
                </CardFooter>
              </Card>

              {/* Popular Tags */}
              <div>
                <div className="mb-4 flex items-center justify-between">
                  <h3 className="font-bold">Popular topics</h3>

                  <MoreHorizontal className="h-4 w-4 text-muted-foreground" />
                </div>

                <div className="flex flex-wrap gap-2">
                  {[
                    "JavaScript",
                    "React",
                    "Next.js",
                    "AWS",
                    "Docker",
                    "Kubernetes",
                    "Redis",
                    "PostgreSQL",
                    "System Design",
                    "AI",
                    "DevOps",
                    "Open Source",
                  ].map((tag) => (
                    <Badge
                      key={tag}
                      variant="outline"
                      className="rounded-full px-3 py-1.5 font-normal"
                    >
                      {tag}
                    </Badge>
                  ))}
                </div>
              </div>
            </div>
          </aside>
        </div>

        <Separator className="mt-16" />
      </div>
    </section>
  );
}


export default Page;