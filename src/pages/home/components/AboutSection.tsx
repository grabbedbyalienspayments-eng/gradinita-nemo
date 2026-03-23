import { useEffect, useRef } from 'react';

const pillars = [
  {
    icon: 'ri-heart-2-line',
    title: 'Experiență în educația timpurie',
    desc: 'NEMO funcționează de ani buni, acumulând experiență reală în educația copiilor de vârstă mică. Echipa noastră cunoaște nevoile specifice fiecărei etape de dezvoltare și adaptează abordarea pedagogică în mod constant.',
    accent: 'bg-nemo-orange/10 text-nemo-orange',
  },
  {
    icon: 'ri-user-heart-line',
    title: 'Adaptare la nevoile fiecărui copil',
    desc: 'Fiecare copil este unic. La NEMO, educatorii observă atent ritmul, temperamentul și interesele fiecăruia, construind o relație de încredere care face tranziția de la casă la grădiniță mai ușoară și mai naturală.',
    accent: 'bg-nemo-teal/10 text-nemo-teal',
  },
  {
    icon: 'ri-parent-line',
    title: 'Colaborare constantă cu părinții',
    desc: 'Suntem în contact permanent cu familia. Informăm zilnic despre activitățile și progresele copilului, iar întâlnirile periodice cu părinții fac parte din modul nostru de lucru — pentru că educația este un parteneriat.',
    accent: 'bg-nemo-green/10 text-nemo-green',
  },
  {
    icon: 'ri-building-4-line',
    title: 'Mediu organizat și stabil',
    desc: 'Grădinița este un spațiu structurat, curat și primitor. Rutina zilnică oferă predictibilitate — copiii știu ce urmează, se simt în siguranță și învață să se organizeze. Stabilitatea mediului contribuie direct la dezvoltarea emoțională.',
    accent: 'bg-amber-400/10 text-amber-600',
  },
  {
    icon: 'ri-seedling-line',
    title: 'Accent pe dezvoltarea emoțională și socială',
    desc: 'Dincolo de scris și citit, la NEMO ne concentrăm pe formarea omului. Copiii înțeleg emoțiile, învață să le exprime, să coopereze, să respecte și să fie respectați — fundamente solide pentru întreaga lor viață.',
    accent: 'bg-nemo-orange/10 text-nemo-orange',
  },
];

