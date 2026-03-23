// ... existing code ...

const ProgramsSection = () => {

  return (
    <section className="py-20 relative overflow-hidden" style={{ background: 'linear-gradient(180deg, #EEF9F8 0%, #ffffff 100%)' }}>

      {/* Ambient glow */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{ background: 'radial-gradient(ellipse 60% 50% at 50% 50%, rgba(255,190,61,0.07) 0%, transparent 70%)' }}
      />

      <div className="max-w-6xl mx-auto px-6 lg:px-8">
        <div className="text-center mb-12">
          <div className="inline-block bg-nemo-orange/10 text-nemo-orange font-nunito font-bold text-sm px-4 py-1.5 rounded-full mb-4">
            Programele noastre
          </div>
          <h2 className="font-nunito font-extrabold text-nemo-dark text-3xl lg:text-4xl leading-tight">
            Creșă și Grădiniță
          </h2>
        </div>

        {/* Editorial side-by-side */}
        <div
          className="grid grid-cols-1 lg:grid-cols-2 gap-0 shadow-depth-xl"
          style={{ borderRadius: '28px', overflow: 'hidden' }}
        >
          {/* Creșa */}
          <div id="cresa" className="relative min-h-96 flex flex-col justify-end overflow-hidden group">
            <div
              className="absolute inset-0 bg-cover bg-center bg-no-repeat transition-transform duration-700 group-hover:scale-105"
              style={{
                backgroundImage:
                  "url('/images/nemo-cresa-v3-001.webp')",
              }}
            />
            {/* Strong dark base overlay */}
            <div className="absolute inset-0 bg-[#3d1a08]/55" />
            {/* Gradient from bottom */}
            <div className="absolute inset-0 bg-gradient-to-t from-[#3d1a08]/98 via-[#3d1a08]/70 to-transparent" />

            <span
              className="absolute top-6 right-6 font-nunito font-extrabold select-none pointer-events-none opacity-15 text-white leading-none"
              style={{ fontSize: '80px' }}
            >01</span>

            <div className="relative z-10 p-8 lg:p-10">
              <span className="inline-block bg-white/18 border border-white/28 text-white text-xs font-nunito font-bold px-3 py-1 rounded-full mb-4">
                0 — 3 ani
              </span>
              <h3 className="font-nunito font-extrabold text-white text-2xl lg:text-3xl mb-3 leading-tight">
                Creșa NEMO
              </h3>
              <p className="font-nunito text-white/85 text-sm lg:text-base leading-relaxed mb-5 max-w-xs">
                Pentru cei mai mici, oferim un mediu liniștitor și atent structurat, unde accentul este pus pe adaptare, confort emoțional și dezvoltare timpurie.
              </p>
              {/* Info tags */}
              <div className="flex flex-wrap gap-2">
                {['Adaptare treptată', 'Somn supravgheat', 'Educatoare 1:4', 'Cabinet medical'].map((tag) => (
                  <span key={tag} className="inline-flex items-center gap-1 text-white/80 font-nunito font-semibold text-xs bg-white/12 border border-white/20 px-3 py-1 rounded-full">
                    <i className="ri-checkbox-circle-line text-xs text-white/60" />
                    {tag}
                  </span>
                ))}
              </div>
            </div>
          </div>

          {/* Grădinița */}
          <div id="gradinita" className="relative min-h-96 flex flex-col justify-end overflow-hidden group">
            <div
              className="absolute inset-0 bg-cover bg-center bg-no-repeat transition-transform duration-700 group-hover:scale-105"
              style={{
                backgroundImage:
                  "url('/images/nemo-gradinita-v3-001.webp')",
              }}
            />
            {/* Strong dark base overlay */}
            <div className="absolute inset-0 bg-[#2a1400]/55" />
            {/* Gradient from bottom */}
            <div className="absolute inset-0 bg-gradient-to-t from-[#2a1400]/98 via-[#2a1400]/70 to-transparent" />

            <span
              className="absolute top-6 right-6 font-nunito font-extrabold select-none pointer-events-none opacity-15 text-white leading-none"
              style={{ fontSize: '80px' }}
            >02</span>

            <div className="absolute left-0 top-0 bottom-0 w-px bg-white/12 hidden lg:block" />

            <div className="relative z-10 p-8 lg:p-10">
              <span className="inline-block bg-white/18 border border-white/28 text-white text-xs font-nunito font-bold px-3 py-1 rounded-full mb-4">
                3 — 6 ani
              </span>
              <h3 className="font-nunito font-extrabold text-white text-2xl lg:text-3xl mb-3 leading-tight">
                Grădinița NEMO
              </h3>
              <p className="font-nunito text-white/85 text-sm lg:text-base leading-relaxed mb-5 max-w-xs">
                Pentru copiii mai mari, programul include activități educaționale, sociale și creative, menite să pregătească tranziția spre școală.
              </p>
              {/* Info tags */}
              <div className="flex flex-wrap gap-2">
                {['Activități cognitive', 'Atelier creativ', 'Educație socială', 'Pregătire școală'].map((tag) => (
                  <span key={tag} className="inline-flex items-center gap-1 text-white/80 font-nunito font-semibold text-xs bg-white/12 border border-white/20 px-3 py-1 rounded-full">
                    <i className="ri-checkbox-circle-line text-xs text-white/60" />
                    {tag}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ProgramsSection;
