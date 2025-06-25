import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Separator } from "@/components/ui/separator"
import { Building2, Calendar, MapPin } from "lucide-react"

export default function Resume() {
  const experience = [
    {
      title: "Senior Technical Writer",
      company: "TechCorp Solutions",
      location: "San Francisco, CA",
      period: "2020 - Present",
      description: [
        "Lead technical writer for flagship API platform, serving 10,000+ developers",
        "Established documentation standards and style guide adopted company-wide",
        "Reduced support tickets by 40% through improved documentation clarity",
        "Mentored team of 5 junior technical writers"
      ]
    },
    {
      title: "Technical Writer",
      company: "CloudBase Systems",
      location: "Seattle, WA",
      period: "2017 - 2020",
      description: [
        "Created comprehensive documentation for cloud infrastructure products",
        "Developed interactive tutorials and code samples for developer portal",
        "Collaborated with engineering teams in agile environment",
        "Improved documentation deployment pipeline, reducing publish time by 60%"
      ]
    },
    {
      title: "Junior Technical Writer",
      company: "StartupHub",
      location: "Austin, TX",
      period: "2014 - 2017",
      description: [
        "Wrote user guides and help documentation for SaaS products",
        "Maintained knowledge base with 500+ articles",
        "Conducted user research to improve documentation effectiveness",
        "Introduced docs-as-code workflow using Git and Markdown"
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
      degree: "Master of Arts in Technical Communication",
      school: "University of Washington",
      year: "2014"
    },
    {
      degree: "Bachelor of Arts in English",
      school: "University of Texas at Austin",
      year: "2012"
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