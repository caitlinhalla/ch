import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { BulletList } from "@/components/BulletList"
import { ExternalLink } from "@/components/ExternalLink"
import { PageHeader } from "@/components/PageHeader"
import { cn } from "@/lib/utils"
import { ExternalLink as ExternalLinkIcon, Star, GitFork, FileText, Code, Zap, BookOpen, PenLine, Mail, Play, type LucideIcon } from "lucide-react"
import { FaGithub } from "react-icons/fa"

interface Project {
  title: string
  description: string
  type: "documentation" | "open-source" | "tool" | "content"
  technologies: string[]
  highlights: string[]
  links: {
    live?: string
    github?: string
    article?: string
    video?: string
  }
  stats?: {
    stars?: number
    forks?: number
    downloads?: string
  }
  status: "active" | "complete" | "archived"
}

const typeIcons: Record<Project["type"], LucideIcon> = {
  documentation: BookOpen,
  "open-source": Code,
  tool: Zap,
  content: PenLine,
}

// Status is also written out in text; the dot is only a visual cue.
const statusDot: Record<Project["status"], string> = {
  active: "bg-emerald-600 dark:bg-emerald-400",
  complete: "bg-sky-600 dark:bg-sky-400",
  archived: "bg-muted-foreground",
}

export default function Projects() {
  const projects: Project[] = [
    {
      title: "OpenTelemetry documentation contribution",
      description: "My first open source pull request: on the Language APIs & SDKs page of the OpenTelemetry docs, the word \"status\" now links to the versioning and stability spec that defines it.",
      type: "open-source",
      technologies: ["OpenTelemetry", "Markdown", "Hugo", "Git"],
      highlights: [
        "Merged into open-telemetry/opentelemetry.io in August 2026",
        "Hand-written, per OpenTelemetry's policy that a newcomer's first contributions are primarily human-written",
        "Documented the whole process in public on LinkedIn to encourage other first-time contributors",
      ],
      links: {
        github: "https://github.com/open-telemetry/opentelemetry.io/pull/10966",
        article: "https://www.linkedin.com/posts/caitlinhalla_i-submitted-my-first-open-source-pull-request-activity-7488267239155138560-utyP",
      },
      status: "complete",
    },
    {
      title: "NerdGraph, New Relic's GraphQL API",
      description: "Four years extending and maintaining NerdGraph, the high-traffic GraphQL API platform behind New Relic, along with the docs, tutorials, and videos that helped people use it.",
      type: "documentation",
      technologies: ["Elixir", "GraphQL", "React"],
      highlights: [
        "Wrote about Chaos Panda, the NerdGraph testing tool that lets internal teams inject latency and failures into GraphQL responses in pre-production",
        "Contributed to the Unified API team's internal API documentation",
        "Presented the getting-started video for the NerdGraph API Explorer",
      ],
      links: {
        article: "https://web.archive.org/web/20210228224315/https://blog.newrelic.com/engineering/graphql-chaos-engineering/",
        video: "https://www.youtube.com/watch?v=nPPQNS_AAIU",
      },
      status: "complete",
    },
    {
      title: "Early-career engineering courses at Year One",
      description: "Scripts and on-camera video lessons that mentor new software engineers through their first year in tech.",
      type: "content",
      technologies: ["Video scripting", "Curriculum design"],
      highlights: [
        "How to Get Unstuck (with Madecraft, April 2023): recognizing when you're stuck and practical techniques to get moving again",
        "Tips for Technical Interviewing Success (July 2023): how to prepare for and succeed in technical interviews",
      ],
      links: {},
      status: "complete",
    },
    {
      title: "list_it",
      description: "A meal-planning app that pulls the ingredients out of recipe URLs and combines them into one shopping list.",
      type: "tool",
      technologies: ["TypeScript"],
      highlights: ["Extracts ingredients automatically from recipe pages", "Aggregates several recipes into a single grocery list"],
      links: { github: "https://github.com/caitlinhalla/list_it" },
      status: "active",
    },
    {
      title: "worms_in_space",
      description: "A playful full-stack app for worms to schedule spacewalks... in space.",
      type: "open-source",
      technologies: ["Elixir", "GraphQL", "React"],
      highlights: ["Elixir GraphQL API with a React front end"],
      links: { github: "https://github.com/caitlinhalla/worms_in_space" },
      status: "archived",
    },
    {
      title: "poke-friends",
      description: "An Elixir and GraphQL app for storing and retrieving a list of friends, built while learning the stack.",
      type: "open-source",
      technologies: ["Elixir", "GraphQL"],
      highlights: ["GraphQL schema and resolvers in Elixir"],
      links: { github: "https://github.com/caitlinhalla/poke-friends" },
      status: "archived",
    },
  ]

  const [featured, ...others] = projects

  return (
    <div className="mx-auto max-w-4xl">
      <PageHeader title="Projects">
        Open source contributions, API and documentation work, learning content, and things I've built for fun.
      </PageHeader>

      <section aria-labelledby="featured" className="mb-10 rounded-2xl bg-muted/60 p-6 sm:p-8">
        <p className="text-sm font-medium text-muted-foreground">Featured, open source</p>
        <h2 id="featured" className="mt-1 font-display text-2xl leading-tight font-semibold sm:text-3xl">{featured.title}</h2>
        <p className="mt-3 max-w-prose text-base leading-relaxed sm:text-lg sm:leading-relaxed">{featured.description}</p>
        <BulletList items={featured.highlights} className="mt-4 max-w-prose" />
        <div className="mt-6 flex flex-wrap gap-2">
          {featured.links.github && (
            <Button asChild>
              <ExternalLink href={featured.links.github}>
                <FaGithub aria-hidden="true" />
                View the pull request
              </ExternalLink>
            </Button>
          )}
          {featured.links.article && (
            <Button variant="outline" asChild>
              <ExternalLink href={featured.links.article}>
                <FileText aria-hidden="true" />
                Read how it went
              </ExternalLink>
            </Button>
          )}
        </div>
      </section>

      <h2 className="mb-5 font-display text-2xl font-semibold sm:text-3xl">More projects</h2>
      <ul className="mb-12 space-y-6 sm:mb-16">
        {others.map((project) => {
          const TypeIcon = typeIcons[project.type]
          return (
            <li key={project.title}>
              <Card className="gap-4">
                <CardHeader>
                  <div className="flex flex-col gap-2 sm:flex-row sm:items-start sm:justify-between">
                    <CardTitle as="h3" className="text-lg leading-snug sm:text-xl">{project.title}</CardTitle>
                    <div className="order-first flex flex-wrap gap-1.5 sm:order-none sm:shrink-0">
                      <Badge variant="secondary" className="capitalize">
                        <TypeIcon aria-hidden="true" />
                        {project.type.replace("-", " ")}
                      </Badge>
                      <Badge variant="outline" className="capitalize">
                        <span className={cn("size-1.5 rounded-full", statusDot[project.status])} aria-hidden="true" />
                        {project.status}
                      </Badge>
                    </div>
                  </div>
                  <CardDescription className="text-base leading-relaxed">{project.description}</CardDescription>
                </CardHeader>

                <CardContent className="space-y-5">
                  <div>
                    <h4 className="mb-2 text-sm font-semibold">Technologies</h4>
                    <ul className="flex flex-wrap gap-1.5">
                      {project.technologies.map((tech) => (
                        <li key={tech}>
                          <Badge variant="secondary">{tech}</Badge>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div>
                    <h4 className="mb-2 text-sm font-semibold">Key highlights</h4>
                    <BulletList items={project.highlights} className="text-sm sm:text-base" />
                  </div>

                  {(project.stats || Object.keys(project.links).length > 0) && (
                  <div className="flex flex-col justify-between gap-3 border-t pt-4 sm:flex-row sm:items-center">
                    {project.stats && (
                      <p className="flex items-center gap-4 text-sm text-muted-foreground">
                        {project.stats.stars && (
                          <span className="flex items-center gap-1.5">
                            <Star className="size-3.5" aria-hidden="true" />
                            {project.stats.stars}
                            <span className="sr-only"> stars</span>
                          </span>
                        )}
                        {project.stats.forks && (
                          <span className="flex items-center gap-1.5">
                            <GitFork className="size-3.5" aria-hidden="true" />
                            {project.stats.forks}
                            <span className="sr-only"> forks</span>
                          </span>
                        )}
                        {project.stats.downloads && <span>{project.stats.downloads} downloads</span>}
                      </p>
                    )}

                    <div className="flex flex-wrap gap-2 sm:ml-auto">
                      {project.links.github && (
                        <Button variant="outline" size="sm" asChild>
                          <ExternalLink href={project.links.github}>
                            <FaGithub aria-hidden="true" />
                            Code
                          </ExternalLink>
                        </Button>
                      )}
                      {project.links.live && (
                        <Button variant="outline" size="sm" asChild>
                          <ExternalLink href={project.links.live}>
                            <ExternalLinkIcon aria-hidden="true" />
                            Live
                          </ExternalLink>
                        </Button>
                      )}
                      {project.links.video && (
                        <Button variant="outline" size="sm" asChild>
                          <ExternalLink href={project.links.video}>
                            <Play aria-hidden="true" />
                            Video
                          </ExternalLink>
                        </Button>
                      )}
                      {project.links.article && (
                        <Button variant="outline" size="sm" asChild>
                          <ExternalLink href={project.links.article}>
                            <FileText aria-hidden="true" />
                            Article
                          </ExternalLink>
                        </Button>
                      )}
                    </div>
                  </div>
                  )}
                </CardContent>
              </Card>
            </li>
          )
        })}
      </ul>

      <aside aria-labelledby="collaborate" className="rounded-xl border bg-muted/40 p-6 sm:p-8">
        <h2 id="collaborate" className="font-display text-xl font-semibold">Interested in collaboration?</h2>
        <p className="mt-2 max-w-prose text-muted-foreground">
          I'm always open to working on interesting projects that improve developer experience and technical communication.
        </p>
        <div className="mt-5 flex flex-col gap-3 sm:flex-row">
          <Button asChild className="w-full sm:w-auto">
            <a href="mailto:caitlinhalla@gmail.com?subject=Project Collaboration">
              <Mail aria-hidden="true" />
              Email about a project
            </a>
          </Button>
          <Button variant="outline" asChild className="w-full sm:w-auto">
            <ExternalLink href="https://github.com/caitlinhalla">
              <FaGithub aria-hidden="true" />
              View GitHub
            </ExternalLink>
          </Button>
        </div>
      </aside>
    </div>
  )
}
