import { useEffect, useRef } from 'react';

const menuItems = [
  { icon: 'ri-sun-line', meal: 'Mic dejun', desc: 'Cereale, lapte, iaurt, fructe de sezon — un start energic al zilei.', color: '#FFBE3D' },
  { icon: 'ri-restaurant-2-line', meal: 'Prânz', desc: 'Supă sau ciorbă, fel principal cu proteină și legume, pâine integrală.', color: '#FF6A35' },
  { icon: 'ri-cup-line', meal: 'Gustare', desc: 'Fructe proaspete, compot natural sau produse lactate — fără dulciuri procesate.', color: '#4ECDC4' },
];

const healthHighlights = [
  { icon: 'ri-restaurant-2-line', label: 'Bucătărie proprie', desc: 'Gătim zilnic în incinta grădiniței.', color: '#FF6A35' },
  { icon: 'ri-leaf-line', label: 'Ingrediente proaspete', desc: 'Fără conservanți, fără produse procesate.', color: '#27AE8B' },
  { icon: 'ri-scales-line', label: 'Adaptat vârstei', desc: 'Porții, texturi și conținut nutritiv calibrate.', color: '#FFBE3D' },
  { icon: 'ri-medicine-bottle-line', label: 'Cabinet medical', desc: 'Asistență medicală zilnică pe tot programul.', color: '#4ECDC4' },
  { icon: 'ri-mental-health-line', label: 'Psiholog', desc: 'Sprijin emoțional și comportamental.', color: '#FF6A35' },
  { icon: 'ri-speak-line', label: 'Logoped', desc: 'Terapie de limbaj și comunicare.', color: '#27AE8B' },
];

