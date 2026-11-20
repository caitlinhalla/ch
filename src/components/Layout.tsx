import { useState } from "react"
import { Outlet, NavLink } from "react-router"
import { cn } from "@/lib/utils"
import { FileText, User, PenTool, Menu, X, Mic, Code, Mail } from "lucide-react"
import { FaLinkedin } from "react-icons/fa"
import { Button } from "./ui/button"

export default function Layout() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)

  const navLinks = [
    { to: "/", icon: User, label: "About" },
    { to: "/resume", icon: FileText, label: "Resume" },
    { to: "/writing", icon: PenTool, label: "Writing" },
    { to: "/speaking", icon: Mic, label: "Speaking" },
    { to: "/projects", icon: Code, label: "Projects" },
  ]

  return (
    <div className="min-h-screen bg-background">
      <nav className="border-b bg-card/50 backdrop-blur supports-[backdrop-filter]:bg-card/20">
        <div className="container mx-auto px-4">
          <div className="flex h-16 items-center justify-between">
            <div className="flex items-center space-x-8">
              <a href="/" className="text-lg sm:text-xl font-semibold text-foreground">
                Caitlin Halla
              </a>
              {/* Desktop Navigation */}
              <div className="hidden md:flex items-center space-x-1">
                {navLinks.map(({ to, icon: Icon, label }) => (
                  <NavLink
                    key={to}
                    to={to}
                    className={({ isActive }) =>
                      cn(
                        "flex items-center gap-2 px-3 py-2 text-sm font-medium rounded-md transition-colors",
                        isActive
                          ? "bg-primary/10 text-primary-foreground font-medium border border-primary/20"
                          : "text-muted-foreground hover:text-foreground hover:bg-primary/5"
                      )
                    }
                  >
                    <Icon className="h-4 w-4" />
                    {label}
                  </NavLink>
                ))}
              </div>
            </div>

            <div className="flex items-center gap-4">
              <a
                href="https://www.linkedin.com/in/caitlinhalla"
                target="_blank"
                rel="noopener noreferrer"
                className="text-muted-foreground hover:text-foreground transition-colors"
                aria-label="LinkedIn Profile"
              >
                <FaLinkedin className="h-5 w-5" />
              </a>
              <a href="mailto:caitlinhalla@gmail.com?subject=Portfolio">
                <Button variant="ghost" size="icon" asChild className="w-full sm:w-auto">
                  <Mail className="mr-2 h-4 w-4" />
                </Button>
              </a>

              {/* Mobile Menu Button */}
              <button
                className="md:hidden p-2 text-muted-foreground hover:text-foreground transition-colors"
                onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                aria-label="Toggle mobile menu"
              >
                {mobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
              </button>
            </div>
          </div>

          {/* Mobile Navigation */}
          {mobileMenuOpen && (
            <div className="md:hidden border-t bg-card/50 backdrop-blur supports-[backdrop-filter]:bg-card/20">
              <div className="px-2 pt-2 pb-3 space-y-1">
                {navLinks.map(({ to, icon: Icon, label }) => (
                  <NavLink
                    key={to}
                    to={to}
                    onClick={() => setMobileMenuOpen(false)}
                    className={({ isActive }) =>
                      cn(
                        "flex items-center gap-3 px-3 py-3 text-base font-medium rounded-md transition-colors w-full",
                        isActive
                          ? "bg-primary/10 text-primary-foreground font-medium border border-primary/20"
                          : "text-muted-foreground hover:text-foreground hover:bg-primary/5"
                      )
                    }
                  >
                    <Icon className="h-5 w-5" />
                    {label}
                  </NavLink>
                ))}
              </div>
            </div>
          )}
        </div>
      </nav>
      <main className="container mx-auto px-4 py-6 sm:py-8">
        <Outlet />
      </main>
    </div>
  )
}