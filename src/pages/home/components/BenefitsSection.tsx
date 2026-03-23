import { useEffect, useRef } from 'react';

const benefits = [
  {
    icon: 'ri-camera-line',
    title: 'Supraveghere video permanentă',
    desc: 'Copiii sunt supravegheați non-stop. Părinții pot solicita acces online la imaginile live pentru un plus real de liniște.',
    accentColor: '#FF6A35',
    accentBg: 'rgba(255,106,53,0.10)',
    num: '01',
  },
  {
    icon: 'ri-heart-pulse-line',
    title: 'Asistență medicală zilnică',
    desc: 'Cabinet medical propriu cu personal de îngrijire prezent zilnic. Starea de sănătate a fiecărui copil este monitorizată cu atenție.',
    accentColor: '#4ECDC4',
    accentBg: 'rgba(78,205,196,0.10)',
    num: '02',
  },
  {
    icon: 'ri-mental-health-line',
    title: 'Psiholog și logoped',
    desc: 'Sprijinim dezvoltarea emoțională, cognitivă și de limbaj prin colaborare cu specialiști. Intervenim prompt când este nevoie.',
    accentColor: '#27AE8B',
    accentBg: 'rgba(39,174,139,0.10)',
    num: '03',
  },
  {
    icon: 'ri-restaurant-line',
    title: 'Bucătărie proprie',
    desc: 'Mesele sunt pregătite zilnic în bucătăria internă, cu ingrediente proaspete și meniuri adaptate vârstei. Fără produse procesate.',
    accentColor: '#F59E0B',
    accentBg: 'rgba(245,158,11,0.10)',
    num: '04',
  },
  {
    icon: 'ri-time-line',
    title: 'Program flexibil',
    desc: 'Luni–Vineri, cu opțiune de program extins pentru familiile active. Rutina zilnică este predictibilă și echilibrată.',
    accentColor: '#FF6A35',
    accentBg: 'rgba(255,106,53,0.10)',
    num: '05',
  },
  {
    icon: 'ri-calendar-check-line',
    title: 'Deschisă tot anul',
    desc: 'Nu închidem în vacanțe. Programul NEMO este continuu, fără întreruperi, adaptat nevoilor reale ale familiilor.',
    accentColor: '#4ECDC4',
    accentBg: 'rgba(78,205,196,0.10)',
    num: '06',
  },
];

