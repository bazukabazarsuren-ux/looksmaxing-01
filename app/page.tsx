'use client';

import { useEffect } from 'react';
import Image from 'next/image';
import {
  ScanFace,
  Dumbbell,
  Sparkles,
  Scissors,
  Shirt,
  TrendingUp,
  ArrowRight,
  ArrowUp,
} from 'lucide-react';
import ScrollExpandMedia from '@/components/ui/scroll-expansion-hero';
import HeroBadge from '@/components/ui/hero-badge';
import { Icons } from '@/components/ui/icons';
import { ContainerScroll } from '@/components/ui/container-scroll-animation';
import { ExpandableTabs } from '@/components/ui/expandable-tabs';
import { Button } from '@/components/ui/button';
import { PricingInteraction } from '@/components/ui/pricing-interaction';
import AnimatedLoadingSkeleton from '@/components/ui/animated-loading-skeleton';
import ProgressIndicator from '@/components/ui/progress-indicator';
import { MagnetizeButton } from '@/components/ui/magnetize-button';
import { Dock } from '@/components/ui/dock-two';
import { HighlightText } from '@/components/ui/animated-reveal-text';
import { Button as NeonButton } from '@/components/ui/neon-button';
import { CreditCard } from 'lucide-react';

const hero = {
  mediaSrc: '/hero-scan.mp4',
  poster: '/face-front.webp',
  background: '/skull.jpeg',
  title: 'Looks Maxing 0.1',
  date: 'Protocol v0.1',
  scrollToExpand: 'Scroll to Ascend',
};

const pillars = [
  {
    icon: ScanFace,
    name: 'Face Analysis',
    desc: 'Canthal tilt, gonial angle, symmetry and facial thirds — measured, scored, and ranked against model-tier ratios.',
    img: '/golden-ratio.webp',
  },
  {
    icon: Sparkles,
    name: 'Skinmaxxing',
    desc: 'A minimal dermatology-backed routine matched to your skin type. Cleanser, moisturizer, SPF — nothing you do not need.',
    img: '/face-front.webp',
  },
  {
    icon: Dumbbell,
    name: 'Framemaxxing',
    desc: 'Shoulders-to-waist ratio is half your presence. A 3-day split focused on delts, lats and neck — the parts people see first.',
    img: '/hunter-eyes.webp',
  },
  {
    icon: Scissors,
    name: 'Hair & Grooming',
    desc: 'The right cut for your skull shape beats any product. Get matched to styles that frame your proportions.',
    img: '/side-profile.webp',
  },
  {
    icon: Shirt,
    name: 'Stylemaxxing',
    desc: 'Fit fundamentals and color matching — the 20% of effort that produces 80% of the "he cleaned up" effect.',
    img: '/profile-angles.jpeg',
  },
  {
    icon: TrendingUp,
    name: 'Weekly Tracking',
    desc: 'Re-scan every week and watch every metric move. Progress you can screenshot — receipts, not vibes.',
    img: '/skull.jpeg',
  },
];

const stats = [
  { num: '12', label: 'Facial Metrics' },
  { num: '90d', label: 'Avg. Glow-Up' },
  { num: '+1.4', label: 'Avg. PSL Gain' },
  { num: '4.9★', label: 'User Score' },
];

const scrollToId = (id: string) => () =>
  document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });

const dockItems = [
  {
    icon: ArrowUp,
    label: 'Top',
    onClick: () => window.scrollTo({ top: 0, behavior: 'smooth' }),
  },
  { icon: ScanFace, label: 'Protocol', onClick: scrollToId('protocol-section') },
  { icon: Dumbbell, label: 'Transform', onClick: scrollToId('transform') },
  { icon: CreditCard, label: 'Pricing', onClick: scrollToId('pricing-section') },
  { icon: Sparkles, label: 'Join', onClick: scrollToId('cta') },
];

