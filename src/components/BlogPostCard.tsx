import { Calendar, Clock, ExternalLink as ExternalLinkIcon } from "lucide-react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "./ui/card"
import { Badge } from "./ui/badge"
import { ExternalLink } from "./ExternalLink"
import { formatPostDate } from "@/lib/format"
import type { BlogPost } from "@/types/BlogPost"

export function BlogPostCard({ post }: { post: BlogPost }) {
  const date = formatPostDate(post.date)
  const hasReadTime = post.readTime && post.readTime !== "Not available"

  return (
    // The whole card is clickable (stretched link), but only the title is the
    // accessible link, so screen readers don't read the full card as one link.
    <Card className="relative gap-4 transition-colors focus-within:border-primary hover:border-primary/70">
      <CardHeader>
        <CardTitle as="h2" className="text-lg leading-snug sm:text-xl">
          <ExternalLink
            href={post.link}
            className="outline-none after:absolute after:inset-0 after:rounded-xl after:content-[''] hover:text-link focus-visible:after:outline-2 focus-visible:after:outline-offset-2 focus-visible:after:outline-ring"
          >
            {post.title}
            <ExternalLinkIcon className="ml-1.5 inline size-4 align-baseline text-muted-foreground" aria-hidden="true" />
          </ExternalLink>
        </CardTitle>
        <CardDescription className="text-base leading-relaxed">{post.description}</CardDescription>
      </CardHeader>
      <CardContent className="flex flex-col gap-3">
        {post.tags.length > 0 && (
          <ul className="flex flex-wrap gap-1.5" aria-label="Tags">
            {post.tags.map((tag) => (
              <li key={tag}>
                <Badge variant="secondary">{tag}</Badge>
              </li>
            ))}
          </ul>
        )}
        <p className="flex flex-wrap items-center gap-x-4 gap-y-1 text-sm text-muted-foreground">
          <span className="flex items-center gap-1.5">
            <Calendar className="size-3.5" aria-hidden="true" />
            <time dateTime={date.iso}>{date.label}</time>
          </span>
          {hasReadTime && (
            <span className="flex items-center gap-1.5">
              <Clock className="size-3.5" aria-hidden="true" />
              {post.readTime}
            </span>
          )}
        </p>
      </CardContent>
    </Card>
  )
}
