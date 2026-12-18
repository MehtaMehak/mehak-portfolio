import { Download, Mail } from 'lucide-react'
import { Container } from '@/components/layout/Container'
import { Section } from '@/components/layout/Section'
import { SectionHeading } from '@/components/layout/SectionHeading'
import { GitHubIcon, LinkedInIcon } from '@/components/ui/BrandIcons'
import { Button } from '@/components/ui/Button'
import { Reveal } from '@/components/ui/Reveal'
import { site } from '@/data/site'
import type { ContactChannel, ContactChannelId } from '@/data/site'

type AvailableChannel = ContactChannel & { href: string }

function ChannelIcon({ id, className }: { id: ContactChannelId; className?: string }) {
  switch (id) {
    case 'github':
      return <GitHubIcon className={className} />
    case 'linkedin':
      return <LinkedInIcon className={className} />
    case 'email':
      return <Mail aria-hidden="true" className={className} />
    case 'resume':
      return <Download aria-hidden="true" className={className} />
  }
}

interface ChannelActionProps {
  channel: AvailableChannel
  primary: boolean
}

function ChannelAction({ channel, primary }: ChannelActionProps) {
  return (
    <Button
      href={channel.href}
      variant={primary ? 'primary' : 'secondary'}
      download={channel.id === 'resume' ? (channel.download ?? true) : undefined}
      className="w-full sm:w-auto"
    >
      <ChannelIcon id={channel.id} className="size-4" />
      {channel.label}
    </Button>
  )
}

/**
 * Contact panel. Only channels with a non-null href are rendered; unavailable
 * channels (LinkedIn, Email, Résumé until supplied) are omitted entirely.
 */
export function Contact() {
  const { heading, description, channels } = site.contact
  const availableChannels = channels.filter(
    (channel): channel is AvailableChannel => channel.href !== null,
  )

  return (
    <Section id="contact" labelledBy="contact-heading">
      <Container>
        <Reveal>
          <div className="relative isolate overflow-hidden rounded-3xl border border-border bg-surface/60 px-6 py-12 text-center sm:px-12 sm:py-16">
            <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10">
              <div className="absolute -top-32 left-1/2 h-72 w-[36rem] max-w-none -translate-x-1/2 rounded-full bg-accent-500/15 blur-[100px]" />
            </div>

            <SectionHeading
              id="contact-heading"
              eyebrow="Contact"
              title={heading}
              description={description}
              align="center"
            />

            {availableChannels.length > 0 ? (
              <ul className="mx-auto mt-8 flex max-w-xl flex-col gap-3 sm:mt-10 sm:flex-row sm:flex-wrap sm:justify-center sm:gap-4">
                {availableChannels.map((channel) => (
                  <li key={channel.id} className="w-full sm:w-auto">
                    <ChannelAction channel={channel} primary={channel.id === 'github'} />
                  </li>
                ))}
              </ul>
            ) : null}
          </div>
        </Reveal>
      </Container>
    </Section>
  )
}