const LandingContent = () => (
  <div className='max-w-5xl mx-auto'>
    <p className='font-mono text-xs uppercase tracking-[0.3em] text-gold-400 mb-4'>
      The System
    </p>
    <h2 className='text-3xl md:text-5xl font-serif font-medium mb-6 text-stone-100'>
      Stop coping. <span className='text-gold-400'>Start maxxing.</span>
    </h2>
    <p className='text-lg mb-12 text-stone-400 max-w-2xl'>
      Looks Maxing 0.1 scans your face, scores it against model-tier ratios,
      then builds your personal glow-up protocol across five pillars. Natural
      methods only — training, skincare, grooming, posture and sleep. No
      surgery, no cope.
    </p>

    <div className='grid grid-cols-2 md:grid-cols-4 gap-6 mb-20'>
      {stats.map((s) => (
        <div
          key={s.label}
          className='rounded-2xl border border-white/10 bg-white/5 p-6 text-center'
        >
          <div className='font-serif text-3xl font-semibold text-stone-100'>{s.num}</div>
          <div className='mt-1 font-mono text-[11px] uppercase tracking-widest text-stone-500'>
            {s.label}
          </div>
        </div>
      ))}
    </div>

    <p
      id='protocol-section'
      className='font-mono text-xs uppercase tracking-[0.3em] text-gold-400 mb-4 scroll-mt-24'
    >
      Five Pillars + Tracking
    </p>
    <h2 className='text-3xl md:text-4xl font-serif font-medium mb-10 text-stone-100'>
      Everything that moves the needle. Nothing that doesn&apos;t.
    </h2>

    <div className='grid md:grid-cols-2 lg:grid-cols-3 gap-5 mb-20'>
      {pillars.map((p) => (
        <div
          key={p.name}
          className='group rounded-2xl border border-white/10 bg-[#12100c]/70 overflow-hidden transition-transform duration-300 hover:-translate-y-1 hover:border-gold-400/40'
        >
          <div className='relative h-44 overflow-hidden'>
            <Image
              src={p.img}
              alt={p.name}
              fill
              sizes='(max-width: 768px) 100vw, 33vw'
              className='object-cover grayscale-[40%] transition-transform duration-500 group-hover:scale-105 group-hover:grayscale-0'
            />
          </div>
          <div className='p-6'>
            <div className='mb-3 inline-flex h-10 w-10 items-center justify-center rounded-lg bg-gold-400/10'>
              <p.icon className='h-5 w-5 text-gold-400' aria-hidden='true' />
            </div>
            <h3 className='text-lg font-semibold text-stone-100'>{p.name}</h3>
            <p className='mt-2 text-sm leading-relaxed text-stone-400'>
              {p.desc}
            </p>
          </div>
        </div>
      ))}
    </div>

    <div id='transform' className='-mx-8 md:-mx-16 overflow-hidden'>
      <ContainerScroll
        titleComponent={
          <>
            <h2 className='font-serif text-4xl text-stone-100'>
              Scroll into <br />
              <span className='mt-1 font-serif italic text-4xl font-semibold leading-none text-gold-400 md:text-[6rem]'>
                Your Final Form
              </span>
            </h2>
          </>
        }
      >
        <Image
          src='/side-profile.webp'
          alt='Black and white side profile with sharp jawline — the final form'
          height={720}
          width={1400}
          className='mx-auto h-full rounded-2xl object-cover object-top'
          draggable={false}
        />
      </ContainerScroll>
    </div>

    <div id='scan-demo' className='mb-20 scroll-mt-24'>
      <p className='font-mono text-xs uppercase tracking-[0.3em] text-gold-400 mb-4'>
        Scan Preview
      </p>
      <h2 className='text-3xl md:text-4xl font-serif font-medium mb-10 text-stone-100'>
        The engine reads your face like data.
      </h2>
      <AnimatedLoadingSkeleton />
      <div className='mt-10 flex flex-col items-center gap-6 rounded-2xl border border-white/10 bg-[#12100c]/70 p-8'>
        <p className='font-mono text-[11px] uppercase tracking-widest text-stone-500'>
          Onboarding — three steps, two minutes
        </p>
        <ProgressIndicator />
      </div>
    </div>

    <div
      id='pricing-section'
      className='mb-20 flex scroll-mt-24 flex-col items-center'
    >
      <HighlightText
        text='Cheaper than coping.'
        textClassName='text-3xl md:text-5xl font-serif font-medium'
        highlightColor='#c9a96a'
        className='mb-10'
      />
      <PricingInteraction
        starterMonth={19.99}
        starterAnnual={15.99}
        proMonth={49.99}
        proAnnual={41.99}
      />
      <div className='mt-8 flex flex-col items-center gap-2'>
        <MagnetizeButton particleCount={14} attractRadius={50} />
        <p className='font-mono text-[11px] uppercase tracking-widest text-stone-600'>
          The protocol pulls. Resistance is cope.
        </p>
      </div>
    </div>

    <div
      id='cta'
      className='rounded-3xl border border-gold-400/30 bg-gradient-to-b from-gold-400/10 to-transparent p-10 md:p-16 text-center'
    >
      <h2 className='text-3xl md:text-4xl font-serif font-medium text-stone-100'>
        The mirror isn&apos;t lying.{' '}
        <span className='text-gold-400'>It&apos;s just unmeasured.</span>
      </h2>
      <p className='mx-auto mt-4 max-w-xl text-stone-400'>
        Free scan. Two minutes. Find out your ceiling — then go take it.
      </p>
      <div className='mt-8 flex flex-wrap items-center justify-center gap-4'>
        <Button asChild size='lg' className='font-semibold uppercase tracking-wide'>
          <a href='#'>
            Scan My Face — Free
            <ArrowRight className='ml-2 h-4 w-4' aria-hidden='true' />
          </a>
        </Button>
        <NeonButton size='lg' className='text-sm font-semibold uppercase tracking-wide'>
          See Sample Report
        </NeonButton>
      </div>
      <p className='mt-6 font-mono text-[11px] uppercase tracking-widest text-stone-600'>
        60-day results guarantee · Natural methods only · Cancel anytime
      </p>
    </div>

    <Dock className='h-32 mt-12' items={dockItems} />

    <footer className='mt-4 flex flex-col items-center gap-2 border-t border-white/10 pt-8 pb-4 text-center'>
      <span className='font-mono text-xs uppercase tracking-[0.3em] text-stone-500'>
        Looks Maxing 0.1
      </span>
      <span className='text-xs text-stone-600'>
        Self-improvement tool — not medical, dermatological, or psychological
        advice. © 2026
      </span>
    </footer>
  </div>
);

