import { useEffect, useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import {
  Menu, X, ArrowRight, Mail, Globe, DollarSign, Zap, Music2, Lock, Heart,
  Instagram, Twitter, Youtube, Linkedin, Disc3, Headphones, Mic2, Play,
} from "lucide-react";
import artist1 from "@/assets/artist-1.jpg";
import artist2 from "@/assets/artist-2.jpg";
import artist3 from "@/assets/artist-3.jpg";
import artist4 from "@/assets/artist-4.jpg";

const ease = [0.16, 1, 0.3, 1] as const;

const fadeUp = {
  hidden: { opacity: 0, y: 30 },
  show: { opacity: 1, y: 0, transition: { duration: 0.7, ease } },
};
const stagger = { hidden: {}, show: { transition: { staggerChildren: 0.1 } } };

const navLinks = [
  { label: "How It Works", href: "#how" },
  { label: "Platforms", href: "#platforms" },
  { label: "Why Us", href: "#why" },
  { label: "Contact", href: "#contact" },
];

function Logo({ className = "" }: { className?: string }) {
  return (
    <a href="#top" className={`flex items-center gap-2 ${className}`}>
      <span className="text-[22px] font-bold tracking-tight text-white">
        Sound Rule<sup className="text-[10px] text-[#8E94A8]">™</sup>
      </span>
    </a>
  );
}

function Navbar() {
  const [open, setOpen] = useState(false);
  return (
    <motion.nav
      initial={{ opacity: 0, y: -10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, ease }}
      className="fixed top-0 left-0 right-0 z-50"
    >
      <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-5">
        <Logo />
        <div className="hidden md:flex items-center rounded-full border border-white/10 bg-white/[0.04] backdrop-blur-xl px-2 py-1.5">
          {navLinks.map((l) => (
            <a
              key={l.href}
              href={l.href}
              className="rounded-full px-5 py-2 text-sm text-white/85 transition-colors duration-300 hover:bg-white/10 hover:text-white"
            >
              {l.label}
            </a>
          ))}
        </div>
        <a
          href="#contact"
          className="hidden md:inline-flex items-center rounded-full bg-[#4F46E5] px-5 py-2.5 text-sm font-semibold text-white transition-all duration-300 hover:bg-[#5d55ff] hover:shadow-[0_0_30px_rgba(79,70,229,0.55)]"
        >
          Get Started
        </a>
        <button
          onClick={() => setOpen((v) => !v)}
          className="rounded-full border border-white/10 bg-white/5 p-2.5 text-white md:hidden"
          aria-label="Toggle menu"
        >
          {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>
      {open && (
        <motion.div
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.25, ease }}
          className="mx-4 md:hidden rounded-2xl border border-white/10 bg-[#0E0E14]/95 backdrop-blur-xl p-3"
        >
          <div className="flex flex-col">
            {navLinks.map((l) => (
              <a
                key={l.href}
                href={l.href}
                onClick={() => setOpen(false)}
                className="rounded-lg px-3 py-3 text-sm text-white/85 hover:bg-white/5"
              >
                {l.label}
              </a>
            ))}
            <a
              href="#contact"
              onClick={() => setOpen(false)}
              className="mt-2 rounded-full bg-[#4F46E5] px-5 py-3 text-center text-sm font-semibold text-white"
            >
              Get Started
            </a>
          </div>
        </motion.div>
      )}
    </motion.nav>
  );
}

function Polaroid({
  src, alt, rotate, className = "",
}: { src: string; alt: string; rotate: number; className?: string }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 40, rotate: 0 }}
      animate={{ opacity: 1, y: 0, rotate }}
      transition={{ duration: 0.9, ease, delay: 0.4 }}
      className={`overflow-hidden rounded-[14px] shadow-[0_30px_80px_-20px_rgba(0,0,0,0.7)] ring-1 ring-white/10 ${className}`}
    >
      <img src={src} alt={alt} className="h-full w-full object-cover" />
    </motion.div>
  );
}

