import { Button } from "@/components/ui/button"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { ExternalLink as ExternalLinkIcon } from "lucide-react"
import type { BlogPost } from "@/types/BlogPost"
import { BlogPostCard } from "@/components/BlogPostCard"
import { ExternalLink } from "@/components/ExternalLink"
import { PageHeader } from "@/components/PageHeader"
import { formatPostDate } from "@/lib/format"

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
      },
      {
        title: "Kubernetes Horizontal Pod Autoscaling",
        description: "Scale Kubernetes workloads with Horizontal Pod Autoscaling and confirm it's working with the Kubernetes Navigator in Splunk Observability Cloud.",
        date: "August 15, 2024",
        readTime: "Not available",
        tags: ["kubernetes"],
        link: "https://community.splunk.com/t5/Community-Blog/Kubernetes-Horizontal-Pod-Autoscaling/ba-p/695886"
      },       {
        title: "OpenTelemetry Configuration & Common Problems",
        description: "A walk through the OpenTelemetry Collector's agent_config.yaml and the configuration problems you're most likely to hit.",
        date: "August 8, 2024",
        readTime: "Not available",
        tags: ["opentelemetry"],
        link: "https://community.splunk.com/t5/Community-Blog/OpenTelemetry-Configuration-amp-Common-Problems/ba-p/695322"
      },       {
        title: "Integrating Kubernetes and Splunk Observability Cloud",
        description: "Connect a Kubernetes environment to Splunk Observability Cloud using the Splunk Distribution of the OpenTelemetry Collector.",
        date: "August 1, 2024",
        readTime: "Not available",
        tags: ["kubernetes", "opentelemetry"],
        link: "https://community.splunk.com/t5/Community-Blog/Integrating-Kubernetes-and-Splunk-Observability-Cloud/ba-p/694608"
      },       {
        title: "Common Failures in a Kubernetes Environment",
        description: "The failures Kubernetes environments run into most, as a first step toward anticipating, detecting, and resolving them.",
        date: "July 25, 2024",
        readTime: "Not available",
        tags: ["kubernetes"],
        link: "https://community.splunk.com/t5/Community-Blog/Common-Failures-in-a-Kubernetes-Environment/ba-p/694338"
      },       {
        title: "Detect and Resolve Issues in a Kubernetes Environment",
        description: "Use Splunk Observability Cloud to make a Kubernetes environment more resilient and find issues faster.",
        date: "July 25, 2024",
        readTime: "Not available",
        tags: ["kubernetes"],
        link: "https://community.splunk.com/t5/Community-Blog/Detect-and-Resolve-Issues-in-a-Kubernetes-Environment/ba-p/694350"
      }
    ],
    splunk: [
      {
        title: "Observability That Works: Understand System Failures and Drive Better Business Outcomes",
        description: "What observability is, how it helps teams understand failures, and how it connects to business outcomes. Co-written with Laiba Siddiqui.",
        date: "January 22, 2026",
        readTime: "Not available",
        tags: ["observability"],
        link: "https://www.splunk.com/en_us/blog/learn/observability.html"
      },       {
        title: "7 Strategic Benefits of Observability for Modern Enterprises",
        description: "The business case for observability, from faster incident response to better customer experience. Co-written with Austin Chia.",
        date: "August 15, 2025",
        readTime: "Not available",
        tags: ["observability"],
        link: "https://www.splunk.com/en_us/blog/learn/observability-benefits.html"
      },       {
        title: "The Complete Guide to CI/CD Pipeline Monitoring: Metrics, Tools, and Best Practices for Delivery Visibility",
        description: "Which CI/CD metrics to track, the tools that help, and practices for getting visibility into your delivery pipeline.",
        date: "July 18, 2025",
        readTime: "Not available",
        tags: ["ci/cd", "observability"],
        link: "https://www.splunk.com/en_us/blog/learn/monitoring-ci-cd.html"
      },       {
        title: "Observability as Code: Why You Should Use OaC",
        description: "How managing monitoring config in version control, for example with Terraform, keeps observability consistent, with tips for adopting it gradually.",
        date: "July 14, 2025",
        readTime: "Not available",
        tags: ["terraform", "observability as code"],
        link: "https://www.splunk.com/en_us/blog/learn/observability-as-code-oac.html"
      }, {
        title: "Database Monitoring: The Complete Guide",
        description: "In this comprehensive article, we'll look at the importance of database monitoring.",
        date: "April 23, 2025",
        readTime: "7 min read",
        tags: ["splunk observability cloud"],
        link: "https://www.splunk.com/en_us/blog/learn/database-monitoring.html"
      }, {
        title: "API Monitoring Explained: How To Monitor APIs Today",
        description: "An explainer on what API monitoring covers, which metrics matter, and how to monitor APIs today.",
        date: "March 26, 2025",
        readTime: "8 min read",
        tags: ["splunk observability cloud"],
        link: "https://www.splunk.com/en_us/blog/learn/api-monitoring.html"
      }, {
        title: "How Logging Works in Kubernetes: Challenges, Approaches, and Solutions for K8s Logging",
        description: "How logging works in Kubernetes, the common challenges, and the approaches teams use to collect and manage K8s logs.",
        date: "February 13, 2025",
        readTime: "5 min read",
        tags: ["kubernetes", "k8s", "splunk observability cloud"],
        link: "https://www.splunk.com/en_us/blog/learn/kubernetes-logging.html"
      }, {
        title: "How To Monitor Kubernetes with Splunk Infrastructure Monitoring",
        description: "Deploy the Splunk OpenTelemetry Collector with Helm, then troubleshoot with Infrastructure Monitoring navigators, AutoDetect detectors, and APM.",
        date: "February 10, 2025",
        readTime: "6 min read",
        tags: ["kubernetes", "k8s", "splunk observability cloud"],
        link: "https://www.splunk.com/en_us/blog/observability/kubernetes-monitoring-splunk.html"
      }, {
        title: "Kubernetes Monitoring: The Ultimate Guide",
        description: "An overview of what to monitor in Kubernetes, why it's hard, and how to get started. Co-written with Laiba Siddiqui.",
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
        link: "https://web.archive.org/web/20201127185523/https://blog.newrelic.com/culture/early-career-engineer-tips/"
      },
      {
        title: "Meet Chaos Panda: How New Relic Does Chaos Engineering With the GraphQL API",
        description: "At New Relic, chaos engineering is used as a proactive strategy to improve system reliability. By carefully and deliberately injecting failures, teams can observe how systems respond to stress and prepare for real-world outages. This approach is not about causing chaos, but about thoughtful, controlled experimentation to strengthen resilience. Recently, New Relic's Unified API team applied this methodology to their GraphQL API, humorously nicknaming their internal tool “Chaos Panda”—a playful nod to Netflix's Chaos Monkey.",
        date: "March 25, 2019",
        readTime: "4 min read",
        tags: ["Testing", "TDD", "Architecture"],
        link: "https://web.archive.org/web/20210228224315/https://blog.newrelic.com/engineering/graphql-chaos-engineering/"
      },
    ]
  }

  // Newest first, whatever order the data is in.
  const newestFirst = (posts: BlogPost[]) =>
    [...posts].sort((a, b) => formatPostDate(b.date).iso.localeCompare(formatPostDate(a.date).iso))

  // Shown above the tabs as well as in its own tab.
  const featured = blogPostsByPlatform.splunk.find((post) => post.link.endsWith("/learn/kubernetes-monitoring.html"))
  const featuredDate = featured && formatPostDate(featured.date)

  const tabs = [
    { value: "splunkCommunity", label: "Splunk Community", posts: newestFirst(blogPostsByPlatform.splunkCommunity) },
    { value: "splunk", label: "Splunk", posts: newestFirst(blogPostsByPlatform.splunk) },
    { value: "newRelic", label: "New Relic", posts: newestFirst(blogPostsByPlatform.newRelic) },
  ]

  return (
    <div className="mx-auto max-w-4xl">
      <PageHeader title="Writing">
        Developer advocacy, technical content, and insights on making technology accessible.
      </PageHeader>

      {featured && featuredDate && (
        <section aria-labelledby="featured" className="mb-10 rounded-2xl bg-muted/60 p-6 sm:p-8">
          <p className="text-sm font-medium text-muted-foreground">Featured article, Splunk blog</p>
          <h2 id="featured" className="mt-1 font-display text-2xl leading-tight font-semibold sm:text-3xl">{featured.title}</h2>
          <p className="mt-3 max-w-prose text-base leading-relaxed sm:text-lg sm:leading-relaxed">{featured.description}</p>
          <p className="mt-3 text-sm text-muted-foreground">
            <time dateTime={featuredDate.iso}>{featuredDate.label}</time>, {featured.readTime}
          </p>
          <Button asChild className="mt-5">
            <ExternalLink href={featured.link}>
              <ExternalLinkIcon aria-hidden="true" />
              Read the guide
            </ExternalLink>
          </Button>
        </section>
      )}

      <Tabs defaultValue="splunkCommunity" className="w-full">
        <TabsList aria-label="Publication" className="h-auto w-full flex-wrap justify-start sm:w-fit">
          {tabs.map((tab) => (
            <TabsTrigger key={tab.value} value={tab.value} className="min-h-9 px-3">
              {tab.label}
              <span className="text-xs font-normal text-muted-foreground">{tab.posts.length}</span>
            </TabsTrigger>
          ))}
        </TabsList>

        {tabs.map((tab) => (
          <TabsContent key={tab.value} value={tab.value} className="mt-6">
            <ul className="grid gap-4 sm:gap-5">
              {tab.posts.map((post) => (
                <li key={post.link}>
                  <BlogPostCard post={post} />
                </li>
              ))}
            </ul>
          </TabsContent>
        ))}
      </Tabs>

      <aside aria-labelledby="more-writing" className="mt-12 rounded-xl border bg-muted/40 p-6 sm:p-8">
        <h2 id="more-writing" className="font-display text-xl font-semibold">More writing</h2>
        <p className="mt-2 max-w-prose text-muted-foreground">
          I write about observability, developer experience, API documentation, and making complex technical concepts accessible to all audiences.
        </p>
        <Button variant="outline" className="mt-5" asChild>
          <ExternalLink href="https://community.splunk.com/t5/forums/recentpostspage/post-type/thread/user-id/269842">
            <ExternalLinkIcon aria-hidden="true" />
            All posts on the Splunk Community blog
          </ExternalLink>
        </Button>
      </aside>
    </div>
  )
}
