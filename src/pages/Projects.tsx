import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { ExternalLink, Star, GitFork, FileText, Code, Zap } from "lucide-react"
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

  const getTypeIcon = (type: Project['type']) => {
    switch (type) {
      case 'documentation': return <FileText className="h-4 w-4" />
      case 'open-source': return <Code className="h-4 w-4" />
      case 'tool': return <Zap className="h-4 w-4" />
      case 'content': return <FileText className="h-4 w-4" />
      default: return <Code className="h-4 w-4" />
    }
  }

  const getTypeColor = (type: Project['type']) => {
    switch (type) {
      case 'documentation': return 'bg-blue-100 text-blue-800'
      case 'open-source': return 'bg-green-100 text-green-800'
      case 'tool': return 'bg-purple-100 text-purple-800'
      case 'content': return 'bg-orange-100 text-orange-800'
      default: return 'bg-gray-100 text-gray-800'
    }
  }

  const getStatusColor = (status: Project['status']) => {
    switch (status) {
      case 'active': return 'bg-green-100 text-green-800'
      case 'maintained': return 'bg-yellow-100 text-yellow-800'
      case 'archived': return 'bg-gray-100 text-gray-800'
      default: return 'bg-gray-100 text-gray-800'
    }
  }

  return (
    <div className="max-w-4xl mx-auto">
      <div className="mb-6 sm:mb-8">
        <h1 className="text-2xl sm:text-3xl font-bold mb-2">Projects</h1>
        <p className="text-sm sm:text-base text-muted-foreground">
          A collection of documentation projects, open-source contributions, and tools I've built to improve developer experience.
        </p>
      </div>

      {/* Featured Projects */}
      <section className="mb-8 sm:mb-12">
        <div className="space-y-6 sm:space-y-8">
          {projects.map((project, index) => (
            <Card key={index} className="hover:shadow-lg transition-shadow">
              <CardHeader className="pb-4">
                <div className="flex flex-col gap-3">
                  <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-3">
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center gap-2 mb-2">
                        {getTypeIcon(project.type)}
                        <CardTitle className="text-lg sm:text-xl">{project.title}</CardTitle>
                      </div>
                      <CardDescription className="text-sm sm:text-base leading-relaxed">
                        {project.description}
                      </CardDescription>
                    </div>
                    <div className="flex items-center gap-2 flex-wrap">
                      <Badge
                        variant="secondary"
                        className={`text-xs ${getTypeColor(project.type)}`}
                      >
                        {project.type}
                      </Badge>
                      <Badge
                        variant="outline"
                        className={`text-xs ${getStatusColor(project.status)}`}
                      >
                        {project.status}
                      </Badge>
                    </div>
                  </div>
                </div>
              </CardHeader>

              <CardContent className="pt-0">
                <div className="space-y-4">
                  {/* Technologies */}
                  <div>
                    <h4 className="text-xs sm:text-sm font-medium mb-2">Technologies</h4>
                    <div className="flex flex-wrap gap-1.5">
                      {project.technologies.map((tech) => (
                        <Badge key={tech} variant="secondary" className="text-xs">
                          {tech}
                        </Badge>
                      ))}
                    </div>
                  </div>

                  {/* Key Highlights */}
                  <div>
                    <h4 className="text-xs sm:text-sm font-medium mb-2">Key Highlights</h4>
                    <ul className="space-y-1">
                      {project.highlights.map((highlight, i) => (
                        <li key={i} className="flex items-start text-xs sm:text-sm">
                          <span className="text-primary mr-2 mt-0.5">•</span>
                          <span className="leading-relaxed">{highlight}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  {/* Stats and Links */}
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pt-2 border-t">
                    {/* Stats */}
                    {project.stats && (
                      <div className="flex items-center gap-4 text-xs sm:text-sm text-muted-foreground">
                        {project.stats.stars && (
                          <span className="flex items-center gap-1">
                            <Star className="h-3 w-3" />
                            {project.stats.stars}
                          </span>
                        )}
                        {project.stats.forks && (
                          <span className="flex items-center gap-1">
                            <GitFork className="h-3 w-3" />
                            {project.stats.forks}
                          </span>
                        )}
                        {project.stats.downloads && (
                          <span className="text-xs sm:text-sm">
                            {project.stats.downloads} downloads
                          </span>
                        )}
                      </div>
                    )}

                    {/* Links */}
                    <div className="flex flex-wrap gap-2">
                      {project.links.github && (
                        <Button variant="outline" size="sm" asChild>
                          <a href={project.links.github} target="_blank" rel="noopener noreferrer">
                            <FaGithub className="mr-1 h-3 w-3" />
                            Code
                          </a>
                        </Button>
                      )}
                      {project.links.live && (
                        <Button variant="outline" size="sm" asChild>
                          <a href={project.links.live} target="_blank" rel="noopener noreferrer">
                            <ExternalLink className="mr-1 h-3 w-3" />
                            Live
                          </a>
                        </Button>
                      )}
                      {project.links.article && (
                        <Button variant="outline" size="sm" asChild>
                          <a href={project.links.article} target="_blank" rel="noopener noreferrer">
                            <FileText className="mr-1 h-3 w-3" />
                            Article
                          </a>
                        </Button>
                      )}
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </section>

      {/* Collaboration CTA */}
      <Card className="bg-muted/30">
        <CardHeader>
          <CardTitle className="text-lg sm:text-xl">Interested in Collaboration?</CardTitle>
          <CardDescription className="text-sm sm:text-base">
            I'm always open to working on interesting projects that improve developer experience and technical communication.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="flex flex-col sm:flex-row gap-3">
            <Button asChild className="w-full sm:w-auto">
              <a href="mailto:caitlinhalla@gmail.com?subject=Project Collaboration">
                Get in Touch
              </a>
            </Button>
            <Button variant="outline" asChild className="w-full sm:w-auto">
              <a href="https://github.com/caitlinhalla" target="_blank" rel="noopener noreferrer">
                <FaGithub className="mr-2 h-4 w-4" />
                View GitHub
              </a>
            </Button>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}