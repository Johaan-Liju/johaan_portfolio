import { Mail, Phone, Linkedin, Github } from 'lucide-react'
import { Container } from './container'

const contactInfo = [
  { icon: Mail, label: 'Email', value: 'johaanliju@gmail.com', href: 'mailto:johaanliju@gmail.com' },
  { icon: Phone, label: 'Phone', value: '+91 9611709663', href: 'tel:+919611709663' },
  { icon: Linkedin, label: 'LinkedIn', value: 'johaan-liju', href: 'https://www.linkedin.com/in/johaan-liju/' },
  { icon: Github, label: 'GitHub', value: 'Johaan-Liju', href: 'https://github.com/Johaan-Liju' },
]

export function ContactSection() {
  return (
    <Container id="contact" className="theme-teal bg-background">
      <div className="grid grid-cols-1 gap-12 md:grid-cols-12">
        <div className="space-y-6 md:col-span-6">
          <h2 className="text-3xl md:text-4xl font-medium tracking-[-0.02em] text-foreground">Contact</h2>
          <p className="text-lg leading-8 text-foreground max-w-md">
            Open to internships and freelance work, especially in AI, web development and embedded systems.
          </p>
          <a
            href="mailto:johaanliju@gmail.com"
            className="inline-flex h-12 items-center rounded-lg bg-primary px-5 font-medium text-primary-foreground transition-colors hover:bg-primary/90 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"
          >
            Email me
          </a>
        </div>

        <ul className="divide-y divide-border border-y border-border md:col-span-6">
          {contactInfo.map((item) => {
            const Icon = item.icon
            const external = item.href.startsWith('http')
            return (
              <li key={item.label}>
                <a
                  href={item.href}
                  target={external ? '_blank' : undefined}
                  rel={external ? 'noopener noreferrer' : undefined}
                  className="group flex items-center gap-3 py-4 transition-colors"
                >
                  <Icon className="size-[18px] text-muted-foreground" strokeWidth={1.5} aria-hidden="true" />
                  <span className="w-20 text-sm text-muted-foreground">{item.label}</span>
                  <span className="break-all text-foreground underline-offset-4 group-hover:underline">
                    {item.value}
                  </span>
                </a>
              </li>
            )
          })}
        </ul>
      </div>
    </Container>
  )
}
