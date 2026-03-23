import { useEffect, useRef } from 'react';

interface HeroProps {
  onOpenModal: () => void;
}

const bubbles = [
  { size: 10, left: '8%',  delay: 0,    dur: 10, color: 'rgba(255,255,255,0.55)' },
  { size: 6,  left: '14%', delay: 2.5,  dur: 13, color: 'rgba(78,205,196,0.65)' },
  { size: 14, left: '22%', delay: 5,    dur: 9,  color: 'rgba(255,190,61,0.45)' },
  { size: 7,  left: '32%', delay: 1.2,  dur: 11, color: 'rgba(255,255,255,0.45)' },
  { size: 9,  left: '42%', delay: 7,    dur: 12, color: 'rgba(78,205,196,0.55)' },
  { size: 5,  left: '52%', delay: 3.5,  dur: 8,  color: 'rgba(255,106,53,0.50)' },
  { size: 12, left: '60%', delay: 6,    dur: 14, color: 'rgba(255,255,255,0.40)' },
  { size: 7,  left: '68%', delay: 1,    dur: 10, color: 'rgba(255,190,61,0.55)' },
  { size: 4,  left: '76%', delay: 4,    dur: 9,  color: 'rgba(78,205,196,0.55)' },
  { size: 11, left: '84%', delay: 8,    dur: 11, color: 'rgba(255,255,255,0.45)' },
  { size: 6,  left: '91%', delay: 9.5,  dur: 13, color: 'rgba(255,106,53,0.40)' },
  { size: 8,  left: '44%', delay: 11,   dur: 10, color: 'rgba(78,205,196,0.50)' },
  { size: 5,  left: '28%', delay: 13,   dur: 12, color: 'rgba(255,255,255,0.35)' },
  { size: 9,  left: '55%', delay: 0.8,  dur: 15, color: 'rgba(78,205,196,0.40)' },
  { size: 4,  left: '5%',  delay: 6.5,  dur: 11, color: 'rgba(255,255,255,0.50)' },
  { size: 7,  left: '72%', delay: 14,   dur: 9,  color: 'rgba(255,190,61,0.35)' },
  { size: 3,  left: '38%', delay: 4.5,  dur: 13, color: 'rgba(78,205,196,0.60)' },
  { size: 10, left: '95%', delay: 2,    dur: 10, color: 'rgba(255,255,255,0.40)' },
];

const rays = [
  { left: '8%',  width: 45,  animClass: 'animate-ray',   },
  { left: '22%', width: 75,  animClass: 'animate-ray-b', },
  { left: '38%', width: 35,  animClass: 'animate-ray-c', },
  { left: '52%', width: 60,  animClass: 'animate-ray-d', },
  { left: '68%', width: 50,  animClass: 'animate-ray',   },
  { left: '82%', width: 30,  animClass: 'animate-ray-b', },
  { left: '92%', width: 40,  animClass: 'animate-ray-c', },
];

