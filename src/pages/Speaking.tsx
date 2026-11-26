import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { BulletList } from "@/components/BulletList"
import { ExternalLink } from "@/components/ExternalLink"
import { PageHeader } from "@/components/PageHeader"
import { Calendar, MapPin, Users, ExternalLink as ExternalLinkIcon, Play, FileText, Mail, Radio, Presentation, type LucideIcon } from "lucide-react"

interface Talk {
  title: string
  event: string
  date: string
  location: string
  type: "conference" | "webinar" | "podcast" | "workshop" | "meetup"
  audience: string
  description: string
  links?: {
    slides?: string
    recording?: string
    blog?: string
  }
  topics: string[]
}

const typeIcons: Record<Talk["type"], LucideIcon> = {
  conference: Presentation,
  webinar: Play,
  podcast: Radio,
  workshop: FileText,
  meetup: Users,
}

export default function Speaking() {
  const talks: Talk[] = [
    {
      title: "Building Developer-First Documentation at Scale",
      event: "DevDocs Summit 2024",
      date: "November 2024",
      location: "San Francisco, CA",
      type: "conference",
      audience: "300+ developers",
      description: "Explored strategies for creating documentation that developers actually want to use, covering everything from information architecture to interactive examples.",
      links: {
        slides: "https://example.com/slides",
        recording: "https://example.com/recording"
      },
      topics: ["Documentation", "Developer Experience", "API Design"]
    },
    {
      title: "Observability Storytelling: Making Metrics Meaningful",
      event: "ObservabilityCON 2024",
      date: "October 2024",
      location: "Virtual",
      type: "webinar",
      audience: "500+ attendees",
      description: "How to transform complex observability data into compelling narratives that drive action and understanding across engineering teams.",
      links: {
        recording: "https://example.com/recording",
        blog: "https://example.com/blog-post"
      },
      topics: ["Observability", "Technical Communication", "Data Storytelling"]
    },
    {
      title: "The Technical Writer's Guide to Developer Relations",
      event: "Write the Docs Portland",
      date: "September 2024",
      location: "Portland, OR",
      type: "conference",
      audience: "200+ technical writers",
      description: "Bridging the gap between technical writing and developer advocacy, sharing practical strategies for writers transitioning into DevRel roles.",
      links: {
        slides: "https://example.com/slides"
      },
      topics: ["Developer Relations", "Career Development", "Technical Writing"]
    },
    {
      title: "API Documentation That Developers Love",
      event: "API World 2024",
      date: "August 2024",
      location: "San Jose, CA",
      type: "workshop",
      audience: "50 participants",
      description: "Hands-on workshop covering the essential elements of great API documentation, from getting started guides to comprehensive reference materials.",
      links: {
        slides: "https://example.com/workshop-materials"
      },
      topics: ["API Documentation", "Developer Experience", "Workshop"]
    },
    {
      title: "From Code to Content: Automating Documentation Workflows",
      event: "Tech Writers of Silicon Valley",
      date: "July 2024",
      location: "San Francisco, CA",
      type: "meetup",
      audience: "80 attendees",
      description: "Practical approaches to integrating documentation into CI/CD pipelines and leveraging docs-as-code methodologies for better collaboration.",
      topics: ["Automation", "Docs-as-Code", "CI/CD"]
    },
    {
      title: "The Future of Technical Communication",
      event: "DevRel Podcast",
      date: "June 2024",
      location: "Podcast",
      type: "podcast",
      audience: "10K+ downloads",
      description: "Discussion about emerging trends in technical communication, the role of AI in documentation, and the evolution of developer advocacy.",
      links: {
        recording: "https://example.com/podcast"
      },
      topics: ["Future of Work", "AI", "Technical Communication"]
    }
  ]

  const upcomingTalks = [
    {
      title: "Measuring Developer Experience Through Documentation",
      event: "DX Summit 2025",
      date: "March 2025",
      location: "Austin, TX",
      status: "confirmed"
    },
    {
      title: "Building Community Through Content",
      event: "Community Summit",
      date: "April 2025",
      location: "Seattle, WA", 
      status: "proposed"
    }
  ]

  const speakingTopics = [
    "API Documentation & Developer Experience",
    "Technical Writing & Content Strategy",
    "Developer Relations & Community Building",
    "Observability & Monitoring",
    "Docs-as-Code & Automation",
    "Career Transitions in Tech",
    "Remote Work & Distributed Teams",
    "Open Source Documentation"
  ]

  return (
    <div className="mx-auto max-w-4xl">
      <PageHeader title="Speaking & talks">
        Sharing insights on technical communication, developer experience, and building better documentation.
      </PageHeader>

      <aside aria-labelledby="invite" className="mb-12 flex flex-col items-start justify-between gap-4 rounded-xl border border-primary/40 bg-primary/10 p-5 sm:flex-row sm:items-center sm:p-6">
        <div>
          <h2 id="invite" className="font-semibold">Interested in having me speak?</h2>
          <p className="mt-1 text-sm text-muted-foreground">
            I'd love to share my experience with your audience. Let's discuss how I can contribute to your event.
          </p>
        </div>
        <Button asChild className="w-full shrink-0 sm:w-auto">
          <a href="mailto:caitlinhalla@gmail.com?subject=Speaking Inquiry">
            <Mail aria-hidden="true" />
            Email about speaking
          </a>
        </Button>
      </aside>

      <section aria-labelledby="recent" className="mb-12 sm:mb-16">
        <h2 id="recent" className="mb-5 text-2xl font-semibold tracking-tight sm:text-3xl">Recent talks</h2>
        <ul className="space-y-5">
          {talks.map((talk) => {
            const TypeIcon = typeIcons[talk.type]
            return (
              <li key={talk.title}>
                <Card className="gap-4">
                  <CardHeader>
                    <div className="flex flex-col gap-2 sm:flex-row sm:items-start sm:justify-between">
                      <CardTitle className="text-lg leading-snug sm:text-xl">{talk.title}</CardTitle>
                      <div className="order-first flex flex-wrap gap-1.5 sm:order-none sm:shrink-0">
                        <Badge variant="secondary" className="capitalize">
                          <TypeIcon aria-hidden="true" />
                          {talk.type}
                        </Badge>
                        <Badge variant="outline">{talk.audience}</Badge>
                      </div>
                    </div>
                    <CardDescription className="flex flex-col gap-x-4 gap-y-1 text-sm sm:flex-row sm:flex-wrap">
                      <span className="font-medium text-foreground">{talk.event}</span>
                      <span className="flex items-center gap-1.5">
                        <Calendar className="size-3.5" aria-hidden="true" />
                        {talk.date}
                      </span>
                      <span className="flex items-center gap-1.5">
                        <MapPin className="size-3.5" aria-hidden="true" />
                        {talk.location}
                      </span>
                    </CardDescription>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <p className="leading-relaxed">{talk.description}</p>
                    <ul className="flex flex-wrap gap-1.5" aria-label="Topics">
                      {talk.topics.map((topic) => (
                        <li key={topic}>
                          <Badge variant="secondary">{topic}</Badge>
                        </li>
                      ))}
                    </ul>
                    {talk.links && (
                      <div className="flex flex-wrap gap-2">
                        {talk.links.slides && (
                          <Button variant="outline" size="sm" asChild>
                            <ExternalLink href={talk.links.slides}>
                              <FileText aria-hidden="true" />
                              Slides
                            </ExternalLink>
                          </Button>
                        )}
                        {talk.links.recording && (
                          <Button variant="outline" size="sm" asChild>
                            <ExternalLink href={talk.links.recording}>
                              <Play aria-hidden="true" />
                              Recording
                            </ExternalLink>
                          </Button>
                        )}
                        {talk.links.blog && (
                          <Button variant="outline" size="sm" asChild>
                            <ExternalLink href={talk.links.blog}>
                              <ExternalLinkIcon aria-hidden="true" />
                              Blog post
                            </ExternalLink>
                          </Button>
                        )}
                      </div>
                    )}
                  </CardContent>
                </Card>
              </li>
            )
          })}
        </ul>
      </section>

      <section aria-labelledby="upcoming" className="mb-12 sm:mb-16">
        <h2 id="upcoming" className="mb-5 text-2xl font-semibold tracking-tight sm:text-3xl">Upcoming</h2>
        <ul className="space-y-3">
          {upcomingTalks.map((talk) => (
            <li key={talk.title} className="flex flex-col justify-between gap-3 rounded-xl border border-dashed p-5 sm:flex-row sm:items-center">
              <div>
                <h3 className="font-semibold">{talk.title}</h3>
                <p className="mt-1 text-sm text-muted-foreground">
                  {talk.event}, {talk.date}, {talk.location}
                </p>
              </div>
              <Badge variant={talk.status === "confirmed" ? "default" : "outline"} className="capitalize">
                {talk.status}
              </Badge>
            </li>
          ))}
        </ul>
      </section>

      <section aria-labelledby="topics">
        <h2 id="topics" className="mb-5 text-2xl font-semibold tracking-tight sm:text-3xl">Speaking topics</h2>
        <p className="mb-4 max-w-prose text-muted-foreground">
          I enjoy speaking about the intersection of technology and communication. Here are some topics I'm passionate about:
        </p>
        <BulletList items={speakingTopics} className="grid gap-x-8 sm:grid-cols-2" />
      </section>
    </div>
  )
}
