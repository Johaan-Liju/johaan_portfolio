import { Container } from './container'

const education = [
  {
    school: 'Cochin University of Science and Technology (CUSAT)',
    detail: 'B.Tech in Computer Science and Engineering',
    when: '2024 – 2028',
    score: 'CGPA 8.02',
  },
  {
    school: 'Chavara Public School',
    detail: '12th grade, A1 in all subjects',
    when: '',
    score: '94.4%',
  },
]

export function AboutSection() {
  return (
    <Container id="about">
      <div className="grid grid-cols-1 md:grid-cols-12 gap-12">
        <div className="md:col-span-7 space-y-6">
          <h2 className="text-3xl md:text-4xl font-medium tracking-[-0.02em] text-foreground">About</h2>
          <p className="text-lg leading-8 text-foreground">
            I&apos;m a Computer Science and Engineering student at CUSAT who likes taking projects from an idea to
            something people use.
          </p>
          <p className="leading-7 text-muted-foreground">
            My work spans production web development, LLM applications and sensor-based embedded systems. Outside
            class I lead engineering teams, in autonomous drone racing and in bicycle design.
          </p>
          <div className="space-y-3 pt-2">
            <p className="text-sm text-muted-foreground">Languages</p>
            <div className="flex flex-wrap gap-2">
              {['English', 'Malayalam', 'French'].map((lang) => (
                <span key={lang} className="px-3 py-1 text-sm bg-muted text-foreground rounded-md">
                  {lang}
                </span>
              ))}
            </div>
          </div>
        </div>

        <div className="md:col-span-5 space-y-4 md:pt-16">
          <h3 className="text-sm text-muted-foreground">Education</h3>
          <ul className="divide-y divide-border border-y border-border">
            {education.map((item) => (
              <li key={item.school} className="py-5 space-y-1">
                <p className="font-medium text-foreground">{item.school}</p>
                <p className="text-sm text-muted-foreground">{item.detail}</p>
                <p className="flex justify-between gap-4 pt-1 font-mono text-sm tabular-nums text-foreground">
                  <span>{item.score}</span>
                  <span className="text-muted-foreground">{item.when}</span>
                </p>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </Container>
  )
}