const BenefitsSection = () => {
  const sectionRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const items = entry.target.querySelectorAll('[data-benefit]');
            items.forEach((item, i) => {
              setTimeout(() => {
                (item as HTMLElement).classList.remove('opacity-0', 'translate-y-6');
                (item as HTMLElement).classList.add('opacity-100', 'translate-y-0');
              }, i * 80);
            });
            const heading = entry.target.querySelector('[data-heading]');
            if (heading) {
              (heading as HTMLElement).classList.remove('opacity-0', 'translate-y-5');
              (heading as HTMLElement).classList.add('opacity-100', 'translate-y-0');
            }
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
    <section
      id="de-ce-nemo"
      ref={sectionRef}
      className="relative py-24 overflow-hidden"
      style={{
        background: 'linear-gradient(160deg, #04293a 0%, #073d52 40%, #0a4a5e 100%)',
      }}
    >
      {/* Deep underwater ambient light */}
      <div className="absolute inset-0 pointer-events-none" style={{
        background: 'radial-gradient(ellipse 80% 60% at 50% 0%, rgba(78,205,196,0.12) 0%, transparent 60%)',
      }} />
      <div className="absolute inset-0 pointer-events-none" style={{
        background: 'radial-gradient(ellipse 50% 50% at 90% 100%, rgba(255,106,53,0.08) 0%, transparent 60%)',
      }} />

      {/* Nemo + Dory character — background right */}
      <div
        className="absolute right-0 top-1/2 -translate-y-1/2 pointer-events-none hidden lg:block"
        style={{ width: '32%', opacity: 0.18 }}
      >
        <img
          src="https://storage.readdy-site.link/project_files/7933631b-3f50-439e-ac17-6dacf017716c/58356686-239d-4491-adb8-2af7ee2d6f52_105-1056436_nemo-and-dory-png-fathead-disney-finding-nemo-removebg-preview.png?v=70e26172052809f7144f7b1f5658133"
          alt=""
          className="w-full h-auto"
          style={{ filter: 'drop-shadow(0 0 30px rgba(78,205,196,0.4)) brightness(1.3)' }}
        />
      </div>

      {/* Floating bubble accents */}
      {[
        { s: 8, l: '5%', t: '15%', a: 'animate-float' },
        { s: 5, l: '12%', t: '60%', a: 'animate-float-slow' },
        { s: 11, l: '92%', t: '25%', a: 'animate-float-delay' },
        { s: 6, l: '88%', t: '70%', a: 'animate-float-slow-2' },
      ].map((b, i) => (
        <div key={i} className={`absolute rounded-full pointer-events-none ${b.a}`}
          style={{ width: b.s, height: b.s, left: b.l, top: b.t, background: 'rgba(78,205,196,0.25)', border: '1px solid rgba(78,205,196,0.40)' }} />
      ))}

      <div className="max-w-6xl mx-auto px-6 lg:px-8 relative z-10">

        {/* Header */}
        <div
          data-heading
          className="opacity-0 translate-y-5 transition-all duration-600 mb-14"
        >
          <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-6">
            <div>
              <div className="inline-flex items-center gap-2 border border-nemo-teal/30 text-nemo-teal font-nunito font-bold text-xs px-4 py-1.5 rounded-full mb-5"
                style={{ background: 'rgba(78,205,196,0.10)' }}>
                <i className="ri-shield-star-line text-xs" />
                <span>De ce NEMO</span>
              </div>
              <h2 className="font-nunito font-extrabold text-white text-3xl lg:text-5xl leading-tight">
                De ce aleg{' '}
                <span style={{ color: '#FFD166' }}>părinții NEMO</span>
              </h2>
            </div>
            <p className="font-nunito text-white/55 text-sm leading-relaxed max-w-xs lg:text-right">
              Nu suntem o grădiniță obișnuită. La NEMO, fiecare detaliu este gândit pentru siguranța,
              sănătatea și fericirea copilului tău.
            </p>
          </div>

          {/* Horizontal rule with aqua glow */}
          <div className="mt-8 h-px" style={{ background: 'linear-gradient(90deg, transparent 0%, rgba(78,205,196,0.40) 30%, rgba(78,205,196,0.40) 70%, transparent 100%)' }} />
        </div>

        {/* Benefits grid — asymmetric maritime layout */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {benefits.map((b, i) => (
            <div
              key={b.title}
              data-benefit
              className="opacity-0 translate-y-6 transition-all duration-500 group relative cursor-default"
              style={{ transitionDelay: `${i * 70}ms` }}
            >
              <div
                className="relative h-full rounded-2xl p-6 overflow-hidden border transition-all duration-300 group-hover:scale-[1.02]"
                style={{
                  background: 'rgba(255,255,255,0.05)',
                  borderColor: 'rgba(78,205,196,0.18)',
                  backdropFilter: 'blur(10px)',
                }}
                onMouseEnter={(e) => {
                  (e.currentTarget as HTMLDivElement).style.background = 'rgba(255,255,255,0.09)';
                  (e.currentTarget as HTMLDivElement).style.borderColor = b.accentColor + '55';
                  (e.currentTarget as HTMLDivElement).style.boxShadow = `0 16px 48px rgba(0,0,0,0.25), 0 0 0 1px ${b.accentColor}22`;
                }}
                onMouseLeave={(e) => {
                  (e.currentTarget as HTMLDivElement).style.background = 'rgba(255,255,255,0.05)';
                  (e.currentTarget as HTMLDivElement).style.borderColor = 'rgba(78,205,196,0.18)';
                  (e.currentTarget as HTMLDivElement).style.boxShadow = 'none';
                }}
              >
                {/* Decorative large number */}
                <span
                  className="absolute top-3 right-4 font-nunito font-extrabold select-none pointer-events-none leading-none"
                  style={{ fontSize: '52px', color: 'rgba(78,205,196,0.08)' }}
                >
                  {b.num}
                </span>

                {/* Icon */}
                <div
                  className="w-12 h-12 flex items-center justify-center rounded-xl mb-5 transition-transform duration-300 group-hover:scale-110"
                  style={{ background: b.accentBg.replace('0.10', '0.18') }}
                >
                  <i className={`${b.icon} text-xl`} style={{ color: b.accentColor }} />
                </div>

                {/* Accent line */}
                <div className="w-8 h-0.5 rounded-full mb-4" style={{ backgroundColor: b.accentColor + '80' }} />

                <h3 className="font-nunito font-extrabold text-white text-base mb-2 leading-snug">
                  {b.title}
                </h3>
                <p className="font-nunito text-white/55 text-sm leading-relaxed">
                  {b.desc}
                </p>

                {/* Bottom glow on hover */}
                <div
                  className="absolute bottom-0 left-0 right-0 h-px opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                  style={{ background: `linear-gradient(90deg, transparent, ${b.accentColor}80, transparent)` }}
                />
              </div>
            </div>
          ))}
        </div>

        {/* Trust strip */}
        <div className="mt-12 flex flex-wrap gap-3 justify-center">
          {['Autorizată M.E.', 'Cabinet medical propriu', 'Bucătărie internă', 'Video 24/7', 'Psiholog & Logoped', 'Deschisă tot anul'].map((tag) => (
            <span
              key={tag}
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full text-xs font-nunito font-bold"
              style={{
                background: 'rgba(78,205,196,0.12)',
                border: '1px solid rgba(78,205,196,0.30)',
                color: '#4ECDC4',
              }}
            >
              <i className="ri-check-line text-xs" />
              {tag}
            </span>
          ))}
        </div>
      </div>
    </section>
  );
};

export default BenefitsSection;
