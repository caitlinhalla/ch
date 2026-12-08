import { useState } from "react"
import { Link, NavLink, Outlet } from "react-router"
import { cn } from "@/lib/utils"
import { FileText, User, PenTool, Menu, Mic, Code, Mail } from "lucide-react"
import { FaGithub, FaLinkedin } from "react-icons/fa"
import { ExternalLink } from "./ExternalLink"
import { ThemeToggle } from "./ThemeToggle"
import { Sheet, SheetContent, SheetDescription, SheetTitle, SheetTrigger } from "./ui/sheet"

const navLinks = [
  { to: "/", icon: User, label: "About" },
  { to: "/resume", icon: FileText, label: "Resume" },
  { to: "/writing", icon: PenTool, label: "Writing" },
  { to: "/speaking", icon: Mic, label: "Speaking" },
  { to: "/projects", icon: Code, label: "Projects" },
]

const socialLinks = [
  { href: "https://www.linkedin.com/in/caitlinhalla", label: "LinkedIn" },
  { href: "https://github.com/caitlinhalla", label: "GitHub" },
  { href: "https://www.instagram.com/caitlindecodes/", label: "Instagram" },
]

const navLinkClass = ({ isActive }: { isActive: boolean }) =>
  cn(
    "flex items-center gap-2 rounded-md px-3 py-2 text-sm font-medium transition-colors",
    isActive
      ? "bg-primary/15 text-foreground shadow-[inset_0_-2px_0_var(--primary)]"
      : "text-muted-foreground hover:bg-primary/10 hover:text-foreground"
  )

const iconLinkClass =
  "inline-flex size-10 items-center justify-center rounded-md text-muted-foreground transition-colors hover:bg-primary/10 hover:text-foreground"

export default function Layout() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)


  return (
    <div className="flex min-h-screen flex-col bg-background">
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-3 focus:z-50 focus:rounded-md focus:bg-background focus:px-4 focus:py-2 focus:shadow-md"
      >
        Skip to content
      </a>
      <header className="sticky top-0 z-40 border-b bg-background/85 backdrop-blur supports-[backdrop-filter]:bg-background/70">
        <div className="container mx-auto px-4">
          <div className="flex h-16 items-center justify-between">
            <div className="flex items-center gap-8">
              <Link to="/" className="text-lg font-bold tracking-tight text-foreground sm:text-xl">
                Caitlin Halla
              </Link>
              <nav aria-label="Main" className="hidden md:block">
                <ul className="flex items-center gap-1">
                  {navLinks.map(({ to, icon: Icon, label }) => (
                    <li key={to}>
                      <NavLink to={to} end={to === "/"} className={navLinkClass}>
                        <Icon className="size-4" aria-hidden="true" />
                        {label}
                      </NavLink>
                    </li>
                  ))}
                </ul>
              </nav>
            </div>

            <div className="flex items-center gap-1">
              <ExternalLink href="https://www.linkedin.com/in/caitlinhalla" className={iconLinkClass} aria-label="LinkedIn">
                <FaLinkedin className="size-5" aria-hidden="true" />
              </ExternalLink>
              <ExternalLink href="https://github.com/caitlinhalla" className={iconLinkClass} aria-label="GitHub">
                <FaGithub className="size-5" aria-hidden="true" />
              </ExternalLink>
              <a href="mailto:caitlinhalla@gmail.com?subject=Portfolio" className={iconLinkClass} aria-label="Email Caitlin">
                <Mail className="size-5" aria-hidden="true" />
              </a>
              <ThemeToggle className={cn(iconLinkClass, "cursor-pointer")} />
              <Sheet open={mobileMenuOpen} onOpenChange={setMobileMenuOpen}>
                <SheetTrigger className={cn(iconLinkClass, "md:hidden")} aria-label="Open menu">
                  <Menu className="size-5" aria-hidden="true" />
                </SheetTrigger>
                <SheetContent>
                  <SheetTitle>Caitlin Halla</SheetTitle>
                  <SheetDescription className="sr-only">Site navigation</SheetDescription>
                  <nav aria-label="Main">
                    <ul className="space-y-1">
                      {navLinks.map(({ to, icon: Icon, label }) => (
                        <li key={to}>
                          <NavLink
                            to={to}
                            end={to === "/"}
                            onClick={() => setMobileMenuOpen(false)}
                            className={(s) => cn(navLinkClass(s), "gap-3 py-3 text-base")}
                          >
                            <Icon className="size-5" aria-hidden="true" />
                            {label}
                          </NavLink>
                        </li>
                      ))}
                    </ul>
                  </nav>
                </SheetContent>
              </Sheet>
            </div>
          </div>

        </div>
      </header>

      <main id="main" tabIndex={-1} className="container mx-auto flex-1 px-4 py-10 outline-none sm:py-14">
        <Outlet />
      </main>

      <footer className="border-t">
        <div className="container mx-auto flex flex-col items-center justify-between gap-2 px-4 py-6 text-sm text-muted-foreground sm:flex-row">
          <p>© {new Date().getFullYear()} Caitlin Halla</p>
          <ul className="flex flex-wrap items-center justify-center gap-x-5 gap-y-1">
            {socialLinks.map(({ href, label }) => (
              <li key={label}>
                <ExternalLink href={href} className="underline-offset-4 hover:text-foreground hover:underline">
                  {label}
                </ExternalLink>
              </li>
            ))}
            <li>
              <a href="mailto:caitlinhalla@gmail.com?subject=Portfolio" className="underline-offset-4 hover:text-foreground hover:underline">
                caitlinhalla@gmail.com
              </a>
            </li>
          </ul>
        </div>
      </footer>
    </div>
  )
}
