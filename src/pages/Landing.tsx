import { Card } from "@/components/ui/card"

export default function Landing() {
  return (
    <div className="max-w-4xl mx-auto">
      {/* Hero Section */}
      <div className="flex flex-col lg:flex-row items-center gap-6 lg:gap-8 mb-8 sm:mb-12">
        <div className="flex-shrink-0">
          <img
            src="/images/ch.png"
            alt="Caitlin Halla"
            className="w-32 h-32 sm:w-40 sm:h-40 lg:w-48 lg:h-48 rounded-full object-cover border-4 border-primary/40 shadow-[0_0_20px_rgba(182,202,202,0.3)]"
          />
        </div>
        <div className="flex-1 text-center lg:text-left">
          <h1 className="text-2xl sm:text-3xl lg:text-4xl font-bold mb-2">Caitlin Halla</h1>
          <p className="text-lg sm:text-xl text-muted-foreground mb-3 sm:mb-4">Developer Evangelist, Content Creator</p>
          <p className="text-sm sm:text-base text-muted-foreground mb-4 sm:mb-6 max-w-2xl">
            Transforming complex technical concepts into clear, accessible documentation
          </p>
        </div>
      </div>

      {/* Bio Section */}
      <Card className="p-4 sm:p-6 lg:p-8 mb-8 sm:mb-12">
        <h2 className="text-xl sm:text-2xl font-semibold mb-4">About Me</h2>
        <div className="prose prose-slate max-w-none text-sm sm:text-base">
          <p className="text-muted-foreground mb-4">
            I've always loved making tricky topics feel simple. Whether I'm explaining photosynthesis to kindergarteners (true story), walking
            through a complex API integration, or writing a blog post about Kubernetes monitoring, my goal is the same: help people understand
            and move forward with confidence.</p>
          <p className="text-muted-foreground mb-4">
            Over the past few years, I've gone from building production systems to building content around them. At New Relic, I worked on
            the company's GraphQL API (NerdGraph) using Elixir, and created a ton of supporting docs and tutorials to help users navigate
            its complexity. I saw firsthand how better communication—both written and technical—could completely transform the user experience.</p>
          <p className="text-muted-foreground mb-4">
            More recently, I've been a Developer Evangelist at Splunk, where I've published 30+ technical blogs, led workshops, and created
            guides on everything from OpenTelemetry to troubleshooting distributed systems. I love digging into new technologies and finding
            the clearest way to explain them.
          </p>
          <p className="text-muted-foreground mb-4">
            These days, I focus on technical writing, developer education, and making documentation that's actually enjoyable to read. If you're
            into clear communication, great docs, and empowering users, we'll probably get along.
          </p>
        </div>
      </Card>

      {/* Key Skills */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6">
        <Card className="p-4 sm:p-6">
          <h3 className="font-semibold mb-2 text-sm sm:text-base">Documentation</h3>
          <p className="text-xs sm:text-sm text-muted-foreground">
            API docs, user guides, tutorials, and technical specifications
          </p>
        </Card>
        <Card className="p-4 sm:p-6">
          <h3 className="font-semibold mb-2 text-sm sm:text-base">Tools & Technologies</h3>
          <p className="text-xs sm:text-sm text-muted-foreground">
            Docs-as-code, Markdown, Git, REST APIs, and various CMS platforms
          </p>
        </Card>
        <Card className="p-4 sm:p-6 sm:col-span-2 lg:col-span-1">
          <h3 className="font-semibold mb-2 text-sm sm:text-base">Methodologies</h3>
          <p className="text-xs sm:text-sm text-muted-foreground">
            Agile documentation, information architecture, and user research
          </p>
        </Card>
      </div>
    </div>
  )
}