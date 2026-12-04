import { ArrowUpRight } from 'lucide-react'
import SpotlightCard from '@/components/reactbits/spotlight-card'
import { Container } from './container'
import { cn } from '@/lib/utils'

const projects = [
  {
    title: 'Haze AI',
    when: '2026 – Present',
    kind: 'Embeddable AI chatbot-as-a-service',
    href: 'https://hazeai.in',
    description:
      "Founded and built a one-script-tag chatbot grounded in each business's own content, with email lead capture, Google Calendar booking and WhatsApp support. One server serves many companies. Cut LLM cost with prompt caching, deployed on Render and Vercel, and acquired a paying customer.",
    tags: ['FastAPI', 'Claude API', 'Google Calendar API', 'WhatsApp Cloud API', 'Render', 'Vercel'],
  },
  {
    title: 'Premium Comparator',
    when: '2026',
    kind: 'Motor insurance quote comparison tool for CoverFirst',
    href: '',
    description:
      'A fully local Python/Flask tool that turns up to 5 motor insurance PDF quotes into a styled side-by-side Excel sheet. Cross-checks two PDF engines, detects 15+ add-ons while rejecting "not opted" mentions, and uses Tesseract OCR for scanned PDFs (about 95% success on ICICI). Cut a roughly 1-hour task to under a minute.',
    tags: ['Python', 'Flask', 'Tesseract OCR', 'PyMuPDF', 'pdfplumber'],
  },
  {
    title: 'ClipCraft',
    when: '2026',
    kind: 'Open-source video clipper',
    href: '',
    description:
      'Finds and cuts scenes from video by dialogue transcription, face detection, or plain-English prompts run locally with Ollama, with a REST API and a React interface.',
    tags: ['FastAPI', 'React', 'FFmpeg', 'Ollama'],
  },
]

export function ProjectsSection() {
  return (
    <Container id="projects" className="dark bg-background">
      <h2 className="text-3xl md:text-4xl font-medium tracking-[-0.02em] text-foreground">Projects</h2>
      <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2">
        {projects.map((project, idx) => (
          <SpotlightCard
            key={project.title}
            theme="dark"
            spotlightColor="#2ee6a6"
            intensity={0.35}
            style={{ '--spotlight-card-surface': 'var(--card)' } as React.CSSProperties}
            className={cn('flex flex-col gap-4 rounded-2xl p-6 md:p-8', idx === 0 && 'md:col-span-2')}
          >
            <div className="flex items-baseline justify-between gap-4">
              <h3 className={cn('font-medium text-foreground', idx === 0 ? 'text-2xl' : 'text-xl')}>
                {project.title}
              </h3>
              <span className="font-mono text-sm tabular-nums text-muted-foreground whitespace-nowrap">
                {project.when}
              </span>
            </div>
            <p className="-mt-2 text-sm text-muted-foreground">{project.kind}</p>
            <p className={cn('leading-7 text-foreground/80', idx === 0 && 'max-w-3xl')}>{project.description}</p>
            <ul className="mt-auto flex flex-wrap gap-2 pt-2">
              {project.tags.map((tag) => (
                <li key={tag} className="rounded-md bg-muted px-2 py-1 text-sm text-muted-foreground">
                  {tag}
                </li>
              ))}
            </ul>
            {project.href && (
              <a
                href={project.href}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex w-fit items-center gap-1 rounded-md text-sm font-medium text-primary hover:underline underline-offset-4"
              >
                {project.href.replace('https://', '')}
                <ArrowUpRight className="size-4" strokeWidth={1.5} aria-hidden="true" />
              </a>
            )}
          </SpotlightCard>
        ))}
      </div>
    </Container>
  )
}