function Hero() {
  const reduce = useReducedMotion();
  const headline = ["Unlock", "Every", "Stream", "for", "Independent", "Music."];
  const word = {
    hidden: { opacity: 0, y: 24 },
    show: { opacity: 1, y: 0, transition: { duration: 0.7, ease } },
  };

  return (
    <section id="top" className="relative overflow-hidden px-6 pt-40 pb-28">
      {/* deep blue floor glow */}
      <div aria-hidden className="pointer-events-none absolute inset-x-0 -bottom-40 -z-10 h-[900px]">
        <div className="absolute left-1/2 top-1/3 h-[900px] w-[1400px] -translate-x-1/2 rounded-full"
          style={{ background: "radial-gradient(closest-side, rgba(61,43,255,0.55), rgba(79,70,229,0.18) 45%, transparent 70%)" }}
        />
      </div>

      <div className="mx-auto max-w-6xl text-center">
        <motion.h1
          variants={reduce ? undefined : { show: { transition: { staggerChildren: 0.08 } } }}
          initial="hidden"
          animate="show"
          className="mx-auto max-w-5xl text-[44px] font-extrabold leading-[1.02] tracking-[-0.035em] text-white sm:text-6xl md:text-[88px]"
        >
          {headline.map((w, i) => (
            <motion.span key={i} variants={word} className="mr-3 inline-block">{w}</motion.span>
          ))}
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, ease, delay: 0.7 }}
          className="mx-auto mt-7 max-w-xl text-base text-[#8E94A8] sm:text-lg"
        >
          One simple platform — endless reach. Sound Rule gets your music on Spotify, Apple Music, YouTube and 150+ stores worldwide.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, ease, delay: 0.9 }}
          className="mt-10 flex items-center justify-center"
        >
          <a
            href="#contact"
            className="group inline-flex items-center gap-2 rounded-full bg-white px-8 py-4 text-base font-semibold text-black transition-all duration-300 hover:bg-white/90 hover:shadow-[0_0_60px_rgba(255,255,255,0.25)]"
          >
            Get Started
            <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
          </a>
        </motion.div>

        {/* artist mosaic / device frame */}
        <motion.div
          initial={{ opacity: 0, y: 60 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, ease, delay: 0.4 }}
          className="relative mx-auto mt-20 aspect-[16/9] w-full max-w-6xl rounded-[28px] border border-white/10 bg-gradient-to-b from-white/[0.04] to-transparent p-3 backdrop-blur-sm"
        >
          <div className="relative h-full w-full overflow-hidden rounded-[20px] bg-black">
            {/* grid of polaroids inside */}
            <div className="absolute inset-0 grid grid-cols-12 grid-rows-6 gap-3 p-5">
              <Polaroid src={artist1} alt="Pop artist" rotate={-6}
                className="col-span-3 row-span-5 col-start-1 row-start-1 self-end" />
              <Polaroid src={artist2} alt="Hip-hop artist" rotate={4}
                className="col-span-3 row-span-4 col-start-5 row-start-1 mt-2" />
              <Polaroid src={artist3} alt="Singer-songwriter" rotate={-3}
                className="col-span-3 row-span-5 col-start-8 row-start-2" />
              <Polaroid src={artist4} alt="Producer" rotate={5}
                className="col-span-2 row-span-3 col-start-11 row-start-1 hidden md:block" />
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

const platforms = [
  "Spotify", "Apple Music", "YouTube Music", "Amazon Music", "Tidal", "Deezer",
  "JioSaavn", "Gaana", "Wynk", "Boomplay", "SoundCloud", "Pandora",
  "iHeart", "Hungama", "Resso", "Napster",
];

function Pill({ name }: { name: string }) {
  return (
    <div className="flex shrink-0 items-center gap-2 rounded-full border border-white/10 bg-white/[0.04] px-5 py-2.5 backdrop-blur">
      <Disc3 className="h-4 w-4 text-[#8B82FF]" />
      <span className="text-sm font-medium text-white whitespace-nowrap">{name}</span>
    </div>
  );
}

function PlatformsMarquee() {
  const row = [...platforms, ...platforms];
  return (
    <section id="platforms" className="py-24">
      <motion.p
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
        className="mb-10 text-center text-xs font-semibold uppercase tracking-[0.25em] text-[#8E94A8]"
      >
        Distribute everywhere your fans listen
      </motion.p>
      <div className="marquee-mask space-y-4 overflow-hidden">
        <div className="flex w-max gap-3 marquee-left">
          {row.map((p, i) => <Pill key={`a-${i}`} name={p} />)}
        </div>
        <div className="flex w-max gap-3 marquee-right">
          {row.map((p, i) => <Pill key={`b-${i}`} name={p} />)}
        </div>
      </div>
    </section>
  );
}

function SectionHeader({ eyebrow, title, subtitle }: { eyebrow?: string; title: string; subtitle?: string }) {
  return (
    <motion.div variants={fadeUp} className="mx-auto mb-16 max-w-3xl text-center">
      {eyebrow && (
        <p className="mb-4 text-xs font-semibold uppercase tracking-[0.25em] text-[#8B82FF]">{eyebrow}</p>
      )}
      <h2 className="text-4xl font-bold tracking-[-0.025em] text-white sm:text-5xl md:text-[56px]">
        {title}
      </h2>
      {subtitle && <p className="mx-auto mt-5 max-w-xl text-[#8E94A8] leading-[1.7]">{subtitle}</p>}
    </motion.div>
  );
}

