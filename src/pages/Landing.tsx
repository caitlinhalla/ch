import { Link } from "react-router"
import { Award, GitPullRequest, PenLine, Video, type LucideIcon } from "lucide-react"
import { Button } from "@/components/ui/button"
import { ExternalLink } from "@/components/ExternalLink"
import { LinkedInVideo } from "@/components/LinkedInVideo"

interface Highlight {
  icon: LucideIcon
  text: string
  href: string
  /** Internal route (rendered with the router) vs external link */
  internal?: boolean
}

const highlights: Highlight[] = [
  { icon: Video, text: "Explaining Agent Observability and Tokenomics on camera at Splunk .conf26", href: "#featured", internal: true },
  { icon: Award, text: "OpenTelemetry Certified Associate", href: "https://www.credly.com/badges/e5516056-6fcc-4a7d-92de-593792db2c5e/public_url" },
  { icon: GitPullRequest, text: "Contributor to the OpenTelemetry docs", href: "https://github.com/open-telemetry/opentelemetry.io/pull/10966" },
  { icon: PenLine, text: "30+ technical articles for Splunk and New Relic", href: "/writing", internal: true },
]

const journey = [
  {
    years: "2012–2015",
    role: "Teacher, San Rafael City Schools",
    detail: "Taught classes where most students were English language learners, and built our grade-level curriculum from scratch.",
  },
  {
    years: "2017",
    role: "Epicodus, then Zapproved",
    detail: "Learned to code, joined Zapproved as an intern, and became a founding member of its Core systems team.",
  },
  {
    years: "2018–2022",
    role: "Senior Software Engineer, New Relic",
    detail: "Built NerdGraph, New Relic's GraphQL API, plus the docs, videos, and talks that taught people to use it.",
  },
  {
    years: "2022–2023",
    role: "Senior Software Engineer, Year One",
    detail: "Wrote and filmed courses that mentor engineers through their first year in tech.",
  },
  {
    years: "2024–now",
    role: "Senior Developer Evangelist, Splunk",
    detail: "Articles, hands-on workshops, and videos on OpenTelemetry, Kubernetes, and observability for AI agents.",
  },
]

const testimonials = [
  {
    quote: "Her background as a teacher was evident and helped her be particularly successful in sharing knowledge in formal and informal settings.",
    name: "Caryn Baudoux",
    context: "Her manager at New Relic",
  },
  {
    quote: "Caitlin has achieved and shown more promise in her first year of software development than many other developers that I know.",
    name: "Ryan Green",
    context: "Her mentor at Zapproved",
  },
]

const focusAreas = [
  { title: "OpenTelemetry & observability", description: "Getting-started guides, Collector configuration, and certified OpenTelemetry know-how" },
  { title: "Kubernetes", description: "Monitoring, logging, autoscaling, and troubleshooting clusters with Splunk Observability Cloud" },
  { title: "Teaching developers", description: "Workshops, videos, and courses, from AI agent observability to your first open source PR" },
]

const sectionHeading = "mb-5 font-display text-2xl font-semibold sm:text-3xl"

