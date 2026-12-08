import { Link } from "react-router"
import { Code, GitPullRequest, PenLine, Video, type LucideIcon } from "lucide-react"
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
  { icon: Code, text: "Helped grow NerdGraph, New Relic's GraphQL API, from one integrated API to 70+", href: "/resume", internal: true },
  { icon: PenLine, text: "60+ hands-on articles and tutorials for Splunk since 2024", href: "/writing", internal: true },
  { icon: GitPullRequest, text: "OpenTelemetry contributor and Certified Associate", href: "https://github.com/open-telemetry/opentelemetry.io/pull/10966" },
]

const journey = [
  {
    years: "2012–2015",
    role: "Teacher, San Rafael City Schools",
    detail: "Certified GLAD teacher and trainer-in-training. Designed curriculum from scratch with my grade-level team, for classes where most students were English language learners. Won a 2015 Golden Bell Award.",
  },
  {
    years: "2016–2017",
    role: "Epicodus, then Lumen Learning",
    detail: "Learned to code, taught middle schoolers to program after school, and built a React redesign of Lumen Learning's Teacher Tools page as an intern.",
  },
  {
    years: "2017–2018",
    role: "Software Developer, Zapproved",
    detail: "Hired as one of three founding developers of the Core Team, building shared backend systems in C#/.NET on AWS across three enterprise products.",
  },
  {
    years: "2018–2022",
    role: "Software Developer, then Senior, New Relic",
    detail: "Helped my team build NerdGraph, New Relic's GraphQL API, in Elixir, and evangelized it internally from one integrated API to 70+. Moderated its support channel, led lunch-and-learns, and mentored engineers.",
  },
  {
    years: "2022–2023",
    role: "Senior Software Developer, YearOne",
    detail: "Built Rails features for a platform that mentors early-career engineers, and wrote and filmed its video lessons.",
  },
  {
    years: "2024–now",
    role: "Senior Developer Evangelist, Splunk",
    detail: "60+ articles, workshops, and videos on OpenTelemetry, Kubernetes, and observability for AI agents, plus the sample apps behind them.",
  },
]

const testimonials = [
  {
    quote: "Her background as a teacher was evident and helped her be particularly successful in sharing knowledge in formal and informal settings.",
    name: "Caryn Baudoux",
    context: "Caitlin's manager at New Relic",
  },
  {
    quote: "Caitlin has achieved and shown more promise in her first year of software development than many other developers that I know.",
    name: "Ryan Green",
    context: "Her mentor at Zapproved",
  },
]

const focusAreas = [
  { title: "Backend systems & APIs", description: "GraphQL and REST APIs and the backend services behind them, in Elixir, Ruby, C#/.NET, and Python, shipped through CI/CD" },
  { title: "Developer education", description: "Hands-on articles, workshops, sample apps, and video on OpenTelemetry, Kubernetes, and observability for AI agents" },
  { title: "Developer community", description: "Mentoring engineers, supporting the developers who adopt an API, and contributing to open source" },
]

const sectionHeading = "mb-5 font-display text-2xl font-semibold sm:text-3xl"

export default function Landing() {
  return (
    <div className="mx-auto max-w-4xl">
      <title>Caitlin Halla · Software Developer & Developer Advocate</title>

      <section aria-labelledby="intro" className="mb-14 grid items-center gap-8 sm:mb-20 md:grid-cols-[1fr_auto] md:gap-12">
        <div>
          <h1 id="intro" className="font-display text-5xl font-semibold sm:text-6xl lg:text-7xl">Caitlin Halla</h1>
          <p className="mt-3 text-lg font-medium text-link sm:text-xl">Software developer turned Senior Developer Evangelist at Splunk</p>
          <p className="mt-5 max-w-xl text-xl leading-snug sm:text-2xl sm:leading-snug">
            I've built production APIs and taught developers to use them. I make hard technical things feel simple, whether that's OpenTelemetry, Kubernetes, or observability for AI agents.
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
        <h2 id="journey" className={sectionHeading}>From the classroom to code to community</h2>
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