const navTabs = [
  { title: 'Top', icon: ArrowUp },
  { title: 'Protocol', icon: ScanFace },
  { type: 'separator' as const },
  { title: 'Transform', icon: Dumbbell },
  { title: 'Join', icon: Sparkles },
];

export default function Home() {
  useEffect(() => {
    window.scrollTo(0, 0);

    const resetEvent = new Event('resetSection');
    window.dispatchEvent(resetEvent);
  }, []);

  const handleNavChange = (index: number | null) => {
    if (index === null) return;
    if (index === 0) {
      window.scrollTo({ top: 0, behavior: 'smooth' });
      return;
    }
    const targets: Record<number, string> = {
      1: 'protocol-section',
      3: 'transform',
      4: 'cta',
    };
    document
      .getElementById(targets[index])
      ?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <main className='min-h-screen bg-background'>
      <div className='fixed top-6 left-1/2 z-30 -translate-x-1/2'>
        <HeroBadge
          href='#'
          text='New! Looks Maxing Protocol 0.1'
          icon={<Icons.logo className='h-4 w-4' />}
          endIcon={<Icons.chevronRight className='h-4 w-4' />}
        />
      </div>
      <div className='fixed bottom-6 left-1/2 z-40 -translate-x-1/2'>
        <ExpandableTabs
          tabs={navTabs}
          activeColor='text-primary'
          className='border-white/10 bg-background/80 backdrop-blur'
          onChange={handleNavChange}
        />
      </div>
      <ScrollExpandMedia
        mediaType='video'
        mediaSrc={hero.mediaSrc}
        posterSrc={hero.poster}
        bgImageSrc={hero.background}
        title={hero.title}
        date={hero.date}
        scrollToExpand={hero.scrollToExpand}
        textBlend
      >
        <LandingContent />
      </ScrollExpandMedia>
    </main>
  );
}
