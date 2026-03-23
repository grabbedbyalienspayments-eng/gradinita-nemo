interface FinalCTASectionProps {
  onOpenModal: () => void;
}

const ctaBubbles = [
  { size: 8,  left: '7%',  bottom: '15%', animClass: 'animate-bubble-rise',   delay: 0 },
  { size: 5,  left: '18%', bottom: '25%', animClass: 'animate-bubble-rise-b', delay: 2 },
  { size: 11, left: '32%', bottom: '8%',  animClass: 'animate-bubble-rise',   delay: 4 },
  { size: 6,  left: '52%', bottom: '20%', animClass: 'animate-bubble-rise-b', delay: 1 },
  { size: 9,  left: '68%', bottom: '12%', animClass: 'animate-bubble-rise',   delay: 5 },
  { size: 4,  left: '80%', bottom: '30%', animClass: 'animate-bubble-rise-b', delay: 3 },
  { size: 7,  left: '90%', bottom: '18%', animClass: 'animate-bubble-rise',   delay: 7 },
];

const FinalCTASection = ({ onOpenModal }: FinalCTASectionProps) => {
  const scrollToContact = () => {
    const el = document.getElementById('contact');
    if (el) {
      const y = el.getBoundingClientRect().top + window.scrollY - 80;
      window.scrollTo({ top: y, behavior: 'smooth' });
    }
  };

  return (
    <section className="relative py-28 overflow-hidden">
      {/* Background */}
      <div
        className="absolute inset-0 bg-cover bg-center bg-no-repeat"
        style={{
          backgroundImage:
            "url('/images/nemo-cta-v3-001.webp')",
        }}
      />

      {/* Deep underwater cinematic gradient — dark enough for text */}
      <div className="absolute inset-0" style={{
        background: 'linear-gradient(135deg, rgba(4,41,58,0.92) 0%, rgba(7,61,82,0.85) 50%, rgba(13,46,56,0.90) 100%)',
      }} />

      {/* Ambient glow bottom */}
      <div
        className="absolute bottom-0 left-1/2 -translate-x-1/2 pointer-events-none animate-depth-glow"
        style={{
          width: '60%', height: '50%',
          background: 'radial-gradient(ellipse at 50% 100%, rgba(255,106,53,0.25) 0%, transparent 65%)',
        }}
      />

      {/* Teal glow top left */}
      <div className="absolute top-0 left-0 pointer-events-none" style={{
        width: '40%', height: '60%',
        background: 'radial-gradient(ellipse at 0% 0%, rgba(78,205,196,0.18) 0%, transparent 60%)',
      }} />

      {/* Light rays */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        {[22, 45, 68].map((left, i) => (
          <div
            key={i}
            className={i % 2 === 0 ? 'animate-ray' : 'animate-ray-b'}
            style={{
              position: 'absolute', left: `${left}%`, top: 0, height: '100%',
              width: `${40 + i * 15}px`,
              background: 'linear-gradient(to bottom, transparent 0%, rgba(120,230,220,0.15) 30%, rgba(80,200,195,0.08) 70%, transparent 100%)',
              transformOrigin: 'top center',
            }}
          />
        ))}
      </div>

      {/* Rising bubbles */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        {ctaBubbles.map((b, i) => (
          <div
            key={i}
            className={b.animClass}
            style={{
              position: 'absolute', bottom: b.bottom, left: b.left,
              width: `${b.size}px`, height: `${b.size}px`, borderRadius: '50%',
              background: 'radial-gradient(circle at 35% 35%, rgba(255,255,255,0.85), rgba(78,205,196,0.40))',
              border: '0.5px solid rgba(255,255,255,0.4)',
              animationDelay: `${b.delay}s`,
            }}
          />
        ))}
      </div>

      {/* Turtle character — subtle background left */}
      <div className="absolute left-0 bottom-0 pointer-events-none hidden lg:block" style={{ width: '22%', opacity: 0.15 }}>
        <img
          src="https://storage.readdy-site.link/project_files/7933631b-3f50-439e-ac17-6dacf017716c/209505dd-97ee-4835-933f-51c953b14519_58f37931a4fa116215a9241c-removebg-preview.png?v=f83d0aa56927ee04cac55e534b80725a"
          alt=""
          className="w-full h-auto"
          style={{ filter: 'drop-shadow(0 0 20px rgba(78,205,196,0.4)) brightness(1.4)' }}
        />
      </div>

      {/* Content */}
      <div className="relative z-10 max-w-3xl mx-auto px-6 lg:px-8 text-center">
        <div className="inline-flex items-center gap-2 rounded-full px-5 py-2 mb-8 backdrop-blur-sm"
          style={{ background: 'rgba(255,255,255,0.12)', border: '1px solid rgba(255,255,255,0.22)' }}>
          <i className="ri-map-pin-2-line text-[#FFD166] text-sm" />
          <span className="text-white text-sm font-nunito font-semibold">Grădinița și Creșa NEMO, București</span>
        </div>

        <h2 className="font-nunito font-extrabold text-white text-3xl lg:text-5xl leading-tight mb-5 drop-shadow-xl">
          Te invităm să descoperi{' '}
          <span style={{ color: '#FFD166' }}>spațiul nostru</span>{' '}
          și să cunoști echipa.
        </h2>
        <p className="font-nunito text-white/80 text-base lg:text-lg leading-relaxed mb-10 max-w-xl mx-auto">
          Programează o vizită și vezi dacă NEMO este locul potrivit pentru copilul tău.
        </p>

        <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
          <button
            onClick={onOpenModal}
            className="relative px-8 py-4 bg-nemo-orange text-white font-nunito font-extrabold text-base rounded-full hover:bg-nemo-peach transition-colors cursor-pointer whitespace-nowrap shadow-depth-xl overflow-hidden group"
          >
            <span className="absolute inset-0 rounded-full border-2 border-nemo-orange animate-pulse-ring pointer-events-none" />
            <span className="relative">Programează o vizită</span>
          </button>
          <button
            onClick={scrollToContact}
            className="px-8 py-4 bg-white/12 border border-white/30 text-white font-nunito font-bold text-base rounded-full hover:bg-white/22 transition-colors cursor-pointer whitespace-nowrap backdrop-blur-sm"
          >
            Sau trimite un mesaj
          </button>
        </div>

        <div className="mt-10 flex flex-wrap justify-center gap-6 text-white/60 text-xs font-nunito font-semibold">
          {['Fără obligații', 'Răspundem în 24h', 'Vizită gratuită'].map((t) => (
            <span key={t} className="flex items-center gap-1.5">
              <i className="ri-check-line text-[#4ECDC4]" />{t}
            </span>
          ))}
        </div>
      </div>
    </section>
  );
};

export default FinalCTASection;
