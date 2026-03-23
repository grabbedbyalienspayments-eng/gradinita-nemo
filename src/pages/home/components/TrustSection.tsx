import { useEffect, useRef } from 'react';

const pillars = [
  {
    icon: 'ri-shield-check-line',
    iconColor: 'text-nemo-orange',
    glowColor: 'rgba(255,106,53,0.08)',
    accentLine: 'bg-nemo-orange',
    title: 'Supraveghere video',
    text: 'Copiii sunt supravegheați permanent, iar părinții pot avea acces online pentru un plus de liniște.',
    number: '01',
  },
  {
    icon: 'ri-award-line',
    iconColor: 'text-nemo-teal',
    glowColor: 'rgba(78,205,196,0.08)',
    accentLine: 'bg-nemo-teal',
    title: 'Autorizați de Ministerul Educației',
    text: 'Funcționăm conform normelor educaționale și de siguranță, într-un cadru organizat și responsabil.',
    number: '02',
  },
  {
    icon: 'ri-calendar-check-line',
    iconColor: 'text-nemo-green',
    glowColor: 'rgba(91,173,107,0.08)',
    accentLine: 'bg-nemo-green',
    title: 'Deschis tot timpul anului',
    text: 'Program stabil, adaptat nevoilor familiilor active.',
    number: '03',
  },
];

const TrustSection = () => {
  const sectionRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const cards = entry.target.querySelectorAll('[data-card]');
            cards.forEach((card, i) => {
              setTimeout(() => {
                (card as HTMLElement).classList.remove('opacity-0', 'translate-y-6');
                (card as HTMLElement).classList.add('opacity-100', 'translate-y-0');
              }, i * 140);
            });
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.2 }
    );
    if (sectionRef.current) observer.observe(sectionRef.current);
    return () => observer.disconnect();
  }, []);

  return (
    <section
      id="incredere"
      ref={sectionRef}
      className="relative py-16 lg:py-20 overflow-hidden"
      style={{
        background: 'linear-gradient(180deg, #EEF9F8 0%, #ffffff 100%)',
      }}
    >
      {/* Ambient radial glow center */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background: 'radial-gradient(ellipse 70% 80% at 50% 50%, rgba(78,205,196,0.07) 0%, transparent 70%)',
        }}
      />

      <div className="relative max-w-6xl mx-auto px-6 lg:px-8">

        {/* Editorial label */}
        <p className="text-center font-nunito font-bold text-nemo-muted text-xs tracking-widest uppercase mb-10 lg:mb-14">
          Garanțiile NEMO pentru fiecare familie
        </p>

        {/* 3 premium trust pillars */}
        <div className="grid grid-cols-1 lg:grid-cols-3 divide-y lg:divide-y-0 lg:divide-x divide-nemo-sand/60">
          {pillars.map((p) => (
            <div
              key={p.title}
              data-card
              className="opacity-0 translate-y-6 transition-all duration-600 px-8 lg:px-10 py-6 lg:py-2 relative group"
            >
              {/* Decorative large number — far background */}
              <span
                className="absolute top-0 right-4 font-nunito font-extrabold select-none pointer-events-none leading-none"
                style={{
                  fontSize: '88px',
                  color: 'rgba(78,205,196,0.06)',
                  lineHeight: 1,
                }}
              >
                {p.number}
              </span>

              {/* Accent top-line */}
              <div className={`w-8 h-0.5 ${p.accentLine} mb-6 rounded-full`} />

              {/* Icon — open, large, editorial */}
              <div
                className="w-14 h-14 flex items-center justify-center rounded-2xl mb-6 transition-transform duration-300 group-hover:scale-110"
                style={{ background: p.glowColor }}
              >
                <i className={`${p.icon} text-3xl ${p.iconColor}`} />
              </div>

              {/* Content */}
              <h3 className="font-nunito font-extrabold text-nemo-dark text-lg leading-snug mb-3">
                {p.title}
              </h3>
              <p className="font-nunito text-nemo-muted text-sm leading-relaxed max-w-xs">
                {p.text}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default TrustSection;
