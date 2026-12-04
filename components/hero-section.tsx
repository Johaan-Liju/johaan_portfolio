import Image from 'next/image'
import SplitText from '@/components/reactbits/split-text'
import TextType from '@/components/reactbits/text-type'
import DotGrid from '@/components/reactbits/dot-grid'

export function HeroSection() {
  return (
    <section className="dark relative isolate overflow-hidden bg-background min-h-svh flex items-center pt-28 pb-16 px-6">
      {/* interactive dot field: dots light up around the crosshair, click sends a shockwave */}
      <div className="absolute inset-0 -z-10" aria-hidden="true">
        <DotGrid dotSize={4} gap={22} baseColor="#17332f" activeColor="#2ee6a6" proximity={150} shockRadius={260} fade={0.5} />
      </div>

      <div className="max-w-5xl w-full mx-auto grid grid-cols-1 md:grid-cols-12 gap-12 md:gap-16 items-center">
        <div className="md:col-span-7 space-y-8">
          <div className="space-y-5">
            <SplitText
              text="Johaan Liju James"
              tag="h1"
              textAlign="left"
              trigger="load"
              splitType="chars"
              delay={30}
              duration={0.9}
              className="text-5xl md:text-7xl font-medium tracking-[-0.03em] leading-[1.06] text-foreground"
            />
            <TextType
              as="p"
              className="font-mono text-lg text-primary min-h-7"
              prefix="> "
              text={[
                'building Haze AI, an embeddable chatbot',
                'shipping web tools for CoverFirst',
                "co-leading CUSAT's drone-racing team",
                'won 1st place at Foundry Hackathon',
              ]}
              typingSpeed={45}
              pauseDuration={1800}
              cursorCharacter="_"
            />
          </div>

          <p className="text-base leading-7 text-muted-foreground max-w-xl">
            Computer Science student at CUSAT building AI, web and embedded projects that ship. I run Haze AI, an
            embeddable chatbot with a paying customer, build web tools for a motor insurance brokerage, and co-lead
            CUSAT&apos;s autonomous drone-racing team.
          </p>

          <div className="flex flex-wrap gap-3">
            <a
              href="#projects"
              className="inline-flex h-12 items-center rounded-lg bg-primary px-5 font-medium text-primary-foreground transition-colors hover:bg-primary/90 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"
            >
              View projects
            </a>
            <a
              href="/Johaan_Liju_James_CV.pdf"
              download="Johaan_Liju_James_CV.pdf"
              className="inline-flex h-12 items-center rounded-lg border border-border bg-card/60 px-5 font-medium text-foreground backdrop-blur transition-colors hover:bg-muted focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"
            >
              Download resume
            </a>
          </div>
        </div>

        <div className="md:col-span-5 flex justify-center md:justify-end">
          <div className="viewfinder w-full max-w-[320px] text-primary [--vf-inset:-12px]">
            <div className="relative aspect-[4/5] overflow-hidden rounded-lg bg-muted">
              <Image
                src="https://hebbkx1anhila5yf.public.blob.vercel-storage.com/johaan-iKLgEHvCMZxk8fHaW9AtqoB8IlQRom.jpg"
                alt="Johaan Liju James"
                fill
                className="object-cover"
                priority
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
