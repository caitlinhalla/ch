import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { BulletList } from "@/components/BulletList"
import { ExternalLink } from "@/components/ExternalLink"
import { PageHeader } from "@/components/PageHeader"
import { YouTubeEmbed } from "@/components/YouTubeEmbed"
import { LinkedInVideo } from "@/components/LinkedInVideo"
import { Calendar, MapPin, Users, ExternalLink as ExternalLinkIcon, Play, FileText, Mail, Radio, Presentation, Video, GraduationCap, CalendarDays, type LucideIcon } from "lucide-react"

interface Talk {
  title: string
  event: string
  date: string
  location: string
  type: "conference" | "webinar" | "podcast" | "workshop" | "meetup" | "video" | "course"
  /** Optional: who was in the room, e.g. "Splunk customers" */
  audience?: string
  /** Optional YouTube video ID to embed */
  youtubeId?: string
  /** Optional LinkedIn post activity ID; these are featured at the top of the page */
  linkedinActivityId?: string
  description: string
  links?: {
    slides?: string
    recording?: string
    blog?: string
    event?: string
  }
  topics: string[]
}

const typeIcons: Record<Talk["type"], LucideIcon> = {
  conference: Presentation,
  webinar: Play,
  podcast: Radio,
  workshop: FileText,
  meetup: Users,
  video: Video,
  course: GraduationCap,
}

