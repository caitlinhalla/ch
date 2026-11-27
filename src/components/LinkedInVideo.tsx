import { useState } from "react"
import { Play } from "lucide-react"
import { cn } from "@/lib/utils"

/**
 * Click-to-load player for a video posted natively on LinkedIn. Until the
 * visitor presses play, nothing loads from LinkedIn (no scripts or cookies).
 * The videos are vertical, so the frame is portrait.
 */
export function LinkedInVideo({
  activityId,
  title,
  className,
  showTitle = true,
}: {
  /** The number in the post URL after "activity-" */
  activityId: string
  title: string
  className?: string
  /** Print the title on the poster. Turn off when a caption below repeats it. */
  showTitle?: boolean
}) {
  const [playing, setPlaying] = useState(false)
  const frame = cn("aspect-[9/14] w-full overflow-hidden rounded-xl border", className)

  if (playing) {
    return (
      <iframe
        className={cn(frame, "bg-black")}
        src={`https://www.linkedin.com/embed/feed/update/urn:li:activity:${activityId}?compact=1`}
        title={title}
        allow="autoplay; encrypted-media; picture-in-picture"
        referrerPolicy="strict-origin-when-cross-origin"
        allowFullScreen
      />
    )
  }

  return (
    <button
      type="button"
      onClick={() => setPlaying(true)}
      className={cn(frame, "group relative flex flex-col justify-between bg-neutral-950 p-5 text-left text-white dark:border-white/20")}
    >
      <span className="text-sm font-medium opacity-80">Video on LinkedIn</span>
      <span className="absolute top-1/2 left-1/2 flex size-16 -translate-1/2 items-center justify-center rounded-full bg-primary text-primary-foreground shadow-lg transition-transform group-hover:scale-105 group-focus-visible:scale-105">
        <Play className="size-7 translate-x-0.5 fill-current" aria-hidden="true" />
      </span>
      {showTitle ? (
        <span className="font-display text-2xl leading-tight font-semibold">
          <span className="sr-only">Play video: </span>
          {title}
        </span>
      ) : (
        <span className="sr-only">Play video: {title}</span>
      )}
    </button>
  )
}
