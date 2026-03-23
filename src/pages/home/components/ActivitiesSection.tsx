import { useEffect, useRef } from 'react';

const activityTypes = [
  {
    icon: 'ri-brain-line',
    number: '01',
    label: 'Dezvoltare cognitivă',
    desc: 'Puzzles, jocuri de sortare și categorisire, recunoaștere de forme, cifre și litere, activități de memorie și atenție. Stimulăm curiozitatea și gândirea logică în mod natural, prin joc.',
    accentColor: '#FF6A35',
    accentBg: 'rgba(255,106,53,0.06)',
    borderHover: 'rgba(255,106,53,0.30)',
  },
  {
    icon: 'ri-palette-line',
    number: '02',
    label: 'Activități creative',
    desc: 'Pictură, desen, modelaj, colaj, activități muzicale și ritmice. Copiii se exprimă liber, fără rețete fixe — fiecare lucrare este unică și prețuită ca atare.',
    accentColor: '#F59E0B',
    accentBg: 'rgba(245,158,11,0.06)',
    borderHover: 'rgba(245,158,11,0.30)',
  },
  {
    icon: 'ri-run-line',
    number: '03',
    label: 'Mișcare și sport',
    desc: 'Gimnastică pentru preșcolari, dansuri tematice, jocuri de coordonare și echilibru. Mișcarea zilnică susține sănătatea fizică și contribuie la starea de bine generală.',
    accentColor: '#5BAD6B',
    accentBg: 'rgba(91,173,107,0.06)',
    borderHover: 'rgba(91,173,107,0.30)',
  },
  {
    icon: 'ri-plant-line',
    number: '04',
    label: 'Activități outdoor',
    desc: 'Observarea naturii, grădinărit, jocuri în aer liber și explorare senzorială în curtea grădiniței. Contactul cu natura este parte integrantă a programului NEMO.',
    accentColor: '#4ECDC4',
    accentBg: 'rgba(78,205,196,0.06)',
    borderHover: 'rgba(78,205,196,0.30)',
  },
  {
    icon: 'ri-chat-voice-line',
    number: '05',
    label: 'Limbaj și comunicare',
    desc: 'Povești, dramatizări, activități de înțelegere și expresie verbală. Dezvoltarea limbajului este prioritară — cu sprijin din partea educatoarelor și colaborarea cu logopedul.',
    accentColor: '#FF6A35',
    accentBg: 'rgba(255,106,53,0.06)',
    borderHover: 'rgba(255,106,53,0.30)',
  },
  {
    icon: 'ri-group-2-line',
    number: '06',
    label: 'Socializare și autonomie',
    desc: 'Jocuri în grup, reguli de conviețuire, responsabilități mici, respect și empatie. Copiii învață să fie independenți și să funcționeze armonios în comunitate.',
    accentColor: '#F59E0B',
    accentBg: 'rgba(245,158,11,0.06)',
    borderHover: 'rgba(245,158,11,0.30)',
  },
];

// Floating accent particles for the energetic zone
const particles = [
  { size: 7,  top: '8%',  left: '3%',   color: 'rgba(255,106,53,0.35)',  animClass: 'animate-particle',   delay: 0 },
  { size: 5,  top: '20%', left: '96%',  color: 'rgba(78,205,196,0.40)',  animClass: 'animate-particle-b', delay: 1.5 },
  { size: 9,  top: '45%', left: '1%',   color: 'rgba(255,190,61,0.35)',  animClass: 'animate-particle-c', delay: 3 },
  { size: 6,  top: '65%', left: '98%',  color: 'rgba(91,173,107,0.35)', animClass: 'animate-particle-d', delay: 0.8 },
  { size: 4,  top: '80%', left: '4%',   color: 'rgba(255,106,53,0.25)',  animClass: 'animate-particle',   delay: 5 },
  { size: 8,  top: '90%', left: '95%',  color: 'rgba(78,205,196,0.30)',  animClass: 'animate-particle-b', delay: 2.5 },
  { size: 5,  top: '35%', left: '97%',  color: 'rgba(255,190,61,0.30)',  animClass: 'animate-particle-c', delay: 4 },
  { size: 6,  top: '55%', left: '2%',   color: 'rgba(91,173,107,0.25)', animClass: 'animate-particle-d', delay: 1 },
];

