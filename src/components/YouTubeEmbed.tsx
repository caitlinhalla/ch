import { useState } from "react"
import { Play } from "lucide-react"

/**
 * Click-to-load YouTube player. Shows the video thumbnail until the visitor
 * presses play, so no YouTube scripts or cookies load before then. Uses the
 * privacy-enhanced youtube-nocookie.com player.
 */
export function YouTubeEmbed({ id, title }: { id: string; title: string }) {
  const [playing, setPlaying] = useState(false)

  if (playing) {
    return (
      <iframe
        className="aspect-video w-full rounded-lg border"
        src={`https://www.youtube-nocookie.com/embed/${id}?autoplay=1&rel=0`}
        title={title}
        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
        referrerPolicy="strict-origin-when-cross-origin"
        allowFullScreen
      />
    )
  }

  return (
    <button
      type="button"
      onClick={() => setPlaying(true)}
      className="group relative block aspect-video w-full overflow-hidden rounded-lg border bg-muted"
    >
      <img
        src={`https://i.ytimg.com/vi/${id}/hqdefault.jpg`}
        alt=""
        loading="lazy"
        className="size-full object-cover transition-opacity group-hover:opacity-90"
      />
      <span className="absolute inset-0 flex items-center justify-center">
        <span className="flex size-16 items-center justify-center rounded-full bg-background/90 text-foreground shadow-lg transition-transform group-hover:scale-105 group-focus-visible:scale-105">
          <Play className="size-7 translate-x-0.5 fill-current" aria-hidden="true" />
        </span>
      </span>
      <span className="sr-only">Play video: {title}</span>
    </button>
  )
}
