const bio = [
  "I've always loved making tricky topics feel simple. Whether I'm explaining photosynthesis to kindergarteners (true story), walking through a complex API integration, or writing a blog post about Kubernetes monitoring, my goal is the same: help people understand and move forward with confidence.",
  "Over the past few years, I've gone from building production systems to building content around them. At New Relic, I worked on the company's GraphQL API (NerdGraph) using Elixir, and created a ton of supporting docs and tutorials to help users navigate its complexity. I saw firsthand how better communication—both written and technical—could completely transform the user experience.",
  "More recently, I've been a Developer Evangelist at Splunk, where I've published 30+ technical blogs, led workshops, and created guides on everything from OpenTelemetry to troubleshooting distributed systems. I love digging into new technologies and finding the clearest way to explain them.",
  "These days, I focus on technical writing, developer education, and making documentation that's actually enjoyable to read. If you're into clear communication, great docs, and empowering users, we'll probably get along.",
]

const focusAreas = [
  { title: "Documentation", description: "API docs, user guides, tutorials, and technical specifications" },
  { title: "Tools & Technologies", description: "Docs-as-code, Markdown, Git, REST APIs, and various CMS platforms" },
  { title: "Methodologies", description: "Agile documentation, information architecture, and user research" },
]

export default function Landing() {
  return (
    <div className="mx-auto max-w-4xl">
      <title>Caitlin Halla · Developer Evangelist</title>

      <section aria-labelledby="intro" className="mb-12 flex flex-col items-center gap-6 sm:mb-16 lg:flex-row lg:gap-10">
        <picture className="shrink-0">
          <source type="image/avif" srcSet="/images/ch-200.avif 200w, /images/ch-400.avif 400w" sizes="(min-width: 1024px) 192px, (min-width: 640px) 176px, 144px" />
          <source type="image/webp" srcSet="/images/ch-200.webp 200w, /images/ch-400.webp 400w" sizes="(min-width: 1024px) 192px, (min-width: 640px) 176px, 144px" />
          <img
            src="/images/ch-400.png"
            alt="Portrait of Caitlin Halla"
            width={400}
            height={400}
            fetchPriority="high"
            className="size-36 rounded-full object-cover ring-4 ring-primary/50 ring-offset-4 ring-offset-background sm:size-44 lg:size-48"
          />
        </picture>
        <div className="text-center lg:text-left">
          <h1 id="intro" className="text-4xl font-bold tracking-tight sm:text-5xl">Caitlin Halla</h1>
          <p className="mt-3 text-xl text-muted-foreground sm:text-2xl">Developer Evangelist, Content Creator</p>
          <p className="mt-4 max-w-prose text-base sm:text-lg">
            Transforming complex technical concepts into clear, accessible documentation
          </p>
        </div>
      </section>

      <section aria-labelledby="about" className="mb-12 sm:mb-16">
        <h2 id="about" className="mb-5 text-2xl font-semibold tracking-tight sm:text-3xl">About me</h2>
        <div className="max-w-prose space-y-5 text-base leading-relaxed sm:text-lg sm:leading-relaxed">
          {bio.map((paragraph) => (
            <p key={paragraph.slice(0, 32)}>{paragraph}</p>
          ))}
        </div>
      </section>

      <section aria-labelledby="focus">
        <h2 id="focus" className="mb-5 text-2xl font-semibold tracking-tight sm:text-3xl">What I work on</h2>
        <dl className="grid gap-4 sm:grid-cols-3 sm:gap-6">
          {focusAreas.map(({ title, description }) => (
            <div key={title} className="rounded-xl border-t-4 border-primary bg-card p-5 shadow-sm">
              <dt className="font-semibold">{title}</dt>
              <dd className="mt-2 text-sm leading-relaxed text-muted-foreground">{description}</dd>
            </div>
          ))}
        </dl>
      </section>
    </div>
  )
}
