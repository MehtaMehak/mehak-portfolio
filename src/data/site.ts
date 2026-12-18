export type NavHref = '#about' | '#work' | '#experience' | '#contact'
export type ContactChannelId = 'github' | 'linkedin' | 'email' | 'resume'

export interface NavItem {
  label: string
  href: NavHref
}

export interface ContactChannel {
  id: ContactChannelId
  label: string
  /** Full target ('https://…', 'mailto:…', '/resume.pdf') or null while unavailable. Null channels are omitted at render time. */
  href: string | null
  /** Suggested filename for the résumé download (resume channel only). */
  download?: string
}

export interface SiteContent {
  name: string
  monogram: string
  hero: {
    eyebrow: string
    headline: { lead: string; separator: string; tail: string }
    description: string
    primaryCta: { label: string; href: '#work' }
  }
  nav: NavItem[]
  contact: {
    heading: string
    description: string
    channels: ContactChannel[]
  }
}

/**
 * Keep the <title> and meta description in index.html in sync with `hero.headline`
 * and `hero.description` below.
 */
export const site: SiteContent = {
  name: 'Mehak Mehta',
  monogram: 'MM',
  hero: {
    eyebrow: 'AI PRODUCT MANAGER · PRODUCT BUILDER',
    headline: {
      lead: 'AI Product Manager',
      separator: '|',
      tail: 'Product Strategy & Technical Execution',
    },
    description:
      'I combine product discovery, data analysis and hands-on AI development to turn user problems into practical product experiences.',
    primaryCta: { label: 'Explore My Work', href: '#work' },
  },
  nav: [
    { label: 'About', href: '#about' },
    { label: 'Work', href: '#work' },
    { label: 'Experience', href: '#experience' },
    { label: 'Contact', href: '#contact' },
  ],
  contact: {
    heading: "Let's Connect",
    description:
      'Open to AI Product Manager, Product Manager and Technical Product Manager opportunities.',
    channels: [
      { id: 'github', label: 'GitHub', href: 'https://github.com/MehtaMehak' },
      {
        id: 'linkedin',
        label: 'LinkedIn',
        href: 'https://www.linkedin.com/in/mehak-mehta-productmgt/',
      },
      { id: 'email', label: 'Email', href: 'mailto:mehakmehta1232@gmail.com' },
      { id: 'resume', label: 'Download Résumé', href: '/resume.pdf' },
    ],
  },
}

/** Single source of truth for conditional channels (Hero résumé CTA, Contact buttons). */
export function getContactChannel(id: ContactChannelId): ContactChannel | undefined {
  return site.contact.channels.find((channel) => channel.id === id)
}