const ActivitiesSection = () => {
  const sectionRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const animEls = entry.target.querySelectorAll('[data-anim]');
            animEls.forEach((el, i) => {
              setTimeout(() => {
                (el as HTMLElement).classList.remove('opacity-0', 'translate-y-6');
                (el as HTMLElement).classList.add('opacity-100', 'translate-y-0');
              }, i * 70);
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
    <section
      ref={sectionRef}
      className="relative py-20 overflow-hidden"
      style={{
        background: 'linear-gradient(155deg, #ffffff 0%, #FFF8F0 35%, #EEF9F8 70%, #ffffff 100%)',
      }}
    >

      {/* Angled accent band behind the section */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background: 'linear-gradient(135deg, rgba(255,190,61,0.06) 0%, transparent 50%, rgba(78,205,196,0.06) 100%)',
        }}
      />

      {/* Floating accent particles */}
      {particles.map((p, i) => (
        <div
          key={i}
          className={`absolute rounded-full pointer-events-none ${p.animClass}`}
          style={{
            top: p.top,
            left: p.left,
            width: `${p.size}px`,
            height: `${p.size}px`,
            background: p.color,
            animationDelay: `${p.delay}s`,
          }}
        />
      ))}

      <div className="max-w-6xl mx-auto px-6 lg:px-8">

        {/* Header */}
        <div data-anim className="opacity-0 translate-y-6 transition-all duration-500 grid grid-cols-1 lg:grid-cols-2 gap-10 items-end mb-14">
          <div>
            <div className="inline-block bg-nemo-green/10 text-nemo-green font-nunito font-bold text-sm px-4 py-1.5 rounded-full mb-5">
              Educație prin joc
            </div>
            <h2 className="font-nunito font-extrabold text-nemo-dark text-3xl lg:text-4xl leading-tight mb-4">
              Activități și dezvoltare
            </h2>
            <p className="font-nunito text-nemo-text text-base leading-relaxed mb-3">
              Fiecare activitate la NEMO are un scop clar: să susțină o dimensiune a dezvoltării copilului —
              cognitivă, emoțională, fizică sau socială.
            </p>
            <p className="font-nunito text-nemo-muted text-sm leading-relaxed">
              Activitățile sunt planificate săptămânal de educatoare, adaptate nivelului grupei și nevoilor individuale.
              Copiii nu sunt presați — ci însoțiți cu răbdare și entuziasm.
            </p>
          </div>
          <div
            className="rounded-2xl overflow-hidden shadow-depth-md relative group"
            style={{ height: '240px' }}
          >
            <img
              src="/images/nemo-activities-v4-001.webp"
              alt="Activități la NEMO"
              className="w-full h-full object-cover object-top img-zoom"
            />
            {/* Energetic color gradient overlay */}
            <div className="absolute inset-0 bg-gradient-to-tr from-nemo-orange/15 via-transparent to-nemo-teal/10 opacity-70" />
          </div>
        </div>

        {/* Activity cards — energetic with full hover-lift + energy bar */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {activityTypes.map((area, i) => (
            <div
              key={area.label}
              data-anim
              className="opacity-0 translate-y-6 transition-all duration-500 rounded-2xl border border-nemo-sand/70 bg-white p-5 group hover-lift cursor-default relative overflow-hidden"
              style={{ transitionDelay: `${i * 55}ms` }}
            >
              {/* Energy bar — top edge, appears + grows on hover */}
              <div
                className="energy-bar"
                style={{ backgroundColor: area.accentColor }}
              />

              {/* Card hover: border color shift via box-shadow */}
              <div
                className="absolute inset-0 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none"
                style={{ boxShadow: `inset 0 0 0 1.5px ${area.borderHover}` }}
              />

              {/* Top row */}
              <div className="flex items-center gap-3 mb-4">
                <div
                  className="w-10 h-10 flex items-center justify-center rounded-xl flex-shrink-0 transition-all duration-300 group-hover:scale-110 group-hover:rotate-3"
                  style={{ background: area.accentBg }}
                >
                  <i className={`${area.icon} text-lg`} style={{ color: area.accentColor }} />
                </div>
                <span
                  className="font-nunito font-extrabold text-3xl leading-none opacity-10 group-hover:opacity-20 transition-opacity duration-300"
                  style={{ color: area.accentColor }}
                >
                  {area.number}
                </span>
              </div>

              <h3 className="font-nunito font-extrabold text-nemo-dark text-sm mb-2.5 leading-snug">
                {area.label}
              </h3>
              <p className="font-nunito text-nemo-muted text-sm leading-relaxed">
                {area.desc}
              </p>

              {/* Bottom accent line — grows on hover */}
              <div
                className="mt-4 h-0.5 rounded-full transition-all duration-400"
                style={{
                  background: `linear-gradient(to right, ${area.accentColor}60, transparent)`,
                  width: '40px',
                }}
              />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ActivitiesSection;