export default function Speaking() {
  const talks: Talk[] = [
    {
      title: "SPL It Out: Tokenomics at .conf26",
      event: "Splunk .conf26",
      date: "October 2026",
      location: "Online",
      type: "video",
      linkedinActivityId: "7516196132763492352",
      description: "A short explainer on Tokenomics in Splunk Agent Observability: one view of usage, adoption, and cost across AI coding assistants and LLM providers.",
      links: {
        recording: "https://www.linkedin.com/posts/splunk_spl-it-out-tokenomics-at-conf26-activity-7516196132763492352-KLZG",
      },
      topics: ["AI Observability", "Cost Management", "LLMs"],
    },
    {
      title: "SPL It Out: Agent Observability at .conf26",
      event: "Splunk .conf26",
      date: "September 2026",
      location: "Online",
      type: "video",
      linkedinActivityId: "7511122699700785153",
      description: "Observe, evaluate, guardrail: how Splunk Agent Observability helps teams trust what their AI agents do in production.",
      links: {
        recording: "https://www.linkedin.com/posts/splunk_spl-it-out-agent-observability-at-conf26-activity-7511122699700785153-O_-c",
      },
      topics: ["AI Agents", "Observability", "Guardrails"],
    },
    {
      title: "I got Claude certified so you don't have to (5 tips)",
      event: "Caitlin Decodes on YouTube",
      date: "June 2026",
      location: "Online",
      type: "video",
      description: "Five tips from earning a Claude certification, in under a minute and a half.",
      links: { recording: "https://www.youtube.com/shorts/w2dm6looHzs" },
      topics: ["AI", "Learning"],
    },
    {
      title: "Anthropic + OpenTelemetry: instrumenting an AI agent in 90 seconds",
      event: "Caitlin Decodes on YouTube",
      date: "May 2026",
      location: "Online",
      type: "video",
      description: "A 90-second walkthrough of adding OpenTelemetry to an AI agent built on the Anthropic API.",
      links: { recording: "https://www.youtube.com/shorts/is1XoGc45So" },
      topics: ["OpenTelemetry", "AI Agents", "Anthropic API"],
    },
    {
      title: "I added OpenTelemetry to my AI agent (the bottleneck surprised me)",
      event: "Caitlin Decodes on YouTube",
      date: "May 2026",
      location: "Online",
      type: "video",
      description: "What tracing my own AI agent with OpenTelemetry showed about where its time actually goes.",
      links: { recording: "https://www.youtube.com/shorts/IbMGBueUJD4" },
      topics: ["OpenTelemetry", "AI Agents", "Tracing"],
    },
    {
      title: "Simplifying Observability for Java Microservices in Kubernetes",
      event: "Splunk hands-on workshop",
      date: "March 2025",
      location: "Virtual",
      type: "workshop",
      description: "Attendees deployed an uninstrumented Java microservices app, installed the Splunk OpenTelemetry Collector, turned on automatic discovery and instrumentation, and explored AlwaysOn Profiling and database query performance. Co-presented with Mike Simon.",
      links: {
        event: "https://discover.splunk.com/Simplifying-Observability-for-Java-Microservices-in-Kubernetes-Mar25.html",
      },
      topics: ["OpenTelemetry", "Kubernetes", "Java", "APM"],
    },
    {
      title: "Observability for Java: Automatic Discovery and Instrumentation in Kubernetes",
      event: "Splunk interactive workshop series",
      date: "2025",
      location: "Virtual",
      type: "workshop",
      description: "A follow-up workshop covering the OpenTelemetry Collector, annotation-based auto-instrumentation, APM, profiling, Log Observer Connect, and Real User Monitoring. Co-presented with Mike Simon and Moss Normand.",
      links: {
        event: "https://discover.splunk.com/Observability-for-Java-Automatic-Discovery-and-Instrumentation-in-Kubernetes.html",
      },
      topics: ["OpenTelemetry", "Kubernetes", "Java", "RUM"],
    },
    {
      title: "Tips for Technical Interviewing Success",
      event: "YearOne",
      date: "July 2023",
      location: "Online course",
      type: "course",
      description: "A script and video lesson that walks early-career engineers through the technical interview process, with concrete steps to prepare and succeed.",
      topics: ["Early-Career Engineers", "Interviewing"],
    },
    {
      title: "How to Get Unstuck",
      event: "YearOne and Madecraft",
      date: "April 2023",
      location: "Online course",
      type: "course",
      description: "A course for newly hired engineers on recognizing when they're stuck, with practical techniques to get moving again and avoid getting stuck in the first place.",
      topics: ["Early-Career Engineers", "Problem Solving"],
    },
    {
      title: "Exploring Data with NerdGraph",
      event: "New Relic Nerd Days",
      date: "2020",
      location: "Online",
      type: "conference",
      description: "How to explore and query New Relic data through NerdGraph, the GraphQL API my team built.",
      topics: ["GraphQL", "APIs", "New Relic"],
    },
    {
      title: "How to Get Started with NerdGraph API Explorer",
      event: "New Relic YouTube",
      date: "May 2020",
      location: "Online",
      type: "video",
      description: "How to query New Relic data through NerdGraph, the company's GraphQL API, using the NerdGraph API Explorer.",
      youtubeId: "nPPQNS_AAIU",
      links: { recording: "https://www.youtube.com/watch?v=nPPQNS_AAIU" },
      topics: ["GraphQL", "APIs", "New Relic"],
    },
    {
      title: "Getting Started with NerdGraph",
      event: "New Relic internal UI Conference",
      date: "2019",
      location: "Internal",
      type: "conference",
      audience: "New Relic engineers",
      description: "An introduction to NerdGraph for the New Relic engineers adopting it.",
      topics: ["GraphQL", "APIs", "Developer adoption"],
    },
  ]

  const featured = talks.flatMap(({ linkedinActivityId, ...talk }) => (linkedinActivityId ? [{ ...talk, linkedinActivityId }] : []))
  const others = talks.filter((talk) => !talk.linkedinActivityId)

  const speakingTopics = [
    "OpenTelemetry and getting started with observability",
    "Kubernetes monitoring and troubleshooting",
    "Observability for AI agents and LLMs",
    "Designing and supporting developer-facing APIs",
    "Developer education and technical writing",
    "Your first open source contribution",
    "Career changes into tech, from teacher to developer",
  ]

  return (
    <div className="mx-auto max-w-4xl">
      <PageHeader title="Speaking & talks">
        Workshops, videos, conference talks, and courses on observability, OpenTelemetry, GraphQL APIs, and growing as a developer.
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

      <section aria-labelledby="featured" className="mb-12 sm:mb-16">
        <h2 id="featured" className="mb-2 font-display text-2xl font-semibold sm:text-3xl">Featured: SPL It Out at .conf26</h2>
        <p className="mb-6 max-w-prose text-muted-foreground">
          Two short videos I filmed with Splunk at .conf26, explaining new Agent Observability features.
        </p>
        <ul className="grid gap-8 sm:grid-cols-2">
          {featured.map((talk) => (
            <li key={talk.title} className="flex flex-col gap-4">
              <LinkedInVideo activityId={talk.linkedinActivityId} title={talk.title} className="max-w-xs" showTitle={false} />
              <div className="max-w-xs">
                <h3 className="text-lg leading-snug font-semibold">{talk.title}</h3>
                <p className="mt-1 text-sm text-muted-foreground">{talk.date}</p>
                <p className="mt-2 leading-relaxed">{talk.description}</p>
              </div>
            </li>
          ))}
        </ul>
      </section>

      <section aria-labelledby="recent" className="mb-12 sm:mb-16">
        <h2 id="recent" className="mb-5 font-display text-2xl font-semibold sm:text-3xl">Workshops, courses & videos</h2>
        <ul className="space-y-5">
          {others.map((talk) => {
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
                        {talk.audience && <Badge variant="outline">{talk.audience}</Badge>}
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
                    {talk.youtubeId && <YouTubeEmbed id={talk.youtubeId} title={talk.title} />}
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
                              Watch
                            </ExternalLink>
                          </Button>
                        )}
                        {talk.links.event && (
                          <Button variant="outline" size="sm" asChild>
                            <ExternalLink href={talk.links.event}>
                              <CalendarDays aria-hidden="true" />
                              Event page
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

      <section aria-labelledby="topics">
        <h2 id="topics" className="mb-5 font-display text-2xl font-semibold sm:text-3xl">Speaking topics</h2>
        <p className="mb-4 max-w-prose text-muted-foreground">
          I enjoy speaking about the intersection of technology and communication. Here are some topics I'm passionate about:
        </p>
        <BulletList items={speakingTopics} className="grid gap-x-8 sm:grid-cols-2" />
      </section>
    </div>
  )
}
