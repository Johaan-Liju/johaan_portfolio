import { Container } from './container'

type Entry = { role: string; org: string; meta: string; description: string }

const work: Entry[] = [
  {
    role: 'Web Developer & Chatbot Integrator',
    org: 'CoverFirst, an IRDAI-licensed motor insurance brokerage',
    meta: '2025 – Present',
    description:
      'Designed and developed the company website and integrated an AI-powered chatbot for customer queries and navigation. Owned front-end UI/UX and chatbot-to-site integration end to end, and built internal Python tools that automate staff workflows.',
  },
  {
    role: 'Embedded Systems Intern',
    org: 'IFIHomes, Arduino and sensor-based smart-home technology',
    meta: '2-week internship',
    description:
      'Worked with Arduino microcontrollers and sensors for real-time data acquisition and automation. Collaborated with a team to design motion and PIR sensors for smart-home embedded systems.',
  },
]

const leadership: Entry[] = [
  {
    role: 'Co-Lead & Project Manager',
    org: 'Team Singularity (A2RL), autonomous drone racing',
    meta: 'CUSAT',
    description:
      "Co-lead CUSAT's autonomous drone-racing team competing in the A2RL series, coordinating work across robotics and autonomous-flight systems.",
  },
  {
    role: 'Team Manager, formerly Vice-Captain',
    org: 'Hermes, SAE Bicycle Design',
    meta: 'CUSAT',
    description:
      'Manage the bicycle design team and build for the Bicycle Design Challenge. Lead sponsorship outreach and negotiate branding deliverables.',
  },
]

function EntryList({ title, entries }: { title: string; entries: Entry[] }) {
  return (
    <div className="space-y-4">
      <h3 className="text-sm text-muted-foreground">{title}</h3>
      <ul className="divide-y divide-border border-y border-border">
        {entries.map((entry) => (
          <li key={entry.role + entry.org} className="py-6">
            <div className="flex flex-col gap-1 md:flex-row md:items-baseline md:justify-between md:gap-6">
              <h4 className="text-lg font-medium text-foreground">{entry.role}</h4>
              <span className="font-mono text-sm tabular-nums text-muted-foreground whitespace-nowrap">
                {entry.meta}
              </span>
            </div>
            <p className="mt-1 text-sm text-muted-foreground">{entry.org}</p>
            <p className="mt-3 max-w-3xl leading-7 text-foreground/80">{entry.description}</p>
          </li>
        ))}
      </ul>
    </div>
  )
}

export function ExperienceSection() {
  return (
    <Container id="experience" className="bg-mint">
      <h2 className="text-3xl md:text-4xl font-medium tracking-[-0.02em] text-foreground">Experience</h2>
      <div className="mt-10 space-y-12">
        <EntryList title="Work" entries={work} />
        <EntryList title="Leadership" entries={leadership} />
      </div>
    </Container>
  )
}
