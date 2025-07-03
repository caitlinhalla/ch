import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Separator } from "@/components/ui/separator"
import { Building2, Calendar, MapPin } from "lucide-react"

export default function Resume() {
  const experience = [
    {
      title: "Developer Evangelist",
      company: "Splunk - a Cisco Company",
      location: "Portland, OR, USA (Remote)",
      period: "2024 - Present",
      description: [
        "Research and write technical how-to content to guide developers, SREs, and DevOps teams",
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
    "Documentation Tools": ["Markdown", "reStructuredText", "DITA", "MadCap Flare", "Confluence"],
    "Technical Skills": ["Git", "REST APIs", "GraphQL", "JSON", "YAML", "Basic HTML/CSS"],
    "Platforms": ["GitHub", "GitLab", "ReadTheDocs", "Docusaurus", "Jekyll"],
    "Methodologies": ["Docs-as-Code", "Agile", "Information Architecture", "User Research"]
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

  const certifications = [
    "Certified Professional Technical Communicator (CPTC)",
    "API Documentation Certification - Documenting APIs Course",
    "Google Technical Writing Certificate"
  ]

  return (
    <div className="max-w-4xl mx-auto">
      <div className="mb-6 sm:mb-8">
        <h1 className="text-2xl sm:text-3xl font-bold mb-2">Resume</h1>
        <p className="text-sm sm:text-base text-muted-foreground">
          Senior Technical Writer with 10+ years of experience in creating clear, comprehensive documentation for complex software products.
        </p>
      </div>

      {/* Experience Section */}
      <section className="mb-8 sm:mb-12">
        <h2 className="text-xl sm:text-2xl font-semibold mb-4 sm:mb-6">Experience</h2>
        <div className="space-y-4 sm:space-y-6">
          {experience.map((job, index) => (
            <Card key={index}>
              <CardHeader className="pb-4">
                <div className="flex flex-col gap-3 sm:gap-2">
                  <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-2">
                    <div className="flex-1">
                      <CardTitle className="text-lg sm:text-xl">{job.title}</CardTitle>
                      <CardDescription className="flex flex-col sm:flex-row sm:items-center gap-2 mt-1">
                        <span className="flex items-center gap-1 text-xs sm:text-sm">
                          <Building2 className="h-3 w-3" />
                          {job.company}
                        </span>
                        <span className="hidden sm:inline">•</span>
                        <span className="flex items-center gap-1 text-xs sm:text-sm">
                          <MapPin className="h-3 w-3" />
                          {job.location}
                        </span>
                      </CardDescription>
                    </div>
                    <Badge variant="secondary" className="flex items-center gap-1 w-fit self-start text-xs">
                      <Calendar className="h-3 w-3" />
                      {job.period}
                    </Badge>
                  </div>
                </div>
              </CardHeader>
              <CardContent className="pt-0">
                <ul className="space-y-2">
                  {job.description.map((item, i) => (
                    <li key={i} className="flex items-start">
                      <span className="text-primary mr-2 mt-0.5">•</span>
                      <span className="text-xs sm:text-sm leading-relaxed">{item}</span>
                    </li>
                  ))}
                </ul>
              </CardContent>
            </Card>
          ))}
        </div>
      </section>

      {/* Skills Section */}
      <section className="mb-8 sm:mb-12">
        <h2 className="text-xl sm:text-2xl font-semibold mb-4 sm:mb-6">Skills</h2>
        <Card>
          <CardContent className="pt-4 sm:pt-6">
            <div className="space-y-4 sm:space-y-6">
              {Object.entries(skills).map(([category, items]) => (
                <div key={category}>
                  <h3 className="font-medium mb-2 text-sm sm:text-base">{category}</h3>
                  <div className="flex flex-wrap gap-1.5 sm:gap-2">
                    {items.map((skill) => (
                      <Badge key={skill} variant="secondary" className="text-xs">
                        {skill}
                      </Badge>
                    ))}
                  </div>
                  {category !== Object.keys(skills)[Object.keys(skills).length - 1] && (
                    <Separator className="mt-4" />
                  )}
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </section>

      {/* Education Section */}
      <section className="mb-8 sm:mb-12">
        <h2 className="text-xl sm:text-2xl font-semibold mb-4 sm:mb-6">Education</h2>
        <Card>
          <CardContent className="pt-4 sm:pt-6">
            <div className="space-y-4">
              {education.map((edu, index) => (
                <div key={index}>
                  <h3 className="font-medium text-sm sm:text-base">{edu.degree}</h3>
                  <p className="text-xs sm:text-sm text-muted-foreground">
                    {edu.school} • {edu.year}
                  </p>
                  {index < education.length - 1 && <Separator className="mt-4" />}
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </section>

      {/* Certifications Section */}
      <section>
        <h2 className="text-xl sm:text-2xl font-semibold mb-4 sm:mb-6">Certifications</h2>
        <Card>
          <CardContent className="pt-4 sm:pt-6">
            <ul className="space-y-2">
              {certifications.map((cert, index) => (
                <li key={index} className="flex items-start">
                  <span className="text-primary mr-2 mt-0.5">•</span>
                  <span className="text-xs sm:text-sm leading-relaxed">{cert}</span>
                </li>
              ))}
            </ul>
          </CardContent>
        </Card>
      </section>
    </div>
  )
}