export default function Landing() {
  return (
    <div className="mx-auto max-w-4xl">
      <title>Caitlin Halla · Developer Evangelist</title>

      <section aria-labelledby="intro" className="mb-14 grid items-center gap-8 sm:mb-20 md:grid-cols-[1fr_auto] md:gap-12">
        <div>
          <h1 id="intro" className="font-display text-5xl font-semibold sm:text-6xl lg:text-7xl">Caitlin Halla</h1>
          <p className="mt-3 text-lg font-medium text-link sm:text-xl">Senior Developer Evangelist at Splunk</p>
          <p className="mt-5 max-w-xl text-xl leading-snug sm:text-2xl sm:leading-snug">
            I make hard technical things feel simple, whether that's OpenTelemetry, Kubernetes, or observability for AI agents.
          </p>
          <ul className="mt-7 grid gap-2.5 sm:grid-cols-2" aria-label="Highlights">
            {highlights.map(({ icon: Icon, text, href, internal }) => {
              const content = (
                <>
                  <Icon className="mt-0.5 size-4 shrink-0 text-link" aria-hidden="true" />
                  <span className="underline-offset-4 group-hover:underline">{text}</span>
                </>
              )
              const linkClass = "group flex gap-2.5 text-sm leading-snug sm:text-base"
              return (
                <li key={text}>
                  {internal ? (
                    href.startsWith("#") ? (
                      <a href={href} className={linkClass}>{content}</a>
                    ) : (
                      <Link to={href} className={linkClass}>{content}</Link>
                    )
                  ) : (
                    <ExternalLink href={href} className={linkClass}>{content}</ExternalLink>
                  )}
                </li>
              )
            })}
          </ul>
        </div>
        <picture className="order-first justify-self-center md:order-none">
          <source type="image/avif" srcSet="/images/ch.avif 1x, /images/ch@2x.avif 2x" />
          <source type="image/webp" srcSet="/images/ch.webp 1x, /images/ch@2x.webp 2x" />
          <img
            src="/images/ch.png"
            alt="Portrait of Caitlin Halla"
            width={208}
            height={208}
            fetchPriority="high"
            className="size-36 rounded-full object-cover ring-4 ring-primary/50 ring-offset-4 ring-offset-background sm:size-44 md:size-52"
          />
        </picture>
      </section>

      <section id="featured" aria-labelledby="featured-heading" className="mb-14 scroll-mt-24 sm:mb-20">
        <div className="grid items-center gap-8 rounded-2xl bg-muted/60 p-5 sm:p-8 md:grid-cols-[minmax(0,17rem)_1fr] md:gap-10">
          <LinkedInVideo
            activityId="7511122699700785153"
            title="SPL It Out: Agent Observability at .conf26"
            className="mx-auto max-w-[17rem]"
          />
          <div>
            <p className="text-sm font-medium text-muted-foreground">Featured video, Splunk .conf26</p>
            <h2 id="featured-heading" className="mt-1 font-display text-2xl font-semibold sm:text-3xl">
              Observe, evaluate, guardrail
            </h2>
            <p className="mt-3 max-w-prose leading-relaxed">
              A short explainer on how Splunk Agent Observability helps teams trust what their AI agents do in production. It's one of my two "SPL It Out" videos from .conf26.
            </p>
            <Button asChild variant="outline" className="mt-5">
              <Link to="/speaking">See all talks and videos</Link>
            </Button>
          </div>
        </div>
      </section>

      <section aria-labelledby="journey" className="mb-14 sm:mb-20">
        <h2 id="journey" className={sectionHeading}>From the classroom to developer relations</h2>
        <p className="mb-8 max-w-prose text-base leading-relaxed sm:text-lg sm:leading-relaxed">
          I've always loved making tricky topics feel simple. Whether I'm explaining photosynthesis to kindergarteners (true story), walking through a complex API integration, or writing about Kubernetes monitoring, the goal is the same: help people understand and move forward with confidence.
        </p>
        <ol className="relative space-y-7 border-l-2 border-primary/50 pl-6 sm:pl-8">
          {journey.map((step) => (
            <li key={step.years} className="relative">
              <span className="absolute top-1.5 -left-[calc(1.5rem+7px)] size-3 rounded-full bg-primary ring-4 ring-background sm:-left-[calc(2rem+7px)]" aria-hidden="true" />
              <p className="text-sm font-medium text-muted-foreground">{step.years}</p>
              <h3 className="mt-0.5 text-lg font-semibold">{step.role}</h3>
              <p className="mt-1 max-w-prose leading-relaxed">{step.detail}</p>
            </li>
          ))}
        </ol>
      </section>

      <section aria-labelledby="testimonials" className="mb-14 sm:mb-20">
        <h2 id="testimonials" className={sectionHeading}>What colleagues say</h2>
        <div className="grid gap-6 md:grid-cols-2">
          {testimonials.map((t) => (
            <figure key={t.name} className="flex flex-col justify-between gap-5 border-t-2 border-primary pt-5">
              <blockquote className="font-display text-xl leading-snug italic sm:text-2xl sm:leading-snug">
                <p>“{t.quote}”</p>
              </blockquote>
              <figcaption className="text-sm">
                <span className="font-semibold">{t.name}</span>
                <span className="block text-muted-foreground">{t.context}</span>
              </figcaption>
            </figure>
          ))}
        </div>
        <p className="mt-6 text-sm text-muted-foreground">
          Excerpts from{" "}
          <ExternalLink href="https://www.linkedin.com/in/caitlinhalla" className="text-link underline underline-offset-4">
            recommendations on my LinkedIn profile
          </ExternalLink>
          .
        </p>
      </section>

      <section aria-labelledby="focus">
        <h2 id="focus" className={sectionHeading}>What I work on</h2>
        <dl className="grid gap-4 sm:grid-cols-3 sm:gap-6">
          {focusAreas.map(({ title, description }) => (
            <div key={title} className="rounded-xl border-t-4 border-primary bg-card p-5 shadow-sm">
              <dt className="font-semibold">{title}</dt>
              <dd className="mt-2 text-sm leading-relaxed text-muted-foreground">{description}</dd>
            </div>
          ))}
        </dl>
      </section>
    </div>
  )
}
