'use client';

import { useEffect, useRef, useState } from 'react';
import { ArrowLeft, ArrowRight, ImageIcon } from 'lucide-react';
import Image from 'next/image';
import { Container } from './container';
import { Button } from '@/components/ui/button';
import CountUp from '@/components/reactbits/count-up';

// w/h are the file's pixel size, so each photo keeps its shape in the reel before it loads
type Photo = { src: string; alt: string; w: number; h: number };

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
            { src: '/photos/foundry_1.jpg', alt: 'Presenting ClipCraft to the Foundry judges', w: 1600, h: 1067 },
            { src: '/photos/foundry_2.jpg', alt: 'The team holding the Foundry winners cheque', w: 1600, h: 898 },
            { src: '/photos/foundry_3.jpg', alt: 'Building during the hackathon', w: 1600, h: 1067 },
            { src: '/photos/foundry_4.jpg', alt: "ClipCraft's upload and dialogue search screen", w: 1600, h: 1000 },
            { src: '/photos/aces_certificate.jpg', alt: 'Foundry 2026 certificate of achievement from ACES CUSAT', w: 1600, h: 1131 },
        ],
    },
    {
        title: 'Bicycle Design Challenge, Rank 1',
        prize: 30000,
        prizeNote: 'team prize',
        description:
            'Led Hermes as Team Manager to 1st place in overall performance at the SAEINDIA Southern Section Bicycle Design Challenge 2026–27, held at Nandha Engineering College, Erode.',
        photos: [
            { src: '/photos/hermes_2.jpeg', alt: 'Team Hermes with their bicycle at the SAEINDIA venue', w: 1200, h: 1600 },
            { src: '/photos/hermes_3.jpeg', alt: 'Team Hermes with the bicycle, plaque and certificates', w: 1200, h: 1600 },
            { src: '/photos/hermes_4.jpeg', alt: 'Plaque for 1st place in overall performance, BDC 2026–27', w: 720, h: 1280 },
            { src: '/photos/hermes_5.jpeg', alt: '₹30,000 overall performance award cheque', w: 1600, h: 900 },
            { src: '/photos/hermes_1.jpeg', alt: 'Team Hermes poster naming Johaan Liju as Team Manager', w: 1080, h: 1350 },
        ],
    },
    {
        title: 'Shark Tank competition, 3rd place',
        prize: 5000,
        description: 'Won 3rd place at a Shark Tank competition.',
        photos: [
            { src: '/photos/shark_1.jpg', alt: 'Receiving the Shark Tank certificate', w: 1600, h: 1066 },
            { src: '/photos/shark_3.jpg', alt: 'Pitching to the Shark Tank panel', w: 1066, h: 1600 },
            { src: '/photos/shark_4.jpg', alt: 'Answering questions from the panel', w: 1066, h: 1600 },
        ],
    },
    {
        title: 'Debate competition, 1st place',
        prize: 15000,
        description: 'Won first place in “Debate: The Turning Tides” at Anchorage 2026, CUSAT.',
        photos: [
            { src: '/photos/debate_1.jpeg', alt: 'The debate team with the Anchorage 2026 trophy', w: 1200, h: 1600 },
            { src: '/photos/debate_2.jpeg', alt: 'Receiving certificates on stage', w: 1280, h: 853 },
            { src: '/photos/debate_3.jpeg', alt: 'First place certificate for Debate: The Turning Tides', w: 1280, h: 720 },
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

// Native horizontal scroll, so trackpad swipes, touch and arrow keys all move it; the buttons are for mouse users.
function Reel({ item }: { item: Achievement }) {
    const ref = useRef<HTMLDivElement>(null);
    const [edge, setEdge] = useState({ start: true, end: false });

    const update = () => {
        const el = ref.current;
        if (el) setEdge({ start: el.scrollLeft < 4, end: el.scrollLeft + el.clientWidth >= el.scrollWidth - 4 });
    };
    useEffect(() => {
        update();
        window.addEventListener('resize', update);
        return () => window.removeEventListener('resize', update);
    }, []);

    const scroll = (dir: 1 | -1) => ref.current?.scrollBy({ left: dir * ref.current.clientWidth * 0.8, behavior: 'smooth' });

    if (item.photos.length === 0) {
        return (
            <div className="viewfinder flex h-56 items-center justify-center rounded-lg bg-muted text-muted-foreground md:h-64">
                <span className="flex items-center gap-2 text-sm">
                    <ImageIcon className="size-4" strokeWidth={1.5} aria-hidden="true" />
                    Photo coming soon
                </span>
            </div>
        );
    }

    return (
        <div>
            <div
                ref={ref}
                onScroll={update}
                tabIndex={0}
                role="region"
                aria-label={`${item.title}, photos`}
                className="-mx-6 flex h-56 snap-x snap-proximity scroll-px-6 gap-3 overflow-x-auto overscroll-x-contain px-6 [scrollbar-width:none] focus-visible:outline-2 focus-visible:outline-offset-4 md:mx-0 md:h-64 md:scroll-px-0 md:px-0 [&::-webkit-scrollbar]:hidden"
            >
                {item.photos.map((photo) => (
                    <Image
                        key={photo.src}
                        src={photo.src}
                        alt={photo.alt}
                        width={photo.w}
                        height={photo.h}
                        draggable={false}
                        className="h-full w-auto shrink-0 snap-start rounded-lg bg-muted object-cover"
                    />
                ))}
            </div>
            <div className="mt-3 flex justify-end gap-2">
                <Button variant="outline" size="icon" className="size-8 rounded-full" disabled={edge.start} onClick={() => scroll(-1)}>
                    <ArrowLeft />
                    <span className="sr-only">Previous photos</span>
                </Button>
                <Button variant="outline" size="icon" className="size-8 rounded-full" disabled={edge.end} onClick={() => scroll(1)}>
                    <ArrowRight />
                    <span className="sr-only">Next photos</span>
                </Button>
            </div>
        </div>
    );
}

export default function Achievements() {
    return (
        <Container id="achievements">
            <h2 className="text-3xl md:text-4xl font-medium tracking-[-0.02em] text-foreground">Achievements</h2>
            <ul className="mt-10 divide-y divide-border border-y border-border">
                {achievements.map((item) => (
                    <li key={item.title} className="grid gap-6 py-10 md:grid-cols-12 md:gap-10">
                        <div className="space-y-2 md:col-span-5">
                            <p className="flex items-baseline gap-2 text-primary">
                                <CountUp
                                    to={item.prize}
                                    prefix="₹"
                                    separator=","
                                    duration={1.6}
                                    className="font-mono text-2xl font-medium tabular-nums"
                                />
                                {item.prizeNote && <span className="text-sm text-muted-foreground">{item.prizeNote}</span>}
                            </p>
                            <h3 className="text-xl font-medium text-foreground">{item.title}</h3>
                            <p className="leading-7 text-muted-foreground">{item.description}</p>
                        </div>
                        {/* min-w-0 keeps the reel inside its column instead of widening the page */}
                        <div className="min-w-0 md:col-span-7">
                            <Reel item={item} />
                        </div>
                    </li>
                ))}
            </ul>
        </Container>
    );
}
