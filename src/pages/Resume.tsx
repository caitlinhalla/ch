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
      period: "2024 – Present",
      description: [
        "Research and write technical how-to content for developers, SREs, and DevOps teams: 30+ posts across the Splunk blog and the Splunk Community blog",
        "Co-present hands-on workshops on OpenTelemetry auto-instrumentation for Java microservices in Kubernetes",
        "Explain Splunk Observability launches on video, including Agent Observability and Tokenomics at .conf26",
        "Contribute to OpenTelemetry documentation upstream",
      ]
    },
    {
      title: "Senior Software Engineer",
      company: "Year One",
      location: "Portland, OR, USA (Remote)",
      period: "2022 - 2023",
      description: [
        "Used Ruby on Rails to deliver high-quality features and provide customers the tools they needed to support early-career engineers",
        "Contributed to content development of our learning platform",
        "Created video scripts and filmed content for the purpose of mentoring early-career engineers through their first year in tech"
      ]
    },
    {
      title: "Senior Software Engineer",
      company: "New Relic",
      location: "Portland, OR, USA",
      period: "2018 - 2022",
      description: [
        "Extended and maintained New Relic’s resilient, high-traffic API platform, NerdGraph, using GraphQL, Elixir, and React",
        "Contributed to the Unified API team’s internal API documentation to guide internal engineers and future Unified API developers",
        "Collaborated with Product Management, Product Marketing, Product Language, and Engineering Teams to develop New Relic’s open-source NerdGraph documentation and user-facing content",
        "Authored technical blog posts on New Relic’s public blog to help customers easily explore and consume New Relic monitoring data",
        "Built out video tutorials, conference presentations, internal and external documentation, and how-to guides to educate and support customers",
        "Managed our team’s internal support channel to help internal engineers debug, use, and/or extend their interactions with NerdGraph"
      ]
    },
    {
      title: "Software Engineer",
      company: "Zapproved",
      location: "Portland, OR, USA",
      period: "2017 - 2018",
      description: [
        "Recruited by the Systems Director of Engineering to be one of three founding members of the Core Team — a systems team created to identify commonalities between Zapproved’s three software products and engineer universal solutions",
        "Programmed in C#/.NET and a wide array of AWS services to deliver customer-valued features over two week sprint cycles",
        "Collaborated with an Agile team of software engineers to design, plan, prioritize, and deliver shippable features that made our customers 'ridiculously happy.'"
      ]
    },
    {
      title: "Web Development Intern",
      company: "Zapproved",
      location: "Portland, OR, USA",
      period: "2017",
      description: [
        "Learned React.js onsite in order to implement a frontend redesign of Lumen Learning’s customer-facing Teacher Tools page",
      ]
    },
    {
      title: "Teacher",
      company: "San Rafael City Schools",
      location: "San Rafael, CA, USA",
      period: "2012-2015",
      description: [
        "Instructed classes of 65% English Language Learners, 81% low-income, as a certified Guided Language Acquisition Design (GLAD) teacher and teacher Trainer-In-Training",
        "Increased 93% of students’ California English Language Development Test scores from below-average to above-average in one school year",
        "Developed teaching curriculum and content with grade-level team from scratch based on Guided Language Acquisition Design research and Common Core Standards/Next Generation Science Standards",
        "Organized and led school-wide Individual Education Plan (IEP) meetings"
      ]
    }
  ]

  const skills = {
    "Observability": ["OpenTelemetry", "Splunk Observability Cloud", "Kubernetes", "APM", "Observability as Code", "Terraform"],
    "Engineering": ["Elixir", "GraphQL", "Ruby on Rails", "React", "TypeScript", "Python", "Git"],
    "Developer education": ["Technical blogging", "Hands-on workshops", "Video scripting", "Course design", "Docs-as-code", "Markdown"],
    "Teaching": ["Curriculum development", "English language learners", "GLAD instruction"],
  }

  const education = [
    {
      degree: "Computer Programming Certification",
      school: "Epicodus",
      year: "2017"
    },
    {
      degree: "Multiple Subject Teaching Credential",
      school: "Dominican University of California",
      year: "2013"
    },
    {
      degree: "B.A. English, emphasis in Creative Writing, minor Biological Sciences",
      school: "California Polytechnic State University",
      year: "2011"
    }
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
        Teacher turned software engineer turned developer evangelist. Nine years in tech, building APIs and the content that helps developers use them.
      </PageHeader>

      <section aria-labelledby="experience" className="mb-12 sm:mb-16">
        <h2 id="experience" className="mb-5 text-2xl font-semibold tracking-tight sm:text-3xl">Experience</h2>
        <ol className="space-y-5">
          {experience.map((job) => (
            <li key={`${job.company}-${job.period}`}>
              <Card className="gap-4">
                <CardHeader>
                  <div className="flex flex-col gap-2 sm:flex-row sm:items-start sm:justify-between">
                    <CardTitle className="text-lg sm:text-xl">{job.title}</CardTitle>
                    <Badge variant="secondary" className="order-first sm:order-none">
                      <Calendar aria-hidden="true" />
                      {job.period}
                    </Badge>
                  </div>
                  <CardDescription className="flex flex-col gap-x-4 gap-y-1 text-sm sm:flex-row sm:flex-wrap">
                    <span className="flex items-center gap-1.5">
                      <Building2 className="size-3.5" aria-hidden="true" />
                      {job.company}
                    </span>
                    <span className="flex items-center gap-1.5">
                      <MapPin className="size-3.5" aria-hidden="true" />
                      {job.location}
                    </span>
                  </CardDescription>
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
        <h2 id="skills" className="mb-5 text-2xl font-semibold tracking-tight sm:text-3xl">Skills</h2>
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

      <section aria-labelledby="education" className="mb-12 sm:mb-16">
        <h2 id="education" className="mb-5 text-2xl font-semibold tracking-tight sm:text-3xl">Education</h2>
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
        <h2 id="certifications" className="mb-5 text-2xl font-semibold tracking-tight sm:text-3xl">Certifications</h2>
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
