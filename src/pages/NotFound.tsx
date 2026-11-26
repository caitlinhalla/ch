import { Button } from "@/components/ui/button"
import { Home, ArrowLeft } from "lucide-react"
import { Link, useNavigate } from "react-router"

const sections = [
  { to: "/resume", label: "Resume" },
  { to: "/writing", label: "Writing" },
  { to: "/speaking", label: "Speaking" },
  { to: "/projects", label: "Projects" },
]

export default function NotFound() {
  const navigate = useNavigate()

  return (
    <div className="mx-auto max-w-xl py-8 text-center">
      <title>Page not found · Caitlin Halla</title>
      <p className="font-display text-8xl font-semibold text-link sm:text-9xl" aria-hidden="true">
        404
      </p>
      <h1 className="mt-4 font-display text-4xl font-semibold">Page not found</h1>
      <p className="mt-3 text-muted-foreground">
        This page doesn't exist or has moved. Check the address, or pick a section below.
      </p>

      <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
        <Button asChild>
          <Link to="/">
            <Home aria-hidden="true" />
            Go to the home page
          </Link>
        </Button>
        <Button variant="outline" onClick={() => navigate(-1)}>
          <ArrowLeft aria-hidden="true" />
          Go back
        </Button>
      </div>

      <nav aria-labelledby="explore" className="mt-10 border-t pt-8">
        <h2 id="explore" className="font-semibold">Explore Caitlin's work</h2>
        <ul className="mt-4 flex flex-wrap justify-center gap-2">
          {sections.map(({ to, label }) => (
            <li key={to}>
              <Button variant="outline" size="sm" asChild>
                <Link to={to}>{label}</Link>
              </Button>
            </li>
          ))}
        </ul>
      </nav>

      <p className="mt-10 text-sm text-muted-foreground">
        Followed a broken link?{" "}
        <a
          href="mailto:caitlinhalla@gmail.com?subject=Website Issue - 404 Error"
          className="text-link underline underline-offset-4 hover:no-underline"
        >
          Let me know
        </a>
        .
      </p>
    </div>
  )
}
