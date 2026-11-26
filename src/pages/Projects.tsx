import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { BulletList } from "@/components/BulletList"
import { ExternalLink } from "@/components/ExternalLink"
import { PageHeader } from "@/components/PageHeader"
import { cn } from "@/lib/utils"
import { ExternalLink as ExternalLinkIcon, Star, GitFork, FileText, Code, Zap, BookOpen, PenLine, Mail, type LucideIcon } from "lucide-react"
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
  }
  stats?: {
    stars?: number
    forks?: number
    downloads?: string
  }
  status: "active" | "maintained" | "archived"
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
  maintained: "bg-amber-500",
  archived: "bg-muted-foreground",
}

export default function Projects() {
  const projects: Project[] = [
    {
      title: "Splunk Observability Cloud Documentation",
      description: "Comprehensive documentation overhaul for Splunk's observability platform, serving 10,000+ developers worldwide with improved navigation, interactive examples, and getting started guides.",
      type: "documentation",
      technologies: ["Markdown", "Hugo", "JavaScript", "OpenAPI", "Figma"],
      highlights: [
        "Reduced time-to-first-success by 40% for new users",
        "Implemented docs-as-code workflow with automated testing",
        "Created interactive API explorer with live examples",
        "Established style guide adopted across 5 product teams"
      ],
      links: {
        live: "https://docs.splunk.com/observability",
        article: "https://example.com/blog/docs-overhaul"
      },
      status: "active"
    },
    {
      title: "OpenTelemetry Getting Started Guide",
      description: "Community-driven documentation project to improve the onboarding experience for OpenTelemetry, including hands-on tutorials and real-world examples.",
      type: "open-source",
      technologies: ["Markdown", "Docker", "Python", "Go", "JavaScript"],
      highlights: [
        "Contributed to official OpenTelemetry documentation",
        "Created language-specific quick start guides",
        "Developed Docker-based demo environments",
        "Mentored 15+ new contributors"
      ],
      links: {
        github: "https://github.com/open-telemetry/opentelemetry.io",
        live: "https://opentelemetry.io/docs/getting-started/"
      },
      stats: {
        stars: 1200,
        forks: 800
      },
      status: "active"
    },
    {
      title: "API Documentation Linter",
      description: "CLI tool that analyzes OpenAPI specifications and documentation to identify common issues, inconsistencies, and opportunities for improvement.",
      type: "tool",
      technologies: ["Node.js", "TypeScript", "OpenAPI", "CLI", "Jest"],
      highlights: [
        "Used by 50+ companies to improve API docs quality",
        "Integrates with CI/CD pipelines for automated checking",
        "Provides actionable suggestions for improvement",
        "Supports custom rules and style guides"
      ],
      links: {
        github: "https://github.com/example/api-docs-linter",
        live: "https://www.npmjs.com/package/api-docs-linter"
      },
      stats: {
        downloads: "10K/month",
        stars: 450,
        forks: 67
      },
      status: "maintained"
    },
    {
      title: "Technical Writing Template Library",
      description: "Collection of reusable templates and examples for technical documentation, including API references, user guides, and troubleshooting docs.",
      type: "content",
      technologies: ["Markdown", "Hugo", "CSS", "JavaScript"],
      highlights: [
        "150+ ready-to-use templates for common doc types",
        "Downloaded by 5,000+ technical writers",
        "Includes style guides and best practices",
        "Community contributions from 25+ writers"
      ],
      links: {
        github: "https://github.com/example/tech-writing-templates",
        live: "https://tech-writing-templates.netlify.app"
      },
      stats: {
        stars: 890,
        forks: 234
      },
      status: "active"
    },
    {
      title: "DevRel Content Strategy Framework",
      description: "Open-source framework for planning and executing developer relations content strategies, including audience research templates and content calendars.",
      type: "content",
      technologies: ["Notion", "Airtable", "Markdown", "Figma"],
      highlights: [
        "Used by 30+ DevRel teams to plan content",
        "Includes persona templates and journey mapping",
        "Featured in DevRel conferences and workshops",
        "Comprehensive metrics and measurement guides"
      ],
      links: {
        github: "https://github.com/example/devrel-content-framework",
        article: "https://example.com/blog/devrel-framework"
      },
      stats: {
        stars: 320,
        forks: 89
      },
      status: "maintained"
    },
    {
      title: "Documentation Analytics Dashboard",
      description: "Custom analytics solution for tracking documentation usage, user journeys, and content performance using modern observability tools.",
      type: "tool",
      technologies: ["React", "TypeScript", "D3.js", "OpenTelemetry", "Grafana"],
      highlights: [
        "Tracks 50+ metrics across documentation sites",
        "Provides insights into user behavior and pain points",
        "Integrates with major documentation platforms",
        "Used to optimize content based on real usage data"
      ],
      links: {
        github: "https://github.com/example/docs-analytics",
        article: "https://example.com/blog/docs-analytics"
      },
      stats: {
        stars: 156,
        forks: 23
      },
      status: "active"
    }
  ]

  return (
    <div className="mx-auto max-w-4xl">
      <PageHeader title="Projects">
        A collection of documentation projects, open-source contributions, and tools I've built to improve developer experience.
      </PageHeader>

      <ul className="mb-12 space-y-6 sm:mb-16">
        {projects.map((project) => {
          const TypeIcon = typeIcons[project.type]
          return (
            <li key={project.title}>
              <Card className="gap-4">
                <CardHeader>
                  <div className="flex flex-col gap-2 sm:flex-row sm:items-start sm:justify-between">
                    <CardTitle as="h2" className="text-lg leading-snug sm:text-xl">{project.title}</CardTitle>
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
                    <h3 className="mb-2 text-sm font-semibold">Technologies</h3>
                    <ul className="flex flex-wrap gap-1.5">
                      {project.technologies.map((tech) => (
                        <li key={tech}>
                          <Badge variant="secondary">{tech}</Badge>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div>
                    <h3 className="mb-2 text-sm font-semibold">Key highlights</h3>
                    <BulletList items={project.highlights} className="text-sm sm:text-base" />
                  </div>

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
                </CardContent>
              </Card>
            </li>
          )
        })}
      </ul>

      <aside aria-labelledby="collaborate" className="rounded-xl border bg-muted/40 p-6 sm:p-8">
        <h2 id="collaborate" className="text-xl font-semibold tracking-tight">Interested in collaboration?</h2>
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