const steps = [
  { n: "01", icon: Mail, title: "Email Us", desc: "Send your artist or label details to our team in a single email." },
  { n: "02", icon: Headphones, title: "We Onboard You", desc: "We set up your distribution account with our partner within 24 hours." },
  { n: "03", icon: Globe, title: "Go Live Everywhere", desc: "Your release lands on 150+ platforms across 180+ countries." },
];

function HowItWorks() {
  return (
    <motion.section
      id="how"
      initial="hidden" whileInView="show" viewport={{ once: true, amount: 0.2 }}
      variants={stagger}
      className="px-6 py-28"
    >
      <SectionHeader
        eyebrow="How it works"
        title="Three steps to global distribution"
        subtitle="We keep it simple so you can focus on the music."
      />
      <div className="mx-auto max-w-6xl">
        <div className="relative grid gap-6 md:grid-cols-3">
          <div aria-hidden className="absolute left-0 right-0 top-16 hidden md:block">
            <div className="mx-auto h-px w-2/3 border-t border-dashed border-white/10" />
          </div>
          {steps.map((s) => (
            <motion.div
              key={s.n}
              variants={fadeUp}
              className="relative rounded-[20px] border border-white/10 bg-white/[0.025] p-8 backdrop-blur transition-all duration-300 hover:-translate-y-1 hover:border-[#4F46E5]/60 hover:bg-white/[0.04]"
            >
              <div className="flex items-center justify-between">
                <span className="text-sm font-mono text-[#8E94A8]">{s.n}</span>
                <s.icon className="h-5 w-5 text-[#8B82FF]" />
              </div>
              <h3 className="mt-8 text-2xl font-semibold text-white">{s.title}</h3>
              <p className="mt-3 text-[#8E94A8] leading-[1.7]">{s.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </motion.section>
  );
}

const reasons = [
  { icon: Globe, title: "Global Reach", desc: "150+ platforms across 180+ countries." },
  { icon: DollarSign, title: "100% Royalties", desc: "Every cent you earn stays yours." },
  { icon: Zap, title: "24hr Setup", desc: "From email to live account in a single day." },
  { icon: Music2, title: "All Genres", desc: "Bollywood, hip-hop, classical, indie, EDM." },
  { icon: Lock, title: "You Own It", desc: "Keep full rights and control of your masters." },
  { icon: Heart, title: "Real Humans", desc: "Personal support, not chatbots." },
];

function WhyUs() {
  return (
    <motion.section
      id="why"
      initial="hidden" whileInView="show" viewport={{ once: true, amount: 0.15 }}
      variants={stagger}
      className="relative px-6 py-28"
    >
      <div aria-hidden className="pointer-events-none absolute left-1/2 top-1/3 -z-10 h-[500px] w-[600px] -translate-x-1/2 rounded-full"
        style={{ background: "radial-gradient(closest-side, rgba(79,70,229,0.25), transparent 70%)" }}
      />
      <SectionHeader eyebrow="Why Sound Rule" title="Built for artists who care about their craft" />
      <div className="mx-auto grid max-w-6xl gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {reasons.map((r) => (
          <motion.div
            key={r.title}
            variants={fadeUp}
            className="group rounded-[20px] border border-white/10 bg-white/[0.025] p-7 backdrop-blur transition-all duration-300 hover:-translate-y-1 hover:border-[#4F46E5]/60"
          >
            <div className="mb-6 inline-flex h-11 w-11 items-center justify-center rounded-xl bg-[#4F46E5]/15 ring-1 ring-[#4F46E5]/30">
              <r.icon className="h-5 w-5 text-[#8B82FF]" />
            </div>
            <h3 className="text-lg font-semibold text-white">{r.title}</h3>
            <p className="mt-2 text-[#8E94A8] leading-[1.65]">{r.desc}</p>
          </motion.div>
        ))}
      </div>
    </motion.section>
  );
}

const audiences = [
  { icon: Mic2, title: "Independent Artists", desc: "Release worldwide without a label. Stay in full control of your music and revenue." },
  { icon: Disc3, title: "Record Labels", desc: "Distribute your entire catalog at scale. Manage multiple artists from one account." },
  { icon: Headphones, title: "Music Producers", desc: "Get your beats and productions onto every major streaming service globally." },
];

function WhoFor() {
  return (
    <motion.section
      initial="hidden" whileInView="show" viewport={{ once: true, amount: 0.15 }}
      variants={stagger}
      className="px-6 py-28"
    >
      <SectionHeader eyebrow="Who it's for" title="Built for every kind of music creator" />
      <div className="mx-auto grid max-w-6xl gap-5 md:grid-cols-3">
        {audiences.map((a) => (
          <motion.div
            key={a.title}
            variants={fadeUp}
            className="group relative overflow-hidden rounded-[24px] border border-white/10 bg-gradient-to-b from-white/[0.05] to-white/[0.01] p-10 transition-all duration-300 hover:-translate-y-1 hover:border-[#4F46E5]/50"
          >
            <div aria-hidden className="pointer-events-none absolute -right-20 -top-20 h-56 w-56 rounded-full opacity-0 transition-opacity duration-500 group-hover:opacity-100"
              style={{ background: "radial-gradient(closest-side, rgba(79,70,229,0.35), transparent 70%)" }}
            />
            <div className="mb-6 inline-flex h-14 w-14 items-center justify-center rounded-2xl bg-white/[0.04] ring-1 ring-white/10">
              <a.icon className="h-7 w-7 text-white" />
            </div>
            <h3 className="text-2xl font-semibold text-white">{a.title}</h3>
            <p className="mt-3 text-[#8E94A8] leading-[1.7]">{a.desc}</p>
          </motion.div>
        ))}
      </div>
    </motion.section>
  );
}

function Contact() {
  return (
    <motion.section
      id="contact"
      initial="hidden" whileInView="show" viewport={{ once: true, amount: 0.2 }}
      variants={stagger}
      className="relative overflow-hidden px-6 py-32"
    >
      <div aria-hidden className="pointer-events-none absolute inset-0 -z-10">
        <div className="absolute left-1/2 top-1/2 h-[700px] w-[1100px] -translate-x-1/2 -translate-y-1/2 rounded-full"
          style={{ background: "radial-gradient(closest-side, rgba(61,43,255,0.55), rgba(79,70,229,0.12) 50%, transparent 75%)" }}
        />
      </div>
      <div className="mx-auto max-w-4xl text-center">
        <motion.h2
          variants={fadeUp}
          className="text-5xl font-bold tracking-[-0.03em] text-white sm:text-6xl md:text-[80px] leading-[1.02]"
        >
          Ready to go global?
        </motion.h2>
        <motion.p variants={fadeUp} className="mx-auto mt-7 max-w-xl text-lg text-[#8E94A8] leading-[1.7]">
          Send us an email and we'll have you set up within 24 hours. No complicated forms, no waiting.
        </motion.p>
        <motion.div variants={fadeUp} className="mt-10">
          <a
            href="mailto:contact@soundrule.com"
            className="inline-flex items-center gap-3 rounded-full bg-white px-8 py-5 text-base font-semibold text-black transition-all duration-300 hover:bg-white/90 hover:shadow-[0_0_80px_rgba(255,255,255,0.3)] sm:text-lg"
          >
            <Mail className="h-5 w-5" />
            <span>contact@soundrule.com</span>
          </a>
        </motion.div>
        <motion.p variants={fadeUp} className="mt-6 text-sm text-[#8E94A8]">
          We reply to every message within 24 hours.
        </motion.p>
      </div>
    </motion.section>
  );
}

function Footer() {
  const socials = [
    { Icon: Instagram, href: "#", label: "Instagram" },
    { Icon: Twitter, href: "#", label: "Twitter" },
    { Icon: Youtube, href: "#", label: "YouTube" },
    { Icon: Linkedin, href: "#", label: "LinkedIn" },
  ];
  return (
    <footer className="border-t border-white/5 px-6 py-14">
      <div className="mx-auto max-w-7xl">
        <div className="grid gap-8 md:grid-cols-3 md:items-center">
          <div>
            <Logo />
            <p className="mt-3 text-sm text-[#8E94A8]">Your music. Every platform.</p>
          </div>
          <div className="flex flex-wrap justify-center gap-x-6 gap-y-2">
            {navLinks.map((l) => (
              <a key={l.href} href={l.href} className="text-sm text-[#8E94A8] transition-colors hover:text-white">
                {l.label}
              </a>
            ))}
          </div>
          <div className="flex items-center justify-center gap-4 md:justify-end">
            {socials.map(({ Icon, href, label }) => (
              <a key={label} href={href} aria-label={label} className="text-white/40 transition-all duration-300 hover:text-white">
                <Icon className="h-5 w-5" />
              </a>
            ))}
          </div>
        </div>
        <div className="mt-10 border-t border-white/5 pt-6 text-center text-xs text-[#8E94A8]">
          © 2025 Sound Rule · Powered by partnership with global distributors
        </div>
      </div>
    </footer>
  );
}

export default function SoundRuleLanding() {
  useEffect(() => {
    document.documentElement.style.scrollBehavior = "smooth";
  }, []);
  return (
    <div className="min-h-screen bg-[#06060A] text-white antialiased">
      <Navbar />
      <main>
        <Hero />
        <PlatformsMarquee />
        <HowItWorks />
        <WhyUs />
        <WhoFor />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}
