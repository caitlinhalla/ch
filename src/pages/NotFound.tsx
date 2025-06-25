import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Home, ArrowLeft, Search } from "lucide-react"
import { Link, useNavigate } from "react-router"

export default function NotFound() {
  const navigate = useNavigate()

  return (
    <div className="max-w-2xl mx-auto text-center">
      <div className="mb-8">
        <div className="text-6xl sm:text-8xl font-bold text-muted-foreground mb-4">404</div>
        <h1 className="text-2xl sm:text-3xl font-bold mb-2">Page Not Found</h1>
        <p className="text-sm sm:text-base text-muted-foreground">
          Sorry, the page you're looking for doesn't exist or has been moved.
        </p>
      </div>

      <Card className="mb-8">
        <CardHeader>
          <CardTitle className="text-lg sm:text-xl">What can you do?</CardTitle>
          <CardDescription>
            Here are some helpful options to get you back on track:
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid gap-4">
            <div className="flex flex-col sm:flex-row gap-3">
              <Button asChild className="w-full sm:w-auto">
                <Link to="/">
                  <Home className="mr-2 h-4 w-4" />
                  Go Home
                </Link>
              </Button>
              <Button variant="outline" onClick={() => navigate(-1)} className="w-full sm:w-auto">
                <ArrowLeft className="mr-2 h-4 w-4" />
                Go Back
              </Button>
            </div>
            
            <div className="pt-4 border-t">
              <h3 className="font-medium mb-3 text-sm sm:text-base">Explore Caitlin's Work:</h3>
              <div className="flex flex-wrap gap-2 justify-center">
                <Button variant="outline" size="sm" asChild>
                  <Link to="/resume">Resume</Link>
                </Button>
                <Button variant="outline" size="sm" asChild>
                  <Link to="/writing">Writing</Link>
                </Button>
                <Button variant="outline" size="sm" asChild>
                  <Link to="/speaking">Speaking</Link>
                </Button>
                <Button variant="outline" size="sm" asChild>
                  <Link to="/projects">Projects</Link>
                </Button>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>

      <div className="text-xs sm:text-sm text-muted-foreground">
        <p className="mb-2">
          If you think this is an error, please{" "}
          <a 
            href="mailto:caitlinhalla@gmail.com?subject=Website Issue - 404 Error" 
            className="text-primary hover:underline"
          >
            let me know
          </a>
          .
        </p>
        <p className="flex items-center justify-center gap-1">
          <Search className="h-3 w-3" />
          Error Code: 404 - Page Not Found
        </p>
      </div>
    </div>
  )
}