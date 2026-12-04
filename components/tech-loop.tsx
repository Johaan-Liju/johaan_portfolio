import LogoLoop from '@/components/reactbits/logo-loop'

const stack = [
  'Python', 'C/C++', 'JavaScript', 'FastAPI', 'Flask', 'React', 'Claude API', 'Ollama', 'Tesseract OCR',
  'PyMuPDF', 'FFmpeg', 'Arduino', 'WhatsApp Cloud API', 'Google Calendar API', 'Git', 'Render', 'Vercel',
]

// Scrolling tech-stack band between the hero and About
export function TechLoop() {
  return (
    <div className="dark bg-background border-y border-border py-6 text-muted-foreground">
      <LogoLoop
        logos={stack.map((name) => ({ node: <span className="font-mono">{name}</span>, title: name }))}
        speed={60}
        logoHeight={18}
        gap={40}
        pauseOnHover
        ariaLabel="Tech stack"
      />
    </div>
  )
}
