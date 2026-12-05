import { ImageIcon } from 'lucide-react';
import Image from 'next/image';
import { Container } from './container';
import { Carousel, CarouselContent, CarouselItem, CarouselNext, CarouselPrevious } from '@/components/ui/carousel';
import { cn } from '@/lib/utils';
import CountUp from '@/components/reactbits/count-up';

// position: which part stays in frame when the 4:3 crop cuts the photo (CSS object-position)
type Photo = { src: string; alt: string; position?: string };

type Achievement = {
    title: string;
    prize: number;
    prizeNote?: string;
    description: string;
    // To add photos: put the files in /public/photos and list them here
    photos: Photo[];
};

const achievements: Achievement[] = [
    {
        title: 'Foundry Hackathon, 1st place',
        prize: 10000,
        description:
            'Architected and developed an agentic AI-powered video clipping system adopting a multi-agent pipeline with Ollama and DeepFace, securing first place in the Best Software as a Service Product Track.',
        photos: [
            { src: '/photos/foundry_1.jpg', alt: 'Presenting ClipCraft to the Foundry judges' },
            { src: '/photos/foundry_2.jpg', alt: 'The team holding the Foundry winners cheque' },
            { src: '/photos/foundry_3.jpg', alt: 'Building during the hackathon' },
            { src: '/photos/foundry_4.jpg', alt: "ClipCraft's upload and dialogue search screen" },
            { src: '/photos/aces_certificate.jpg', alt: 'Foundry 2026 certificate of achievement from ACES CUSAT' },
        ],
    },
    {
        title: 'Bicycle Design Challenge, Rank 1',
        prize: 30000,
        prizeNote: 'team prize',
        description:
            'Led Hermes as Team Manager to 1st place in overall performance at the SAEINDIA Southern Section Bicycle Design Challenge 2026–27, held at Nandha Engineering College, Erode.',
        photos: [
            { src: '/photos/hermes_2.jpeg', alt: 'Team Hermes with their bicycle at the SAEINDIA venue' },
            { src: '/photos/hermes_3.jpeg', alt: 'Team Hermes with the bicycle, plaque and certificates' },
            { src: '/photos/hermes_4.jpeg', alt: 'Plaque for 1st place in overall performance, BDC 2026–27' },
            { src: '/photos/hermes_5.jpeg', alt: '₹30,000 overall performance award cheque' },
            { src: '/photos/hermes_1.jpeg', alt: 'Team Hermes poster naming Johaan Liju as Team Manager', position: 'bottom' },
        ],
    },
    {
        title: 'Shark Tank competition, 3rd place',
        prize: 5000,
        description: 'Won 3rd place at a Shark Tank competition.',
        photos: [
            { src: '/photos/shark_1.jpg', alt: 'Receiving the Shark Tank certificate' },
            { src: '/photos/shark_3.jpg', alt: 'Pitching to the Shark Tank panel' },
            { src: '/photos/shark_4.jpg', alt: 'Answering questions from the panel' },
        ],
    },
    {
        title: 'Debate competition, 1st place',
        prize: 15000,
        description: 'Won first place in “Debate: The Turning Tides” at Anchorage 2026, CUSAT.',
        photos: [
            { src: '/photos/debate_1.jpeg', alt: 'The debate team with the Anchorage 2026 trophy' },
            { src: '/photos/debate_2.jpeg', alt: 'Receiving certificates on stage' },
            { src: '/photos/debate_3.jpeg', alt: 'First place certificate for Debate: The Turning Tides' },
        ],
    },
    {
        title: 'Freelance software',
        prize: 15000,
        prizeNote: 'earned',
        description: 'Built and sold application software to finance and insurance advisors.',
        photos: [],
    },
];

function Photos({ item }: { item: Achievement }) {
    if (item.photos.length === 0) {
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
        <Carousel className="w-full" opts={{ loop: true }}>
            <CarouselContent>
                {item.photos.map((photo) => (
                    <CarouselItem key={photo.src}>
                        <div className="relative aspect-[4/3] overflow-hidden rounded-lg bg-muted">
                            <Image src={photo.src} alt={photo.alt} fill className="object-cover" style={{ objectPosition: photo.position }} />
                        </div>
                    </CarouselItem>
                ))}
            </CarouselContent>
            {item.photos.length > 1 && (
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