const NutritionSection = () => {
  const sectionRef = useRef<HTMLDivElement>(null);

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
              }, i * 100);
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
    <section id="nutritie" ref={sectionRef} className="relative py-24 overflow-hidden"
      style={{ background: 'linear-gradient(160deg, #041e28 0%, #063040 50%, #052535 100%)' }}>

      {/* Ambient lights */}
      <div className="absolute inset-0 pointer-events-none" style={{
        background: 'radial-gradient(ellipse 70% 55% at 30% 100%, rgba(255,106,53,0.12) 0%, transparent 60%)',
      }} />
      <div className="absolute inset-0 pointer-events-none" style={{
        background: 'radial-gradient(ellipse 50% 50% at 80% 10%, rgba(78,205,196,0.10) 0%, transparent 60%)',
      }} />

      {/* Gill character — background left */}
      <div className="absolute left-0 top-1/2 -translate-y-1/2 pointer-events-none hidden lg:block" style={{ width: '20%', opacity: 0.14 }}>
        <img
          src="https://storage.readdy-site.link/project_files/7933631b-3f50-439e-ac17-6dacf017716c/36fbb43d-fe35-4b4f-b15c-d2a0055bf91f_character-clipart-finding-nemo-gill-nemo-transparent-115633136017lty3s2ro8-removebg-preview.png?v=839ccd4a888b65d389b4e4df4b1c19c8"
          alt=""
          className="w-full h-auto"
          style={{ filter: 'drop-shadow(0 0 20px rgba(78,205,196,0.35)) brightness(1.4)' }}
        />
      </div>

      {/* Floating bubbles */}
      {[{s:8,l:'6%',t:'20%',a:'animate-float'},{s:5,l:'94%',t:'40%',a:'animate-float-slow'},{s:10,l:'90%',t:'75%',a:'animate-float-delay'}].map((b,i)=>(
        <div key={i} className={`absolute rounded-full pointer-events-none ${b.a}`}
          style={{width:b.s,height:b.s,left:b.l,top:b.t,background:'rgba(78,205,196,0.22)',border:'1px solid rgba(78,205,196,0.35)'}} />
      ))}

      <div className="max-w-6xl mx-auto px-6 lg:px-8 relative z-10">

        {/* Section header */}
        <div data-anim className="opacity-0 translate-y-5 transition-all duration-500 text-center mb-14">
          <div className="inline-flex items-center gap-2 border border-nemo-teal/30 text-nemo-teal font-nunito font-bold text-xs px-4 py-1.5 rounded-full mb-5"
            style={{ background: 'rgba(78,205,196,0.10)' }}>
            <i className="ri-heart-pulse-line text-xs" />
            <span>Grijă completă</span>
          </div>
          <h2 className="font-nunito font-extrabold text-white text-3xl lg:text-5xl leading-tight mb-4">
            Nutriție și{' '}
            <span style={{ color: '#FFD166' }}>sănătate</span>
          </h2>
          <p className="font-nunito text-white/55 text-base leading-relaxed max-w-2xl mx-auto">
            La NEMO, mâncarea nu e o chestie administrativă — e parte din grija pentru copil.
            Meniurile sunt gândite atent, preparate proaspăt și adaptate fiecărei grupe de vârstă.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-start">

          {/* Left: image + meals */}
          <div>
            <div data-anim className="opacity-0 -translate-x-6 transition-all duration-600">
              <div className="relative rounded-3xl overflow-hidden shadow-depth-xl" style={{ height: '320px' }}>
                <img
                  src="/images/nemo-nutrition-v3-001.webp"
                  alt="Masă sănătoasă la Grădinița NEMO"
                  className="w-full h-full object-cover object-top"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#041e28]/50 to-transparent" />
                {/* Badge */}
                <div className="absolute bottom-4 left-4 right-4">
                  <span className="inline-block font-nunito font-extrabold text-white text-sm px-4 py-2 rounded-full backdrop-blur-md"
                    style={{ background: 'rgba(255,106,53,0.75)' }}>
                    Bucătărie proprie — gătim zilnic
                  </span>
                </div>
              </div>
            </div>

            {/* Daily meals */}
            <div data-anim className="opacity-0 -translate-x-6 transition-all duration-600 mt-5 space-y-3">
              <p className="font-nunito font-extrabold text-white text-sm mb-3">
                Meniu zilnic echilibrat — 3 mese pe zi
              </p>
              {menuItems.map((m) => (
                <div key={m.meal}
                  className="flex items-start gap-3 rounded-xl px-4 py-3"
                  style={{ background: 'rgba(255,255,255,0.06)', border: '1px solid rgba(78,205,196,0.15)' }}>
                  <div className="w-9 h-9 flex items-center justify-center rounded-lg flex-shrink-0"
                    style={{ background: `${m.color}20` }}>
                    <i className={`${m.icon} text-base`} style={{ color: m.color }} />
                  </div>
                  <div>
                    <span className="font-nunito font-extrabold text-white text-sm">{m.meal}: </span>
                    <span className="font-nunito text-white/60 text-sm">{m.desc}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Right: health highlights */}
          <div>
            <div data-anim className="opacity-0 translate-x-6 transition-all duration-600 mb-7">
              <h3 className="font-nunito font-extrabold text-white text-xl mb-2 leading-snug">
                Sănătate și suport specializat
              </h3>
              <p className="font-nunito text-white/55 text-sm leading-relaxed">
                Dincolo de alimentație, grădinița asigură monitorizare medicală zilnică și colaborare permanentă
                cu specialiști pentru o dezvoltare echilibrată în toate planurile.
              </p>
              <div className="mt-4 h-px" style={{ background: 'linear-gradient(90deg, rgba(78,205,196,0.40), transparent)' }} />
            </div>

            <div data-anim className="opacity-0 translate-x-6 transition-all duration-600">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {healthHighlights.map((item) => (
                  <div key={item.label}
                    className="flex items-start gap-3 rounded-xl px-4 py-4 group hover:scale-[1.02] transition-transform duration-200"
                    style={{ background: 'rgba(255,255,255,0.06)', border: '1px solid rgba(78,205,196,0.15)' }}>
                    <div className="w-9 h-9 flex items-center justify-center rounded-lg flex-shrink-0"
                      style={{ background: `${item.color}20` }}>
                      <i className={`${item.icon} text-base`} style={{ color: item.color }} />
                    </div>
                    <div>
                      <p className="font-nunito font-extrabold text-white text-sm leading-tight">{item.label}</p>
                      <p className="font-nunito text-white/50 text-xs mt-0.5 leading-snug">{item.desc}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div data-anim className="opacity-0 translate-x-6 transition-all duration-600 mt-5">
              <div className="rounded-2xl p-5"
                style={{ background: 'rgba(255,106,53,0.08)', border: '1px solid rgba(255,106,53,0.22)' }}>
                <p className="font-nunito font-semibold text-white/80 text-sm leading-relaxed">
                  <i className="ri-information-line text-nemo-orange mr-1.5" />
                  Meniurile sunt elaborate săptămânal și pot fi consultate de părinți la cerere.
                  Alergenele sunt declarate și gestionate cu atenție.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default NutritionSection;
