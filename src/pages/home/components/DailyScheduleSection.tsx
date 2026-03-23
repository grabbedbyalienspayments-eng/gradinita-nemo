import { useEffect, useRef, useState } from 'react';

const steps = [
  {
    time: '07:30 – 09:00',
    icon: 'ri-sun-line',
    label: 'Primire și joacă liberă',
    desc: 'Copiii sunt primiți de educatoare, au timp de adaptare și joacă liberă înainte de programul structurat. Un start liniștit al zilei.',
    color: 'text-amber-500',
    accent: '#FFBE3D',
    bg: 'from-amber-400/20 to-amber-300/5',
    image: '/images/nemo-day-01.webp',
  },
  {
    time: '09:00 – 10:30',
    icon: 'ri-book-2-line',
    label: 'Activități de învățare',
    desc: 'Activități tematice, cognitive și de limbaj, adaptate grupei de vârstă. Copiii participă activ, în mici grupuri sau cu toată grupa.',
    color: 'text-nemo-orange',
    accent: '#FF6A35',
    bg: 'from-orange-400/20 to-orange-300/5',
    image: '/images/nemo-day-02.webp',
  },
  {
    time: '10:30 – 11:30',
    icon: 'ri-plant-line',
    label: 'Activități în aer liber',
    desc: 'Ieșiri în curte, mișcare fizică, observarea naturii și jocuri libere în aer proaspăt. Esențiale pentru sănătate și energie.',
    color: 'text-nemo-green',
    accent: '#5BAD6B',
    bg: 'from-green-400/20 to-green-300/5',
    image: '/images/nemo-day-03.webp',
  },
  {
    time: '12:00 – 13:00',
    icon: 'ri-restaurant-line',
    label: 'Masa de prânz',
    desc: 'Prânz cald, preparat în bucătăria proprie, echilibrat nutrițional și adaptat vârstei. Copiii mănâncă în grup, într-o atmosferă calmă.',
    color: 'text-amber-500',
    accent: '#FFBE3D',
    bg: 'from-amber-400/20 to-amber-300/5',
    image: '/images/nemo-day-04.webp',
  },
  {
    time: '13:00 – 15:00',
    icon: 'ri-moon-line',
    label: 'Odihnă',
    desc: 'Repaus după-amiaza în condiții optime. Copiii care nu dorm beneficiază de activități liniștite. Ritmul fiecăruia este respectat.',
    color: 'text-nemo-teal',
    accent: '#4ECDC4',
    bg: 'from-teal-400/15 to-teal-300/5',
    image: '/images/nemo-day-05.webp',
  },
  {
    time: '15:00 – 17:30',
    icon: 'ri-gamepad-line',
    label: 'Joacă și activități creative',
    desc: 'Timp pentru activități artistice, construcții, jocuri sociale și explorare liberă. Program extins disponibil până la 18:00 la cerere.',
    color: 'text-nemo-orange',
    accent: '#FF6A35',
    bg: 'from-orange-400/20 to-orange-300/5',
    image: '/images/nemo-day-06.webp',
  },
];

