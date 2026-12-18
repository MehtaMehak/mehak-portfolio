import { useEffect, useState } from 'react'

/**
 * Tracks which of the given section ids is currently crossing the reading line
 * (a thin horizontal band around 40–45% of the viewport). When the reading
 * line sits in an unobserved section (Expertise, Education, Skills) the active
 * id clears so no link stays highlighted.
 */
export function useActiveSection(sectionIds: readonly string[]): string | null {
  const [activeId, setActiveId] = useState<string | null>(null)

  useEffect(() => {
    const elements = sectionIds
      .map((id) => document.getElementById(id))
      .filter((element): element is HTMLElement => element !== null)

    if (elements.length === 0 || typeof IntersectionObserver === 'undefined') return

    const visible = new Set<string>()
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            visible.add(entry.target.id)
          } else {
            visible.delete(entry.target.id)
          }
        }

        const current = sectionIds.find((id) => visible.has(id))
        setActiveId(current ?? null)
      },
      { rootMargin: '-40% 0px -55% 0px', threshold: 0 },
    )

    elements.forEach((element) => observer.observe(element))
    return () => observer.disconnect()
  }, [sectionIds])

  return activeId
}
