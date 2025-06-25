import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { Mail, FileText } from "lucide-react"
import { FaLinkedin } from "react-icons/fa"
import { Link } from "react-router"

export default function Landing() {
  return (
    <div className="max-w-4xl mx-auto">
      {/* Hero Section */}
      <div className="flex flex-col lg:flex-row items-center gap-6 lg:gap-8 mb-8 sm:mb-12">
        <div className="flex-shrink-0">
          <img 
            src="/images/ch.png" 
            alt="Caitlin Halla"
            className="w-32 h-32 sm:w-40 sm:h-40 lg:w-48 lg:h-48 rounded-full object-cover border-4 border-primary/30"
          />
        </div>
        <div className="flex-1 text-center lg:text-left">
          <h1 className="text-2xl sm:text-3xl lg:text-4xl font-bold mb-2">Caitlin Halla</h1>
          <p className="text-lg sm:text-xl text-muted-foreground mb-3 sm:mb-4">Developer Evangelist, Content Creator</p>
          <p className="text-sm sm:text-base text-muted-foreground mb-4 sm:mb-6 max-w-2xl">
            Transforming complex technical concepts into clear, accessible documentation
          </p>
          <div className="flex flex-col sm:flex-row flex-wrap gap-3 justify-center lg:justify-start">
            <Button asChild className="w-full sm:w-auto">
              <Link to="/resume">
                <FileText className="mr-2 h-4 w-4" />
                View Resume
              </Link>
            </Button>
            <Button variant="outline" asChild className="w-full sm:w-auto">
              <a href="mailto:caitlinhalla@gmail.com">
                <Mail className="mr-2 h-4 w-4" />
                Contact
              </a>
            </Button>
            <Button variant="outline" asChild className="w-full sm:w-auto">
              <a href="https://linkedin.com" target="_blank" rel="noopener noreferrer">
                <FaLinkedin className="mr-2 h-4 w-4" />
                LinkedIn
              </a>
            </Button>
          </div>
        </div>
      </div>

      {/* Bio Section */}
      <Card className="p-4 sm:p-6 lg:p-8 mb-8 sm:mb-12">
        <h2 className="text-xl sm:text-2xl font-semibold mb-4">About Me</h2>
        <div className="prose prose-slate max-w-none text-sm sm:text-base">
          <p className="text-muted-foreground mb-4">
            With over 10 years of experience in technical writing, I specialize in creating comprehensive documentation
            for software products, APIs, and developer tools. My passion lies in bridging the gap between complex
            technical systems and their users, ensuring that everyone can understand and effectively use technology.
          </p>
          <p className="text-muted-foreground mb-4">
            I have worked with leading technology companies, helping them establish documentation standards, streamline
            content workflows, and build knowledge bases that serve millions of users worldwide. My expertise includes
            API documentation, user guides, developer tutorials, and technical blog posts.
          </p>
          <p className="text-muted-foreground">
            When I'm not writing documentation, you can find me contributing to open-source projects, mentoring
            aspiring technical writers, or exploring new documentation tools and methodologies.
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