import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Separator } from "@/components/ui/separator"
import { BulletList } from "@/components/BulletList"
import { PageHeader } from "@/components/PageHeader"
import { ExternalLink } from "@/components/ExternalLink"
import { Building2, Calendar, MapPin } from "lucide-react"

export default function Resume() {
  const experience = [
    {
      title: "Senior Developer Evangelist",
      company: "Splunk, a Cisco company",
      location: "Ottawa, ON, Canada (Remote)",
      period: "Jun 2024 – Present",
      description: [
        "Write hands-on technical content for developers, SREs, and platform teams on OpenTelemetry, Kubernetes, AI agent observability, and Observability as Code: 60+ articles, blog series, and videos in two years",
        "Build the demos, sample apps, and reference implementations behind that content, including OpenTelemetry instrumentation of a full-stack Elixir and React app, Terraform/OpenTofu dashboards, and a Kubernetes troubleshooting scenario",
        "Instrument AI agents and LLM apps with OpenTelemetry to show where latency, errors, and cost come from",
        "Co-present hands-on workshops on OpenTelemetry auto-instrumentation for Java microservices in Kubernetes, contributed .conf25 technical content on the same topic, and explain new Agent Observability features on camera at .conf26",
        "Contribute upstream to OpenTelemetry, and partner with engineering, product, and marketing to bring developer friction back into the docs, samples, and product",
      ],
    },
    {
      title: "Senior Software Developer",
      company: "YearOne",
      location: "Portland, OR, USA (Remote)",
      period: "Dec 2022 – Jul 2023",
      description: [
        "Built customer-facing features in Ruby on Rails for a developer education platform that supports early-career engineers",
        "Wrote, scripted, and filmed video lessons for the platform's mentorship curriculum, on technical interviewing and getting unstuck",
      ],
    },
    {
      title: "Senior Software Developer",
      company: "New Relic",
      location: "Portland, OR, USA",
      period: "Nov 2018 – Jun 2022",
      roles: [
        { title: "Senior Software Developer", period: "Apr 2022 – Jun 2022" },
        { title: "Software Developer", period: "Nov 2018 – Apr 2022" },
      ],
      description: [
        "Helped my team build and operate NerdGraph, New Relic's resilient, high-traffic GraphQL API platform for internal teams and external developers, in Elixir and GraphQL with React front ends, deployed through CI/CD",
        "Evangelized NerdGraph inside New Relic, helping grow it from one integrated API to more than 70",
        "Moderated the internal NerdGraph hero channel, giving support and usage guidance to the engineering teams adopting the API",
        "Led internal lunch-and-learns and spoke at internal conferences to teach teams how to integrate with NerdGraph",
        "Partnered with product management, product marketing, docs, and engineering to ship NerdGraph's public API documentation, blog posts, video tutorials, and conference talks",
        "Spoke at Nerd Days 2020 and New Relic's internal UI Conference 2019 on getting started with NerdGraph and exploring data through it",
        "Mentored engineers from 2019 to 2022, and wrote about onboarding to unfamiliar systems and chaos engineering with GraphQL",
      ],
    },
    {
      title: "Software Developer",
      company: "Zapproved",
      location: "Portland, OR, USA",
      period: "May 2017 – Nov 2018",
      description: [
        "Hired as one of three founding developers of the Core Team, a systems team created to find what Zapproved's three enterprise products had in common and build shared solutions",
        "Designed and built cross-product backend systems and internal APIs in C#/.NET on AWS",
        "Shipped customer-facing features in two-week sprints with an Agile team",
      ],
    },
    {
      title: "Web Development Intern",
      company: "Lumen Learning",
      location: "Portland, OR, USA",
      period: "Mar 2017 – May 2017",
      description: [
        "Learned React on the job to build a redesign of the Teacher Tools page used by university instructors",
      ],
    },
    {
      title: "Teacher",
      company: "San Rafael City Schools",
      location: "San Rafael, CA, USA",
      period: "Dec 2012 – Jun 2015",
      description: [
        "Taught classes of 65% English language learners and 81% low-income students as a certified Guided Language Acquisition Design (GLAD) teacher and Trainer-In-Training",
        "Raised 93% of English learners' California English Language Development Test scores from below average to above average in one school year",
        "Improved students' Dynamic Indicators of Basic Early Literacy Skills (DIBELS) results from 48% proficient to 91% by the end of the school year",
        "Designed curriculum from scratch with grade-level peers, based on GLAD research and aligned to Common Core and Next Generation Science Standards",
        "Organized and led school-wide Individual Education Plan (IEP) meetings",
        "Ran family engagement nights and helped coordinate the school's Fiesta del Sol community fair",
        "Won a 2015 Golden Bell Award for exceptional teaching",
      ],
    },
  ]

  const skills = {
    "Backend & APIs": ["Elixir", "GraphQL", "REST API design", "Ruby on Rails", "C#/.NET", "Python", "SQL/PostgreSQL", "Distributed systems"],
    "Frontend": ["JavaScript/TypeScript", "React"],
    "Cloud & infrastructure": ["AWS", "Docker", "Kubernetes", "Terraform/OpenTofu", "CI/CD", "Jenkins", "Git/GitHub"],
    "Observability": ["OpenTelemetry", "Distributed tracing", "AI agent instrumentation", "Splunk Observability Cloud", "New Relic", "Observability as Code"],
    "Developer relations & community": ["Technical writing", "Sample apps & reference implementations", "Hands-on workshops", "Conference speaking", "Video production", "API documentation", "Developer support", "Mentoring"],
    "Teaching": ["Curriculum design", "Instructional design", "English language learners", "GLAD instruction"],
  }

  const community = [
    { role: "OpenTelemetry contributor", detail: "Documentation contributions to opentelemetry.io", period: "2026 – Present" },
    { role: "Engineering mentor", detail: "New Relic", period: "2019 – 2022" },
    { role: "NerdGraph hero channel moderator", detail: "New Relic's internal support channel for teams integrating with NerdGraph" },
    { role: "Assistant teacher, Bits & Bytes", detail: "After-school programming class for middle schoolers, Portland Public Schools", period: "Dec 2016 – Apr 2017" },
  ]

  const education = [
    {
      degree: "Computer Programming (Ruby track)",
      school: "Epicodus",
      year: "2016 – 2017",
    },
    {
      degree: "Multiple Subject Teaching Credential",
      school: "Dominican University of California",
      year: "2012 – 2013",
    },
    {
      degree: "B.A. English (Creative Writing), minor in Biological Sciences",
      school: "California Polytechnic State University",
      year: "2006 – 2011",
    },
  ]

  const certifications: { name: string; issuer: string; year: string; link?: string }[] = [
    { name: "OpenTelemetry Certified Associate (OTCA)", issuer: "The Linux Foundation", year: "2026", link: "https://www.credly.com/badges/e5516056-6fcc-4a7d-92de-593792db2c5e/public_url" },
    { name: "Splunk O11y Cloud Certified Metrics User", issuer: "Splunk", year: "2026", link: "https://www.credly.com/badges/1438cfb6-a3a3-438b-81b9-7ffbfecd7624" },
    { name: "Claude 101", issuer: "Anthropic", year: "2026" },
    { name: "Preliminary Teaching License, Elementary Multiple Subjects", issuer: "Oregon Teacher Standards and Practices Commission", year: "2023" },
    { name: "Multiple Subject Teaching Credential, English Learner Authorization", issuer: "California Commission on Teacher Credentialing", year: "2020" },
  ]

  const lastCategory = Object.keys(skills).at(-1)

  return (
    <div className="mx-auto max-w-4xl">
      <PageHeader title="Resume">
        I started out as a classroom teacher, then spent six years as a software developer building production APIs and backend systems. As a developer evangelist at Splunk, I bring the two together, teaching developers through articles, workshops, and video.
      </PageHeader>

      <section aria-labelledby="experience" className="mb-12 sm:mb-16">
        <h2 id="experience" className="mb-5 font-display text-2xl font-semibold sm:text-3xl">Experience</h2>
        <ol className="space-y-5">
          {experience.map((job) => (
            <li key={`${job.company}-${job.period}`}>
              <Card className="gap-4">
                <CardHeader>
                  <div className="flex flex-col gap-2 sm:flex-row sm:items-start sm:justify-between">
                    <CardTitle className="text-lg sm:text-xl">{job.roles ? job.company : job.title}</CardTitle>
                    <Badge variant="secondary" className="order-first sm:order-none">
                      <Calendar aria-hidden="true" />
                      {job.period}
                    </Badge>
                  </div>
                  <CardDescription className="flex flex-col gap-x-4 gap-y-1 text-sm sm:flex-row sm:flex-wrap">
                    {!job.roles && (
                      <span className="flex items-center gap-1.5">
                        <Building2 className="size-3.5" aria-hidden="true" />
                        {job.company}
                      </span>
                    )}
                    <span className="flex items-center gap-1.5">
                      <MapPin className="size-3.5" aria-hidden="true" />
                      {job.location}
                    </span>
                  </CardDescription>
                  {job.roles && (
                    <ol aria-label={`Roles at ${job.company}, most recent first`} className="mt-1 space-y-0.5 border-l-2 border-primary/40 pl-3 text-sm">
                      {job.roles.map((role) => (
                        <li key={role.title}>
                          <span className="font-medium text-foreground">{role.title}</span>
                          <span className="text-muted-foreground">, {role.period}</span>
                        </li>
                      ))}
                    </ol>
                  )}
                </CardHeader>
                <CardContent>
                  <BulletList items={job.description} className="text-sm sm:text-base" />
                </CardContent>
              </Card>
            </li>
          ))}
        </ol>
      </section>

      <section aria-labelledby="skills" className="mb-12 sm:mb-16">
        <h2 id="skills" className="mb-5 font-display text-2xl font-semibold sm:text-3xl">Skills</h2>
        <Card>
          <CardContent className="space-y-5">
            {Object.entries(skills).map(([category, items]) => (
              <div key={category}>
                <h3 className="mb-2 font-semibold">{category}</h3>
                <ul className="flex flex-wrap gap-1.5">
                  {items.map((skill) => (
                    <li key={skill}>
                      <Badge variant="secondary">{skill}</Badge>
                    </li>
                  ))}
                </ul>
                {category !== lastCategory && <Separator className="mt-5" />}
              </div>
            ))}
          </CardContent>
        </Card>
      </section>

      <section aria-labelledby="community" className="mb-12 sm:mb-16">
        <h2 id="community" className="mb-5 font-display text-2xl font-semibold sm:text-3xl">Community & mentoring</h2>
        <Card>
          <CardContent>
            <ul className="space-y-5">
              {community.map((item, index) => (
                <li key={item.role}>
                  <h3 className="font-semibold">{item.role}</h3>
                  <p className="mt-1 text-sm text-muted-foreground">
                    {item.period ? `${item.detail}, ${item.period}` : item.detail}
                  </p>
                  {index < community.length - 1 && <Separator className="mt-5" />}
                </li>
              ))}
            </ul>
          </CardContent>
        </Card>
      </section>

      <section aria-labelledby="education" className="mb-12 sm:mb-16">
        <h2 id="education" className="mb-5 font-display text-2xl font-semibold sm:text-3xl">Education</h2>
        <Card>
          <CardContent>
            <ul className="space-y-5">
              {education.map((edu, index) => (
                <li key={edu.degree}>
                  <h3 className="font-semibold">{edu.degree}</h3>
                  <p className="mt-1 text-sm text-muted-foreground">
                    {edu.school}, {edu.year}
                  </p>
                  {index < education.length - 1 && <Separator className="mt-5" />}
                </li>
              ))}
            </ul>
          </CardContent>
        </Card>
      </section>

      <section aria-labelledby="certifications">
        <h2 id="certifications" className="mb-5 font-display text-2xl font-semibold sm:text-3xl">Certifications</h2>
        <Card>
          <CardContent>
            <ul className="space-y-5">
              {certifications.map((cert, index) => (
                <li key={cert.name}>
                  <h3 className="font-semibold">
                    {cert.link ? (
                      <ExternalLink href={cert.link} className="text-link underline-offset-4 hover:underline">
                        {cert.name}
                      </ExternalLink>
                    ) : (
                      cert.name
                    )}
                  </h3>
                  <p className="mt-1 text-sm text-muted-foreground">
                    {cert.issuer}, {cert.year}
                  </p>
                  {index < certifications.length - 1 && <Separator className="mt-5" />}
                </li>
              ))}
            </ul>
          </CardContent>
        </Card>
      </section>
    </div>
  )
}