const DailyScheduleSection = () => {
  const sectionRef = useRef<HTMLDivElement>(null);
  const [activeStep, setActiveStep] = useState(0);
  const [transitionKey, setTransitionKey] = useState(0);
  const prevStepRef = useRef(0);

  useEffect(() => {
    let ticking = false;
    const handleScroll = () => {
      if (!ticking) {
        requestAnimationFrame(() => {
          const section = sectionRef.current;
          if (!section) { ticking = false; return; }
          const rect = section.getBoundingClientRect();
          const sectionScrollHeight = section.offsetHeight - window.innerHeight;
          const scrolled = Math.max(0, -rect.top);
          const prog = Math.min(1, scrolled / sectionScrollHeight);
          const step = Math.min(steps.length - 1, Math.floor(prog * steps.length));
          if (step !== prevStepRef.current) {
            prevStepRef.current = step;
            setActiveStep(step);
            setTransitionKey((k) => k + 1);
          }
          ticking = false;
        });
        ticking = true;
      }
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const s = steps[activeStep];

  return (
    <section
      id="activitati"
      ref={sectionRef}
      style={{ height: `${steps.length * 55 + 20}vh` }}
      className="relative"
    >
      {/* Sticky cinematic frame */}
      <div className="sticky top-0 h-screen overflow-hidden flex flex-col">

        {/* Dynamic background gradient based on step */}
        <div
          key={`bg-${transitionKey}`}
          className="absolute inset-0 transition-all duration-700 pointer-events-none"
          style={{
            background: `linear-gradient(135deg, #EEF9F8 0%, ${s.accent}15 50%, #FFF4E8 100%)`,
          }}
        />

        {/* Decorative large number backdrop */}
        <div
          key={`num-${transitionKey}`}
          className="absolute top-1/2 right-4 lg:right-12 -translate-y-1/2 pointer-events-none select-none animate-step-number"
          style={{
            fontSize: 'clamp(140px, 22vw, 260px)',
            fontFamily: 'Nunito, sans-serif',
            fontWeight: 900,
            color: `${s.accent}10`,
            lineHeight: 1,
          }}
        >
          {String(activeStep + 1).padStart(2, '0')}
        </div>

        {/* Bubble accents */}
        <div className="absolute top-16 left-8 w-5 h-5 rounded-full pointer-events-none animate-float" style={{ background: `${s.accent}30` }} />
        <div className="absolute bottom-24 right-24 w-8 h-8 rounded-full pointer-events-none animate-float-slow" style={{ background: `${s.accent}20` }} />
        <div className="absolute top-1/3 left-4 w-3 h-3 rounded-full pointer-events-none animate-float-delay" style={{ background: `${s.accent}25` }} />

        {/* Section header — always visible */}
        <div className="relative z-10 pt-12 pb-6 text-center flex-shrink-0">
          <div className="inline-block font-nunito font-bold text-sm px-4 py-1.5 rounded-full mb-2" style={{ background: `${s.accent}18`, color: s.accent }}>
            Programul zilnic
          </div>
          <h2 className="font-nunito font-extrabold text-nemo-dark text-2xl lg:text-3xl leading-tight">
            O zi la NEMO
          </h2>
        </div>

        {/* Main content — split layout */}
        <div className="relative z-10 flex-1 max-w-6xl mx-auto w-full px-6 lg:px-8 flex items-center gap-8 lg:gap-14 pb-8 min-h-0">

          {/* Left — progress dots + step info */}
          <div className="flex gap-6 lg:gap-8 items-center flex-1 min-w-0">

            {/* Vertical progress dots */}
            <div className="hidden md:flex flex-col items-center gap-3 flex-shrink-0">
              {steps.map((_, i) => (
                <div
                  key={i}
                  className="transition-all duration-400"
                  style={{
                    width: i === activeStep ? '10px' : '6px',
                    height: i === activeStep ? '10px' : '6px',
                    borderRadius: '50%',
                    background: i === activeStep ? s.accent : '#D5C4B0',
                    opacity: i < activeStep ? 0.6 : 1,
                    transform: i === activeStep ? 'scale(1.3)' : 'scale(1)',
                  }}
                />
              ))}
            </div>

            {/* Step content */}
            <div key={`content-${transitionKey}`} className="animate-step-enter flex-1 min-w-0">
              <div
                className="inline-flex items-center gap-2 rounded-full px-4 py-1.5 mb-5"
                style={{ background: `${s.accent}15`, color: s.accent }}
              >
                <i className={`${s.icon} text-base`} />
                <span className="font-nunito font-bold text-sm">{s.time}</span>
              </div>

              <h3 className="font-nunito font-extrabold text-nemo-dark text-2xl lg:text-4xl leading-tight mb-4">
                {s.label}
              </h3>
              <p className="font-nunito text-nemo-text text-base lg:text-lg leading-relaxed max-w-md mb-8">
                {s.desc}
              </p>

              {/* Mobile progress */}
              <div className="flex items-center gap-2 md:hidden mb-4">
                {steps.map((_, i) => (
                  <div
                    key={i}
                    style={{
                      height: '4px',
                      flex: 1,
                      borderRadius: '2px',
                      background: i <= activeStep ? s.accent : '#E5D5C0',
                      transition: 'background 0.4s',
                    }}
                  />
                ))}
              </div>

              {/* Desktop step counter */}
              <div className="hidden md:flex items-center gap-3">
                <span className="font-nunito font-extrabold text-4xl leading-none" style={{ color: `${s.accent}60` }}>
                  {String(activeStep + 1).padStart(2, '0')}
                </span>
                <span className="font-nunito text-nemo-muted text-sm">/ {String(steps.length).padStart(2, '0')}</span>
              </div>
            </div>
          </div>

          {/* Right — cinematic step image */}
          <div
            key={`img-${transitionKey}`}
            className="hidden lg:block flex-shrink-0 animate-step-enter rounded-3xl overflow-hidden shadow-depth-xl relative"
            style={{ width: '420px', height: '300px' }}
          >
            <img
              src={s.image}
              alt={s.label}
              className="w-full h-full object-cover object-top"
              loading="lazy"
            />
            {/* Step accent overlay */}
            <div
              className="absolute inset-0 opacity-20"
              style={{ background: `linear-gradient(to top right, ${s.accent}, transparent)` }}
            />
            {/* Time badge */}
            <div
              className="absolute bottom-4 left-4 px-4 py-2 rounded-full backdrop-blur-md text-white font-nunito font-bold text-sm"
              style={{ background: `${s.accent}AA` }}
            >
              {s.time}
            </div>
          </div>
        </div>

        {/* Scroll hint */}
        <div className="relative z-10 pb-5 text-center flex-shrink-0">
          <span className="font-nunito text-nemo-muted text-xs tracking-widest uppercase">
            {activeStep < steps.length - 1 ? 'Derulează pentru pasul următor' : 'Continuă mai jos'}
          </span>
        </div>
      </div>
    </section>
  );
};

export default DailyScheduleSection;
