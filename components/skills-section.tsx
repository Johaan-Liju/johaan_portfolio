import { Container } from './container'

const skillGroups = [
  { category: 'Languages', skills: 'Python, C/C++, JavaScript' },
  { category: 'Backend and web', skills: 'FastAPI, Flask, REST APIs, HTML, CSS, JavaScript' },
  {
    category: 'AI and data',
    skills:
      'Machine learning, LLM applications (Claude API, Ollama), prompt engineering, OCR (Tesseract), PDF parsing (PyMuPDF, pdfplumber), agentic AI',
  },
  { category: 'Embedded', skills: 'Arduino, microcontrollers, motion and PIR sensors' },
  {
    category: 'Integrations and tools',
    skills: 'Google Calendar API, WhatsApp Cloud API, FFmpeg, Git, GitHub, Render, Vercel',
  },
  { category: 'Core CS', skills: 'Algorithms' },
]

export function SkillsSection() {
  return (
    <Container id="skills" className="bg-mint">
      <h2 className="text-3xl md:text-4xl font-medium tracking-[-0.02em] text-foreground">Skills</h2>
      <dl className="mt-10 divide-y divide-border border-y border-border">
        {skillGroups.map((group) => (
          <div key={group.category} className="grid grid-cols-1 gap-1 py-5 md:grid-cols-12 md:gap-8">
            <dt className="text-sm leading-7 text-muted-foreground md:col-span-3">{group.category}</dt>
            <dd className="leading-7 text-foreground md:col-span-9">{group.skills}</dd>
          </div>
        ))}
      </dl>
    </Container>
  )
}