const Hero = ({ onOpenModal }: HeroProps) => {
  const bgRef      = useRef<HTMLDivElement>(null);
  const raysRef    = useRef<HTMLDivElement>(null);
  const nemoRef    = useRef<HTMLImageElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    let ticking = false;
    const handleScroll = () => {
      if (!ticking) {
        requestAnimationFrame(() => {
          const y = window.scrollY;
          if (bgRef.current)      bgRef.current.style.transform      = `translateY(${y * 0.38}px)`;
          if (raysRef.current)    raysRef.current.style.transform    = `translateY(${y * 0.18}px)`;
          if (nemoRef.current)    nemoRef.current.style.transform    = `translateY(${y * 0.22}px) translateX(${y * 0.04}px)`;
          ticking = false;
        });
        ticking = true;
      }
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    const el = contentRef.current;
    if (!el) return;
    const t = setTimeout(() => {
      el.classList.remove('opacity-0', 'translate-y-8');
      el.classList.add('opacity-100', 'translate-y-0');
    }, 120);
    return () => clearTimeout(t);
  }, []);

  const scrollToAbout = (e: React.MouseEvent) => {
    e.preventDefault();
    const target = document.querySelector('#despre');
    if (target) {
      window.scrollTo({ top: (target as HTMLElement).getBoundingClientRect().top + window.scrollY - 80, behavior: 'smooth' });
    }
  };

  return (
    <section
      id="acasa"
      className="relative min-h-screen flex items-end lg:items-center justify-center overflow-hidden"
      style={{ isolation: 'isolate' }}
    >
      {/* ── Layer 0: background image (parallax) ─── */}
      <div
        ref={bgRef}
        className="absolute inset-0 bg-cover bg-center bg-no-repeat will-change-transform"
        style={{
          top: '-15%', height: '130%',
          backgroundImage: "url('/images/nemo-hero-v3-001.webp')",
        }}
      />

      {/* ── Layer 1: deep aquarium blue-teal wash ─── */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background: 'linear-gradient(180deg, rgba(2,22,40,0.88) 0%, rgba(4,50,72,0.78) 40%, rgba(6,35,55,0.90) 100%)',
        }}
      />

      {/* ── Layer 1b: aquarium teal color tint (the "aquarium glass" effect) */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background: 'rgba(0,90,130,0.32)',
          mixBlendMode: 'multiply',
        }}
      />

      {/* ── Layer 2: warm glow bottom (sunlight through water) ── */}
      <div
        className="absolute bottom-0 left-1/2 -translate-x-1/2 pointer-events-none animate-depth-glow"
        style={{
          width: '80%', height: '55%',
          background: 'radial-gradient(ellipse at 50% 100%, rgba(255,140,60,0.28) 0%, rgba(255,200,80,0.10) 40%, transparent 65%)',
        }}
      />

      {/* ── Layer 3: ambient teal glow top-left ── */}
      <div
        className="absolute top-0 left-0 pointer-events-none"
        style={{
          width: '55%', height: '65%',
          background: 'radial-gradient(ellipse at 0% 0%, rgba(30,180,170,0.25) 0%, transparent 65%)',
        }}
      />

      {/* ── Layer 3b: deep blue right glow ── */}
      <div
        className="absolute top-0 right-0 pointer-events-none"
        style={{
          width: '45%', height: '70%',
          background: 'radial-gradient(ellipse at 100% 0%, rgba(10,60,110,0.40) 0%, transparent 60%)',
        }}
      />

      {/* ── Layer 4: underwater light rays ─── */}
      <div
        ref={raysRef}
        className="absolute inset-0 overflow-hidden pointer-events-none will-change-transform"
        style={{ top: '-10%', height: '130%' }}
      >
        {rays.map((r, i) => (
          <div
            key={i}
            className={r.animClass}
            style={{
              position: 'absolute',
              left: r.left, top: '-5%', height: '110%', width: `${r.width}px`,
              background: 'linear-gradient(to bottom, transparent 0%, rgba(100,220,215,0.22) 20%, rgba(60,190,190,0.14) 55%, transparent 100%)',
              transformOrigin: 'top center',
            }}
          />
        ))}
      </div>

      {/* ── Layer 5: Nemo — desktop right side, parallax ── */}
      <div
        className="absolute right-0 bottom-0 pointer-events-none overflow-hidden hidden lg:block"
        style={{ width: '38%', height: '90%' }}
      >
        <img
          ref={nemoRef}
          src="https://storage.readdy-site.link/project_files/7933631b-3f50-439e-ac17-6dacf017716c/ff4e486a-cf51-4de9-b7f7-9cb29956fad7_7a4748e27ea4ca3c637d0cd23a019164-removebg-preview.png?v=026a81941d027e2bf64923f4d0e5956b"
          alt=""
          className="will-change-transform"
          style={{
            position: 'absolute',
            bottom: '-5%', right: '-8%',
            width: '95%',
            opacity: 0.32,
            filter: 'drop-shadow(0 0 50px rgba(78,205,196,0.45)) saturate(0.9) brightness(1.1)',
          }}
        />
      </div>

      {/* ── Layer 6: bubble field ─── */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        {bubbles.map((b, i) => (
          <div
            key={i}
            style={{
              position: 'absolute',
              bottom: `${(i * 9) % 28}%`,
              left: b.left,
              width: `${b.size}px`, height: `${b.size}px`,
              borderRadius: '50%',
              background: `radial-gradient(circle at 35% 35%, rgba(255,255,255,0.90), ${b.color})`,
              border: '0.5px solid rgba(255,255,255,0.45)',
              animationName: i % 3 === 0 ? 'bubble-rise' : i % 3 === 1 ? 'bubble-rise-b' : 'bubble-rise',
              animationDuration: `${b.dur}s`,
              animationDelay: `${b.delay}s`,
              animationTimingFunction: 'ease-in',
              animationIterationCount: 'infinite',
            }}
          />
        ))}
      </div>

      {/* ── Layer 7: content ─── */}
      <div
        ref={contentRef}
        className="relative z-10 w-full max-w-4xl mx-auto px-6 lg:px-8 text-center transition-all duration-800 opacity-0 translate-y-8 pb-28 lg:pb-0 pt-36 lg:pt-0"
        style={{ transitionTimingFunction: 'cubic-bezier(0.22,1,0.36,1)' }}
      >
        {/* Identity badge */}
        <div className="inline-flex items-center gap-2 bg-white/12 backdrop-blur-md border border-white/28 rounded-full px-5 py-2 mb-8 shadow-depth-sm">
          <i className="ri-fish-line text-[#4ECDC4] text-base" />
          <span className="text-white text-sm font-nunito font-semibold tracking-wide">
            Grădinița și Creșa NEMO — București
          </span>
          <span className="w-2 h-2 rounded-full bg-[#FFBE3D] animate-pulse flex-shrink-0" />
        </div>

        {/* Headline */}
        <h1 className="text-4xl lg:text-6xl font-nunito font-extrabold text-white leading-tight mb-6" style={{ textShadow: '0 2px 20px rgba(0,0,0,0.5)' }}>
          Un loc sigur și vesel{' '}
          <span
            style={{
              background: 'linear-gradient(135deg, #FFD166 0%, #FF8C5A 50%, #FFD166 100%)',
              backgroundSize: '200% auto',
              WebkitBackgroundClip: 'text',
              WebkitTextFillColor: 'transparent',
              backgroundClip: 'text',
            }}
            className="animate-shimmer inline-block"
          >
            unde copilul tău
          </span>{' '}
          crește frumos, zi de zi.
        </h1>

        <p className="text-white/90 text-base lg:text-lg font-nunito font-medium leading-relaxed max-w-2xl mx-auto mb-10" style={{ textShadow: '0 1px 8px rgba(0,0,0,0.4)' }}>
          La Grădinița și Creșa NEMO oferim copiilor un mediu prietenos, stabil și atent organizat,
          în care învață, se joacă și se dezvoltă armonios, alături de educatori dedicați.
        </p>

        {/* CTA buttons */}
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
          <button
            onClick={onOpenModal}
            className="relative px-8 py-4 bg-nemo-orange text-white font-nunito font-extrabold text-base rounded-full hover:bg-nemo-peach transition-all cursor-pointer whitespace-nowrap shadow-depth-md overflow-hidden group"
          >
            <span className="absolute inset-0 rounded-full border-2 border-nemo-orange animate-pulse-ring pointer-events-none" />
            <span className="relative">Programează o vizită</span>
          </button>
          <a
            href="#despre"
            onClick={scrollToAbout}
            className="px-8 py-4 bg-white/14 backdrop-blur-sm border border-white/35 text-white font-nunito font-bold text-base rounded-full hover:bg-white/24 transition-all cursor-pointer whitespace-nowrap"
          >
            Descoperă grădinița
          </a>
        </div>

        {/* Trust micro-bar — bigger text */}
        <div className="mt-12 flex flex-wrap items-center justify-center gap-3 lg:gap-6">
          {[
            { label: 'Autorizată M.E.', icon: 'ri-medal-line' },
            { label: 'Video 24/7', icon: 'ri-vidicon-line' },
            { label: 'Cabinet medical', icon: 'ri-heart-pulse-line' },
            { label: 'Deschisă tot anul', icon: 'ri-calendar-check-line' },
          ].map((item, i) => (
            <span
              key={item.label}
              className="flex items-center gap-2 bg-white/12 backdrop-blur-sm border border-white/20 rounded-full px-4 py-2"
            >
              {i > 0 && <></>}
              <i className={`${item.icon} text-[#4ECDC4] text-sm`} />
              <span className="text-white font-nunito font-bold text-sm tracking-wide">{item.label}</span>
            </span>
          ))}
        </div>
      </div>

      {/* ── Scroll indicator — desktop only ── */}
      <div className="absolute bottom-6 left-1/2 -translate-x-1/2 z-20 hidden lg:flex">
        <a
          href="#incredere"
          onClick={(e) => {
            e.preventDefault();
            const t = document.querySelector('#incredere');
            if (t) window.scrollTo({ top: (t as HTMLElement).getBoundingClientRect().top + window.scrollY - 80, behavior: 'smooth' });
          }}
          className="flex flex-col items-center gap-1.5 text-white/55 hover:text-white/85 transition-colors cursor-pointer"
        >
          <span className="text-xs font-nunito font-semibold tracking-widest uppercase">Descoperă</span>
          <div className="w-6 h-9 rounded-full border border-white/30 flex items-start justify-center pt-1.5">
            <div className="w-1 h-2 rounded-full bg-white/65 animate-scroll-dot" />
          </div>
        </a>
      </div>

      {/* Bottom depth vignette */}
      <div
        className="absolute bottom-0 left-0 right-0 h-40 pointer-events-none"
        style={{ background: 'linear-gradient(to top, rgba(2,20,35,0.70), transparent)' }}
      />
    </section>
  );
};

export default Hero;
