import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Calendar, Clock, ExternalLink } from "lucide-react"

interface BlogPost {
  title: string
  description: string
  date: string
  readTime: string
  tags: string[]
  link: string
}

export default function Writing() {
  const blogPosts: BlogPost[] = [
    {
      title: "New in Splunk Observability Cloud: Enhancements to HTTP Check and API Testing",
      description: "Explore the latest improvements to HTTP check monitoring and API testing capabilities in Splunk Observability Cloud, including enhanced error handling and debugging features.",
      date: "December 12, 2024",
      readTime: "5 min read",
      tags: ["Observability", "API Testing", "Monitoring"],
      link: "https://www.splunk.com/en_us/blog/platform/new-in-splunk-observability-cloud-enhancements-to-http-check-and-api-testing.html"
    },
    {
      title: "New in Splunk Observability Cloud: November 2024",
      description: "Discover the latest features and improvements rolled out in Splunk Observability Cloud during November 2024, including new monitoring capabilities and user experience enhancements.",
      date: "December 5, 2024",
      readTime: "4 min read",
      tags: ["Observability", "Product Updates", "Monitoring"],
      link: "https://www.splunk.com/en_us/blog/platform/new-in-splunk-observability-cloud-november-2024.html"
    },
    {
      title: "Splunk Observability at AWS re:Invent 2024",
      description: "Learn about Splunk's presence at AWS re:Invent 2024 and the exciting announcements around cloud observability and monitoring solutions.",
      date: "November 21, 2024",
      readTime: "6 min read",
      tags: ["AWS", "re:Invent", "Cloud", "Observability"],
      link: "https://www.splunk.com/en_us/blog/platform/splunk-observability-at-aws-re-invent-2024.html"
    },
    {
      title: "New in Splunk Observability Cloud: October 2024",
      description: "Explore the October 2024 updates to Splunk Observability Cloud, featuring new monitoring tools, improved dashboards, and enhanced alerting capabilities.",
      date: "November 7, 2024",
      readTime: "5 min read",
      tags: ["Observability", "Product Updates", "Dashboards"],
      link: "https://www.splunk.com/en_us/blog/platform/new-in-splunk-observability-cloud-october-2024.html"
    },
    {
      title: "Splunk at DockerCon 2024",
      description: "Discover how Splunk showcased container monitoring and observability solutions at DockerCon 2024, helping developers build better containerized applications.",
      date: "October 24, 2024",
      readTime: "4 min read",
      tags: ["Docker", "Containers", "DevOps", "Observability"],
      link: "https://www.splunk.com/en_us/blog/platform/splunk-at-dockercon-2024.html"
    },
    {
      title: "New in Splunk Observability Cloud: September 2024",
      description: "Check out the September 2024 enhancements to Splunk Observability Cloud, including new integrations, improved performance, and better user workflows.",
      date: "October 3, 2024",
      readTime: "5 min read",
      tags: ["Observability", "Product Updates", "Integrations"],
      link: "https://www.splunk.com/en_us/blog/platform/new-in-splunk-observability-cloud-september-2024.html"
    },
    {
      title: "Splunk at Kafka Summit London 2024",
      description: "Learn about Splunk's participation at Kafka Summit London 2024 and how we're helping organizations monitor and observe their streaming data platforms.",
      date: "September 19, 2024",
      readTime: "4 min read",
      tags: ["Kafka", "Streaming", "Data", "London"],
      link: "https://www.splunk.com/en_us/blog/platform/splunk-at-kafka-summit-london-2024.html"
    },
    {
      title: "New in Splunk Observability Cloud: August 2024",
      description: "Discover the August 2024 updates to Splunk Observability Cloud, featuring enhanced monitoring capabilities and improved developer experience.",
      date: "September 5, 2024",
      readTime: "5 min read",
      tags: ["Observability", "Product Updates", "Developer Experience"],
      link: "https://www.splunk.com/en_us/blog/platform/new-in-splunk-observability-cloud-august-2024.html"
    }
  ]

  return (
    <div className="max-w-4xl mx-auto">
      <div className="mb-6 sm:mb-8">
        <h1 className="text-2xl sm:text-3xl font-bold mb-2">Writing</h1>
        <p className="text-sm sm:text-base text-muted-foreground">
          Developer advocacy, technical content, and insights on making technology accessible.
        </p>
      </div>

      <div className="grid gap-4 sm:gap-6">
        {blogPosts.map((post, index) => (
          <Card key={index} className="hover:shadow-lg transition-shadow">
            <CardHeader className="pb-4">
              <div className="flex justify-between items-start gap-3 sm:gap-4">
                <div className="flex-1 min-w-0">
                  <CardTitle className="text-lg sm:text-xl mb-2">
                    <a
                      href={post.link}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="hover:text-primary transition-colors flex items-start gap-2 leading-tight"
                    >
                      <span className="flex-1">{post.title}</span>
                      <ExternalLink className="h-4 w-4 flex-shrink-0 mt-0.5" />
                    </a>
                  </CardTitle>
                  <CardDescription className="text-sm sm:text-base leading-relaxed">
                    {post.description}
                  </CardDescription>
                </div>
              </div>
            </CardHeader>
            <CardContent className="pt-0">
              <div className="flex flex-col gap-3 sm:gap-4">
                <div className="flex flex-wrap gap-1.5 sm:gap-2">
                  {post.tags.map((tag) => (
                    <Badge key={tag} variant="secondary" className="text-xs">
                      {tag}
                    </Badge>
                  ))}
                </div>
                <div className="flex items-center gap-3 sm:gap-4 text-xs sm:text-sm text-muted-foreground">
                  <span className="flex items-center gap-1">
                    <Calendar className="h-3 w-3" />
                    {post.date}
                  </span>
                  <span className="flex items-center gap-1">
                    <Clock className="h-3 w-3" />
                    {post.readTime}
                  </span>
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      <Card className="mt-6 sm:mt-8 bg-muted/30">
        <CardHeader>
          <CardTitle className="text-lg sm:text-xl">More Writing</CardTitle>
          <CardDescription className="text-sm sm:text-base">
            All my technical content and developer advocacy work:
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="space-y-3">
            <Button variant="outline" className="w-full justify-start text-sm sm:text-base" asChild>
              <a href="https://www.splunk.com/en_us/blog/author/challa.html" target="_blank" rel="noopener noreferrer">
                <ExternalLink className="mr-2 h-4 w-4" />
                Splunk Blog - All Posts
              </a>
            </Button>
            <p className="text-xs sm:text-sm text-muted-foreground mt-4 leading-relaxed">
              I write about observability, developer experience, API documentation, and making complex technical concepts accessible to all audiences.
            </p>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}