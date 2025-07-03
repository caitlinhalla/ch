import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { ExternalLink } from "lucide-react"
import type { BlogPost } from "@/types/BlogPost"
import { BlogPostCard } from "@/components/BlogPostCard"

interface BlogPostsByPlatform {
  splunkCommunity: BlogPost[]
  splunk: BlogPost[]
  newRelic: BlogPost[]
}

export default function Writing() {
  const blogPostsByPlatform: BlogPostsByPlatform = {
    splunkCommunity: [
      {
        "title": "Splunk Observability Cloud's AI Assistant in Action Series: Onboarding New Hires & Users of Splunk Observability Cloud",
        "description": "This series provides practical, real-time examples demonstrating how to use the Splunk AI Assistant effectively in Splunk Observability Cloud. In this fifth post, we'll see how the AI Assistant simplifies the process of onboarding new hires or those new to Splunk Observability Cloud.",
        "date": "June 27, 2025",
        "readTime": "Not available",
        "tags": [],
        "link": "https://community.splunk.com/t5/Community-Blog/Splunk-Observability-Cloud-s-AI-Assistant-in-Action-Series/ba-p/747437"
      },
      {
        "title": "Splunk Observability Cloud's AI Assistant in Action Series: Explaining Metrics and Providing Feedback",
        "description": "This series provides practical, real-time examples demonstrating how to use the Splunk AI Assistant effectively in Splunk Observability Cloud. In this fourth post, we'll see how the AI Assistant can help us dig into unfamiliar metrics and provide real-time, contextual feedback so we can easily analyze our data and troubleshoot faster.",
        "date": "June 19, 2025",
        "readTime": "Not available",
        "tags": [],
        "link": "https://community.splunk.com/t5/Community-Blog/Splunk-Observability-Cloud-s-AI-Assistant-in-Action-Series/ba-p/747422"
      },
      {
        "title": "Splunk Observability Cloud's AI Assistant in Action Series: Auditing Compliance and Cost",
        "description": "This series provides practical, real-time examples demonstrating how to use the Splunk AI Assistant effectively in Splunk Observability Cloud. In this third post, we'll see how the AI Assistant can help maintain organizational compliance and manage infrastructure costs.",
        "date": "June 16, 2025",
        "readTime": "Not available",
        "tags": [],
        "link": "https://community.splunk.com/t5/Community-Blog/Splunk-Observability-Cloud-s-AI-Assistant-in-Action-Series/ba-p/747028"
      },
      {
        "title": "Splunk Observability Cloud's AI Assistant in Action Series: Analyzing and Troubleshooting in Real-Time",
        "description": "This series provides practical, real-time examples demonstrating how to use the Splunk AI Assistant effectively in Splunk Observability Cloud. In this second post, we'll use the AI Assistant to perform detailed root cause analysis and analyze service performance and deployment impacts.",
        "date": "June 5, 2025",
        "readTime": "Not available",
        "tags": [],
        "link": "https://community.splunk.com/t5/Community-Blog/Splunk-Observability-Cloud-s-AI-Assistant-in-Action-Series/ba-p/747021"
      },
      {
        "title": "Splunk AppDynamics with Cisco Secure Application",
        "description": "In this walkthrough, we'll check out the awesome capabilities of Splunk AppDynamics with Cisco Secure Application and see how they can be used to secure your applications at runtime, every time.",
        "date": "June 4, 2025",
        "readTime": "Not available",
        "tags": [],
        "link": "https://community.splunk.com/t5/Community-Blog/Splunk-AppDynamics-with-Cisco-Secure-Application/ba-p/740854"
      },
      {
        "title": "Splunk Observability Cloud's AI Assistant in Action Series: Identifying Unknown Unknowns",
        "description": "This series provides practical, real-time examples demonstrating how to use the Splunk AI Assistant effectively in Splunk Observability Cloud. In this first post, you'll learn how the AI Assistant can quickly identify unknown issues in your environment.",
        "date": "May 29, 2025",
        "readTime": "Not available",
        "tags": [],
        "link": "https://community.splunk.com/t5/Community-Blog/Splunk-Observability-Cloud-s-AI-Assistant-in-Action-Series/ba-p/746859"
      },
      {
        "title": "Incident Response: Reduce Incident Recurrence with Automated Ticket Creation",
        "description": "Jump into the Don't Repeat Incident (DRI) culture with Splunk Observability Cloud webhooks and integrations.",
        "date": "January 30, 2025",
        "readTime": "Not available",
        "tags": [],
        "link": "https://community.splunk.com/t5/Community-Blog/Incident-Response-Reduce-Incident-Recurrence-with-Automated/ba-p/709898"
      },
      {
        "title": "Logs to Metrics",
        "description": "The whats, whys, and hows of converting logs to metrics using the OpenTelemetry Collector.",
        "date": "January 13, 2025",
        "readTime": "Not available",
        "tags": [],
        "link": "https://community.splunk.com/t5/Community-Blog/Logs-to-Metrics/ba-p/709129"
      },
      {
        "title": "Exploring the OpenTelemetry Collector's Kubernetes annotation-based discovery",
        "description": "Lower configuration maintenance costs and future-proof Kubernetes observability with the OpenTelemetry Collector's new feature that declaratively configures the K8s observer and receiver creators for automatic workload discovery.",
        "date": "February 20, 2025",
        "readTime": "Not available",
        "tags": [],
        "link": "https://community.splunk.com/t5/Community-Blog/Exploring-the-OpenTelemetry-Collector-s-Kubernetes-annotation/ba-p/712144"
      },
      {
        "title": "Easily Improve Agent Saturation with the Splunk Add-on for OpenTelemetry Collector",
        "description": "An overview of agent saturation, how to measure it, and how to increase it using the Splunk Add-on for OpenTelemetry Collector.",
        "date": "January 16, 2025",
        "readTime": "Not available",
        "tags": [],
        "link": "https://community.splunk.com/t5/Community-Blog/Easily-Improve-Agent-Saturation-with-the-Splunk-Add-on-for/ba-p/708452"
      },
      {
        "title": "Detector Best Practices: Static Thresholds",
        "description": "There's a time and a place for static thresholds. Let's explore when to use them, when not to, and what alternatives can help you build out a robust observability solution.",
        "date": "January 9, 2025",
        "readTime": "Not available",
        "tags": [],
        "link": "https://community.splunk.com/t5/Community-Blog/Detector-Best-Practices-Static-Thresholds/ba-p/707081"
      },
      {
        "title": "SignalFlow: What? Why? How?",
        "description": "What's SignalFlow, why would you use it, and how do you use it? Read on to customize your monitoring game and up-level your Splunk Observability Cloud analytics.",
        "date": "December 12, 2024",
        "readTime": "Not available",
        "tags": [],
        "link": "https://community.splunk.com/t5/Community-Blog/SignalFlow-What-Why-How/ba-p/706421"
      },
      {
        "title": "Observability protocols to know about",
        "description": "Demystify observability protocols with our breakdown of some of the most popular.",
        "date": "December 5, 2024",
        "readTime": "Not available",
        "tags": [],
        "link": "https://community.splunk.com/t5/Community-Blog/Observability-protocols-to-know-about/ba-p/705739"
      },
      {
        "title": "Monitoring Amazon Elastic Kubernetes Service (EKS)",
        "description": "Learn how to integrate Amazon Elastic Kubernetes Service (EKS) with Splunk Observability Cloud to unify your observability solution, more easily detect incidents, and resolve them faster (without having to navigate between different observability platforms).",
        "date": "2025-05-13",
        "readTime": "Not available",
        "tags": [],
        "link": "https://community.splunk.com/t5/Community-Blog/Monitoring-Amazon-Elastic-Kubernetes-Service-EKS/ba-p/704876"
      },
      {
        "title": "Alerting Best Practices: How to Create Good Detectors",
        "description": "Detectors and alerts should improve system resiliency, aid in troubleshooting, and only wake people up in the middle of the night if there's an actionable emergency. Implement these alerting best practices to prevent detectors and the alerts they trigger from working against you.",
        "date": "2025-05-13",
        "readTime": "Not available",
        "tags": [],
        "link": "https://community.splunk.com/t5/Community-Blog/Alerting-Best-Practices-How-to-Create-Good-Detectors/ba-p/704333"
      },
      {
        "title": "Monitoring MariaDB and MySQL",
        "description": "We've looked at configuring the OpenTelemetry Collector to receive and export PostgreSQL telemetry data, now let's look at how to do the same for MariaDB (and MySQL).",
        "date": "2024-12-02",
        "readTime": "Not available",
        "tags": [],
        "link": "https://community.splunk.com/t5/Community-Blog/Monitoring-MariaDB-and-MySQL/ba-p/703731"
      },
      {
        "title": "How to Monitor Google Kubernetes Engine (GKE)",
        "description": "Learn how to integrate Google Kubernetes Engine with Splunk Observability Cloud to gain a unified observability solution with visibility into all your application's resources – no matter where they live.",
        "date": "2025-05-13",
        "readTime": "Not available",
        "tags": [],
        "link": "https://community.splunk.com/t5/Community-Blog/How-to-Monitor-Google-Kubernetes-Engine-GKE/ba-p/703186"
      },
      {
        "title": "Best Practices for Managing Data Volume with the OpenTelemetry Collector",
        "description": "Interested in improving the power of your metrics for better application reliability and performance? Want to reduce backend observability storage costs while doing it? Check out these best practices for managing metric data pipelines and minimizing metric data noise using OpenTelemetry processors.",
        "date": "2025-05-13",
        "readTime": "Not available",
        "tags": [],
        "link": "https://community.splunk.com/t5/Community-Blog/Best-Practices-for-Managing-Data-Volume-with-the-OpenTelemetry/ba-p/702443"
      },
      {
        "title": "Let's Talk Terraform",
        "description": "Interested in improving consistency across your observability platform? Want to increase development and incident resolution speed? Deploying your observability configurations via Terraform has a ton of benefits. Read on to see how Observability as Code can help!",
        "date": "2025-05-13",
        "readTime": "Not available",
        "tags": [],
        "link": "https://community.splunk.com/t5/Community-Blog/Let-s-Talk-Terraform/ba-p/700024"
      }
    ],
    splunk: [
      {
        title: "Database Monitoring: The Complete Guide",
        description: "In this comprehensive article, we'll look at the importance of database monitoring.",
        date: "April 23, 2025",
        readTime: "7 min read",
        tags: ["splunk observability cloud"],
        link: "https://www.splunk.com/en_us/blog/learn/database-monitoring.html"
      }, {
        title: "API Monitoring Explained: How To Monitor APIs Today",
        description: "TODO",
        date: "March 26, 2025",
        readTime: "8 min read",
        tags: ["splunk observability cloud"],
        link: "https://www.splunk.com/en_us/blog/learn/api-monitoring.html"
      }, {
        title: "How Logging Works in Kubernetes: Challenges, Approaches, and Solutions for K8s Logging",
        description: "TODO",
        date: "February 13, 2025",
        readTime: "5 min read",
        tags: ["kubernetes", "k8s", "splunk observability cloud"],
        link: "https://www.splunk.com/en_us/blog/learn/kubernetes-logging.html"
      }, {
        title: "How To Monitor Kubernetes with Splunk Infrastructure Monitoring",
        description: "TODO",
        date: "February 10, 2025",
        readTime: "6 min read",
        tags: ["kubernetes", "k8s", "splunk observability cloud"],
        link: "https://www.splunk.com/en_us/blog/observability/kubernetes-monitoring-splunk.html"
      }, {
        title: "Kubernetes Monitoring: The Ultimate Guide",
        description: "TODO",
        date: "January 31, 2025",
        readTime: "7 min read",
        tags: ["kubernetes", "k8s", "splunk observability cloud"],
        link: "https://www.splunk.com/en_us/blog/learn/kubernetes-monitoring.html"
      }],
    newRelic: [
      {
        title: "I Don't Need to Know This (Yet): Six Tips to Help New Engineers Navigate Unfamiliar Concepts",
        description: "As an early-career engineer, I sometimes feel overwhelmed drinking from the firehose of new information. After talking to one of my teammates on the Unified API team about how I was feeling, they shared a phrase with me, and it's been helping me keep my cool ever since: I'm not expected to know this yet.",
        date: "November 5, 2019",
        readTime: "6 min read",
        tags: ["EarlyCareer", "Development"],
        link: "https://newrelic.com/blog/nerd-life/early-career-engineer-tips"
      },
      {
        title: "Meet Chaos Panda: How New Relic Does Chaos Engineering With the GraphQL API",
        description: "At New Relic, chaos engineering is used as a proactive strategy to improve system reliability. By carefully and deliberately injecting failures, teams can observe how systems respond to stress and prepare for real-world outages. This approach is not about causing chaos, but about thoughtful, controlled experimentation to strengthen resilience. Recently, New Relic's Unified API team applied this methodology to their GraphQL API, humorously nicknaming their internal tool “Chaos Panda”—a playful nod to Netflix's Chaos Monkey.",
        date: "March 25, 2019",
        readTime: "4 min read",
        tags: ["Testing", "TDD", "Architecture"],
        link: "https://newrelic.com/blog/how-to-relic/graphql-chaos-engineering"
      },
    ]
  }

  return (
    <div className="max-w-4xl mx-auto">
      <div className="mb-6 sm:mb-8">
        <h1 className="text-2xl sm:text-3xl font-bold mb-2">Writing</h1>
        <p className="text-sm sm:text-base text-muted-foreground">
          Developer advocacy, technical content, and insights on making technology accessible.
        </p>
      </div>

      <Tabs defaultValue="splunkCommunity" className="w-full">
        <TabsList className="grid w-full grid-cols-3">
          <TabsTrigger value="splunkCommunity">Splunk Community</TabsTrigger>
          <TabsTrigger value="splunk">Splunk</TabsTrigger>
          <TabsTrigger value="newRelic">New Relic</TabsTrigger>
        </TabsList>

        <TabsContent value="splunkCommunity" className="mt-6">
          <div className="grid gap-4 sm:gap-6">
            {blogPostsByPlatform.splunkCommunity.map((post, index) => (
              <BlogPostCard key={index} post={post} />
            ))}
          </div>
        </TabsContent>

        <TabsContent value="splunk" className="mt-6">
          <div className="grid gap-4 sm:gap-6">
            {blogPostsByPlatform.splunk.map((post, index) => (
              <BlogPostCard key={index} post={post} />
            ))}
          </div>
        </TabsContent>

        <TabsContent value="newRelic" className="mt-6">
          <div className="grid gap-4 sm:gap-6">
            {blogPostsByPlatform.newRelic.map((post, index) => (
              <BlogPostCard key={index} post={post} />
            ))}
          </div>
        </TabsContent>
      </Tabs>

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
              <a href="https://community.splunk.com/t5/forums/recentpostspage/post-type/thread/user-id/269842" target="_blank" rel="noopener noreferrer">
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
