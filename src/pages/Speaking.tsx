import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Calendar, MapPin, Users, ExternalLink, Play, FileText } from "lucide-react"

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

  const getTypeIcon = (type: Talk['type']) => {
    switch (type) {
      case 'conference': return <Users className="h-4 w-4" />
      case 'webinar': return <Play className="h-4 w-4" />
      case 'podcast': return <Play className="h-4 w-4" />
      case 'workshop': return <FileText className="h-4 w-4" />
      case 'meetup': return <Users className="h-4 w-4" />
      default: return <Users className="h-4 w-4" />
    }
  }

  const getTypeColor = (type: Talk['type']) => {
    switch (type) {
      case 'conference': return 'bg-blue-100 text-blue-800'
      case 'webinar': return 'bg-green-100 text-green-800'
      case 'podcast': return 'bg-purple-100 text-purple-800'
      case 'workshop': return 'bg-orange-100 text-orange-800'
      case 'meetup': return 'bg-pink-100 text-pink-800'
      default: return 'bg-gray-100 text-gray-800'
    }
  }

  return (
    <div className="max-w-4xl mx-auto">
      <div className="mb-6 sm:mb-8">
        <h1 className="text-2xl sm:text-3xl font-bold mb-2">Speaking & Talks</h1>
        <p className="text-sm sm:text-base text-muted-foreground">
          Sharing insights on technical communication, developer experience, and building better documentation.
        </p>
      </div>

      {/* Speaking Inquiry CTA */}
      <Card className="mb-6 sm:mb-8 bg-primary/5 border-primary/20">
        <CardContent className="pt-4 sm:pt-6">
          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
            <div className="flex-1">
              <h3 className="font-semibold mb-1 text-sm sm:text-base">Interested in having me speak?</h3>
              <p className="text-xs sm:text-sm text-muted-foreground">
                I'd love to share my experience with your audience. Let's discuss how I can contribute to your event.
              </p>
            </div>
            <Button asChild className="w-full sm:w-auto">
              <a href="mailto:caitlinhalla@gmail.com?subject=Speaking Inquiry">
                Contact Me
              </a>
            </Button>
          </div>
        </CardContent>
      </Card>

      {/* Past Talks */}
      <section className="mb-8 sm:mb-12">
        <h2 className="text-xl sm:text-2xl font-semibold mb-4 sm:mb-6">Recent Talks</h2>
        <div className="space-y-4 sm:space-y-6">
          {talks.map((talk, index) => (
            <Card key={index} className="hover:shadow-lg transition-shadow">
              <CardHeader className="pb-4">
                <div className="flex flex-col gap-3">
                  <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-2">
                    <div className="flex-1 min-w-0">
                      <CardTitle className="text-lg sm:text-xl leading-tight">{talk.title}</CardTitle>
                      <CardDescription className="flex flex-col sm:flex-row sm:items-center gap-2 mt-1">
                        <span className="flex items-center gap-1 text-xs sm:text-sm font-medium">
                          {getTypeIcon(talk.type)}
                          {talk.event}
                        </span>
                        <span className="hidden sm:inline">•</span>
                        <span className="flex items-center gap-1 text-xs sm:text-sm">
                          <Calendar className="h-3 w-3" />
                          {talk.date}
                        </span>
                        <span className="hidden sm:inline">•</span>
                        <span className="flex items-center gap-1 text-xs sm:text-sm">
                          <MapPin className="h-3 w-3" />
                          {talk.location}
                        </span>
                      </CardDescription>
                    </div>
                    <div className="flex items-center gap-2">
                      <Badge 
                        variant="secondary" 
                        className={`text-xs ${getTypeColor(talk.type)}`}
                      >
                        {talk.type}
                      </Badge>
                      <Badge variant="outline" className="text-xs">
                        {talk.audience}
                      </Badge>
                    </div>
                  </div>
                </div>
              </CardHeader>
              <CardContent className="pt-0">
                <p className="text-xs sm:text-sm text-muted-foreground mb-4 leading-relaxed">
                  {talk.description}
                </p>
                
                <div className="flex flex-col gap-3">
                  <div className="flex flex-wrap gap-1.5 sm:gap-2">
                    {talk.topics.map((topic) => (
                      <Badge key={topic} variant="secondary" className="text-xs">
                        {topic}
                      </Badge>
                    ))}
                  </div>
                  
                  {talk.links && (
                    <div className="flex flex-wrap gap-2">
                      {talk.links.slides && (
                        <Button variant="outline" size="sm" asChild>
                          <a href={talk.links.slides} target="_blank" rel="noopener noreferrer">
                            <FileText className="mr-1 h-3 w-3" />
                            Slides
                          </a>
                        </Button>
                      )}
                      {talk.links.recording && (
                        <Button variant="outline" size="sm" asChild>
                          <a href={talk.links.recording} target="_blank" rel="noopener noreferrer">
                            <Play className="mr-1 h-3 w-3" />
                            Recording
                          </a>
                        </Button>
                      )}
                      {talk.links.blog && (
                        <Button variant="outline" size="sm" asChild>
                          <a href={talk.links.blog} target="_blank" rel="noopener noreferrer">
                            <ExternalLink className="mr-1 h-3 w-3" />
                            Blog Post
                          </a>
                        </Button>
                      )}
                    </div>
                  )}
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </section>

      {/* Upcoming Talks */}
      <section className="mb-8 sm:mb-12">
        <h2 className="text-xl sm:text-2xl font-semibold mb-4 sm:mb-6">Upcoming</h2>
        <div className="space-y-3 sm:space-y-4">
          {upcomingTalks.map((talk, index) => (
            <Card key={index} className="border-dashed">
              <CardContent className="pt-4 sm:pt-6">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                  <div className="flex-1">
                    <h3 className="font-semibold text-sm sm:text-base">{talk.title}</h3>
                    <p className="text-xs sm:text-sm text-muted-foreground">
                      {talk.event} • {talk.date} • {talk.location}
                    </p>
                  </div>
                  <Badge 
                    variant={talk.status === 'confirmed' ? 'default' : 'secondary'}
                    className="text-xs w-fit"
                  >
                    {talk.status}
                  </Badge>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </section>

      {/* Speaking Topics */}
      <section>
        <h2 className="text-xl sm:text-2xl font-semibold mb-4 sm:mb-6">Speaking Topics</h2>
        <Card>
          <CardContent className="pt-4 sm:pt-6">
            <p className="text-xs sm:text-sm text-muted-foreground mb-4">
              I enjoy speaking about the intersection of technology and communication. Here are some topics I'm passionate about:
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 sm:gap-3">
              {speakingTopics.map((topic, index) => (
                <div key={index} className="flex items-start">
                  <span className="text-primary mr-2 mt-0.5">•</span>
                  <span className="text-xs sm:text-sm">{topic}</span>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </section>
    </div>
  )
}