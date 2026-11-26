import { cn } from "@/lib/utils"

/** A real <ul> with brand-coloured markers, so lists are announced as lists. */
export function BulletList({ items, className }: { items: string[]; className?: string }) {
  return (
    <ul className={cn("list-disc space-y-2 pl-5 marker:text-link", className)}>
      {items.map((item) => (
        <li key={item} className="pl-1 leading-relaxed">
          {item}
        </li>
      ))}
    </ul>
  )
}
