import { ImageIcon } from 'lucide-react';
import Image from 'next/image';
import { Container } from './container';
import { Carousel, CarouselContent, CarouselItem, CarouselNext, CarouselPrevious } from '@/components/ui/carousel';
import { cn } from '@/lib/utils';
import CountUp from '@/components/reactbits/count-up';

type Achievement = {
    title: string;
    prize: number;
    prizeNote?: string;
    description: string;
    // To add photos: put the files in /public and list their paths here, e.g. '/achievements/bdc_1.jpg'
    images: string[];
};

const achievements: Achievement[] = [
    {
        title: 'Foundry Hackathon, 1st place',
        prize: 10000,
        description:
            'Architected and developed an agentic AI-powered video clipping system adopting a multi-agent pipeline with Ollama and DeepFace, securing first place in the Best Software Track.',
        images: ['/foundry_1.JPG', '/foundry_2.JPG', '/foundry_3.JPG', '/foundry_4.JPG', '/aces_certificate.jpg'],
    },
    {
        title: 'Bicycle Design Challenge, Rank 1',
        prize: 30000,
        prizeNote: 'team prize',
        description: 'Led Hermes as Team Manager to Rank 1 for Best Overall Performance at the Bicycle Design Challenge (BDC).',
        images: [],
    },
    {
        title: 'Shark Tank competition, 3rd place',
        prize: 5000,
        description: 'Won 3rd place at a Shark Tank competition.',
        images: [],
    },
    {
        title: 'Debate competition',
        prize: 15000,
        description: 'Won ₹15,000 in a debate competition.',
        images: [],
    },
    {
        title: 'Freelance software',
        prize: 15000,
        prizeNote: 'earned',
        description: 'Built and sold application software to finance and insurance advisors.',
        images: [],
    },
];

function Photos({ item }: { item: Achievement }) {
    if (item.images.length === 0) {
        return (
            <div className="viewfinder flex aspect-[4/3] items-center justify-center rounded-lg bg-muted text-muted-foreground">
                <span className="flex items-center gap-2 text-sm">
                    <ImageIcon className="size-4" strokeWidth={1.5} aria-hidden="true" />
                    Photo coming soon
                </span>
            </div>
        );
    }
    return (
        <Carousel className="w-full">
            <CarouselContent>
                {item.images.map((src, i) => (
                    <CarouselItem key={src}>
                        <div className="relative aspect-[4/3] overflow-hidden rounded-lg bg-muted">
                            <Image src={src} alt={`${item.title}, photo ${i + 1}`} fill className="object-cover" />
                        </div>
                    </CarouselItem>
                ))}
            </CarouselContent>
            {item.images.length > 1 && (
                <>
                    <CarouselPrevious className="left-3" />
                    <CarouselNext className="right-3" />
                </>
            )}
        </Carousel>
    );
}

export default function Achievements() {
    return (
        <Container id="achievements">
            <h2 className="text-3xl md:text-4xl font-medium tracking-[-0.02em] text-foreground">Achievements</h2>
            <div className="mt-10 grid grid-cols-1 gap-x-8 gap-y-12 md:grid-cols-2">
                {achievements.map((item, index) => {
                    const featured = index === 0;
                    return (
                        <article
                            key={item.title}
                            className={cn('grid content-start gap-5', featured && 'md:col-span-2 md:grid-cols-12 md:items-center md:gap-10')}
                        >
                            <div className={cn(featured && 'md:col-span-7')}>
                                <Photos item={item} />
                            </div>
                            <div className={cn('space-y-2', featured && 'md:col-span-5')}>
                                <p className="flex items-baseline gap-2 text-primary">
                                    <CountUp
                                        to={item.prize}
                                        prefix="₹"
                                        separator=","
                                        duration={1.6}
                                        className={cn('font-mono font-medium tabular-nums', featured ? 'text-4xl' : 'text-2xl')}
                                    />
                                    {item.prizeNote && <span className="text-sm text-muted-foreground">{item.prizeNote}</span>}
                                </p>
                                <h3 className={cn('font-medium text-foreground', featured ? 'text-2xl' : 'text-lg')}>
                                    {item.title}
                                </h3>
                                <p className="leading-7 text-muted-foreground">{item.description}</p>
                            </div>
                        </article>
                    );
                })}
            </div>
        </Container>
    );
}