const AboutSection = () => {
  const sectionRef = useRef<HTMLDivElement>(null);
  const imgRef = useRef<HTMLDivElement>(null);

  // Subtle parallax on image as user scrolls
  useEffect(() => {
    let ticking = false;
    const handleScroll = () => {
      if (!ticking) {
        requestAnimationFrame(() => {
          const img = imgRef.current;
          if (!img) { ticking = false; return; }
          const rect = img.getBoundingClientRect();
          const center = rect.top + rect.height / 2;
          const offset = (window.innerHeight / 2 - center) * 0.08;
          img.style.transform = `translateY(${offset}px)`;
          ticking = false;
        });
        ticking = true;
      }
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const animEls = entry.target.querySelectorAll('[data-anim]');
            animEls.forEach((el, i) => {
              setTimeout(() => {
                (el as HTMLElement).classList.remove('opacity-0', 'translate-x-6', '-translate-x-6', 'translate-y-5');
                (el as HTMLElement).classList.add('opacity-100', 'translate-x-0', 'translate-y-0');
              }, i * 90);
            });
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.1 }
    );
    if (sectionRef.current) observer.observe(sectionRef.current);
    return () => observer.disconnect();
  }, []);

  return (
    <section id="despre" className="py-20 bg-nemo-warm relative overflow-hidden" ref={sectionRef}>

      {/* Layered organic background gradient */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background: 'radial-gradient(ellipse 60% 70% at 80% 30%, rgba(78,205,196,0.07) 0%, transparent 60%), radial-gradient(ellipse 50% 50% at 10% 80%, rgba(255,190,61,0.09) 0%, transparent 60%)',
        }}
      />

      {/* Floating bubble accents */}
      <div className="absolute top-10 right-8 w-6 h-6 rounded-full bg-nemo-teal/20 animate-float pointer-events-none" />
      <div className="absolute top-20 right-24 w-3 h-3 rounded-full bg-nemo-orange/25 animate-float-slow pointer-events-none" />
      <div className="absolute bottom-16 left-8 w-8 h-8 rounded-full bg-nemo-yellow/25 animate-float-delay pointer-events-none" />
      <div className="absolute bottom-32 left-20 w-4 h-4 rounded-full bg-nemo-teal/15 animate-float-slow-2 pointer-events-none" />

      <div className="max-w-6xl mx-auto px-6 lg:px-8">

        {/* Section header */}
        <div
          data-anim
          className="opacity-0 translate-y-5 transition-all duration-500 text-center mb-14"
        >
          <div className="inline-block bg-nemo-orange/10 text-nemo-orange font-nunito font-bold text-sm px-4 py-1.5 rounded-full mb-4">
            Despre noi
          </div>
          <h2 className="font-nunito font-extrabold text-nemo-dark text-3xl lg:text-4xl leading-tight mb-4">
            Despre NEMO
          </h2>
          <p className="font-nunito text-nemo-text text-base leading-relaxed max-w-2xl mx-auto">
            La Grădinița și Creșa NEMO, copilul nu este doar „înscris" — este cunoscut, înțeles și însoțit
            cu grijă în cei mai importanți ani ai formării sale.
          </p>
        </div>

        {/* Asymmetric editorial layout — 3/5 pillars + 2/5 image */}
        <div className="grid grid-cols-1 lg:grid-cols-5 gap-10 lg:gap-14 items-start">

          {/* Left — pillars (3/5 width) */}
          <div className="lg:col-span-3 space-y-4">
            {pillars.map((p, i) => (
              <div
                key={p.title}
                data-anim
                className="opacity-0 translate-y-5 transition-all duration-500 hover-lift-sm"
                style={{ transitionDelay: `${i * 70}ms` }}
              >
                <div className="flex gap-4 bg-white border border-nemo-sand rounded-2xl p-5">
                  <div className={`w-11 h-11 flex items-center justify-center rounded-xl flex-shrink-0 ${p.accent}`}>
                    <i className={`${p.icon} text-xl`} />
                  </div>
                  <div>
                    <h3 className="font-nunito font-extrabold text-nemo-dark text-sm mb-1.5 leading-snug">
                      {p.title}
                    </h3>
                    <p className="font-nunito text-nemo-muted text-sm leading-relaxed">
                      {p.desc}
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Right — editorial masked image (2/5 width) */}
          <div
            data-anim
            className="lg:col-span-2 opacity-0 translate-x-6 transition-all duration-600 relative"
          >
            {/* Decorative background shape */}
            <div
              className="absolute -top-6 -right-6 pointer-events-none"
              style={{
                width: '180px',
                height: '180px',
                borderRadius: '60% 40% 70% 30% / 40% 60% 40% 60%',
                background: 'rgba(78,205,196,0.12)',
              }}
            />

            {/* Image with editorial slash-right clip-path */}
            <div
              className="relative overflow-hidden shadow-depth-xl"
              style={{
                height: '520px',
                clipPath: 'polygon(0 0, 100% 0, 88% 100%, 0 100%)',
                borderRadius: '24px 24px 0 24px',
              }}
            >
              <img
                ref={imgRef}
                src="/images/nemo-about-v4-001.webp"
                alt="Educatoare cu copii la NEMO"
                className="w-full h-full object-cover object-top will-parallax"
                style={{ height: '115%', marginTop: '-7.5%' }}
              />
            </div>

            {/* Overlapping quote badge */}
            <div
              className="absolute -bottom-4 -left-6 bg-white rounded-2xl p-5 shadow-depth-lg z-10 max-w-48"
              style={{ border: '1.5px solid rgba(245,227,204,0.8)' }}
            >
              <i className="ri-double-quotes-l text-nemo-orange/35 text-2xl block mb-2 leading-none" />
              <p className="font-nunito font-semibold text-nemo-text text-xs leading-relaxed italic">
                „Fiecare copil are ritmul lui."
              </p>
              <p className="font-nunito text-nemo-muted text-xs mt-1.5">— Echipa NEMO</p>
            </div>

            {/* Decorative bottom-right bubble */}
            <div className="absolute -bottom-4 -right-3 w-14 h-14 rounded-full bg-nemo-orange/15 animate-depth-glow pointer-events-none" />
          </div>
        </div>
      </div>
    </section>
  );
};

export default AboutSection;
