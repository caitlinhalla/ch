import type { ComponentProps } from "react"

/**
 * A link that opens in a new tab. Screen-reader users hear that it opens a
 * new tab, which sighted users infer from the external-link icon.
 */
export function ExternalLink({ children, ...props }: ComponentProps<"a">) {
  return (
    <a target="_blank" rel="noopener noreferrer" {...props}>
      {children}
      <span className="sr-only"> (opens in a new tab)</span>
    </a>
  )
}
