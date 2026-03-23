import { useState, useRef, useEffect } from 'react';

const infoCards = [
  {
    icon: 'ri-time-line',
    title: 'Program',
    color: 'text-nemo-orange',
    bg: 'bg-nemo-orange/10',
    accentColor: '#FF6A35',
    preview: 'Program zilnic Luni–Vineri, cu opțiune de program extins. Deschis tot timpul anului.',
    details: [
      'Luni – Vineri, program de bază: 08:00 – 16:00',
      'Program extins disponibil: 07:30 – 18:00',
      'Deschis tot timpul anului, inclusiv în perioadele de vacanță',
      'Program stabil și predictibil — fără întreruperi neprevăzute',
      'Rutina zilnică include activități, masă, somn și joacă liberă',
    ],
  },
  {
    icon: 'ri-price-tag-3-line',
    title: 'Tarife',
    color: 'text-amber-600',
    bg: 'bg-nemo-yellow/20',
    accentColor: '#F59E0B',
    preview: 'Tarife transparente, fără taxe ascunse. Detalii complete la contactare sau la prima vizită.',
    details: [
      'Tarife diferențiate pentru creșă (0–3 ani) și grădiniță (3–6 ani)',
      'Posibilitate de program parțial sau program complet',
      'Nicio taxă ascunsă — totul comunicat clar de la început',
      'Taxă de înscriere anuală — achitată o singură dată',
      'Detalii complete la cerere, telefonic sau prin email',
    ],
  },
  {
    icon: 'ri-file-list-3-line',
    title: 'Acte necesare',
    color: 'text-nemo-green',
    bg: 'bg-nemo-green/10',
    accentColor: '#27AE8B',
    preview: 'Documente standard pentru înscriere. Lista completă la prima întâlnire sau la cerere.',
    details: [
      'Copie certificat de naștere al copilului',
      'Fișă medicală și adeverință de la medicul de familie',
      'Aviz epidemiologic actualizat',
      'Copie carte de identitate a părintelui sau tutorelui',
      'Contract de prestări servicii semnat la înscriere',
    ],
  },
];

const InfoSection = () => {
  // Each card has its own open state — fully independent
  const [openCards, setOpenCards] = useState<boolean[]>([false, false, false]);
  const sectionRef = useRef<HTMLDivElement>(null);

  const toggleCard = (i: number) => {
    setOpenCards((prev) => prev.map((v, idx) => (idx === i ? !v : v)));
  };

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const cards = entry.target.querySelectorAll('[data-card]');
            cards.forEach((card, i) => {
              setTimeout(() => {
                (card as HTMLElement).classList.remove('opacity-0', 'translate-y-4');
                (card as HTMLElement).classList.add('opacity-100', 'translate-y-0');
              }, i * 120);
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

  const scrollToContact = () => {
    const el = document.getElementById('contact');
    if (el) {
      const y = el.getBoundingClientRect().top + window.scrollY - 80;
      window.scrollTo({ top: y, behavior: 'smooth' });
    }
  };

  return (
    <section id="info" className="py-20 bg-nemo-warm" ref={sectionRef}>
      <div className="max-w-6xl mx-auto px-6 lg:px-8">
        <div className="text-center mb-12">
          <div className="inline-block bg-nemo-orange/10 text-nemo-orange font-nunito font-bold text-sm px-4 py-1.5 rounded-full mb-4">
            Informații practice
          </div>
          <h2 className="font-nunito font-extrabold text-nemo-dark text-3xl lg:text-4xl leading-tight mb-4">
            Informații utile
          </h2>
          <p className="font-nunito text-nemo-muted text-base leading-relaxed max-w-lg mx-auto">
            Program, tarife și acte necesare — toate informațiile importante, ușor de consultat.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          {infoCards.map((card, i) => (
            <div
              key={card.title}
              data-card
              className="opacity-0 translate-y-4 transition-all duration-500 bg-white border border-nemo-sand rounded-2xl overflow-hidden"
            >
              <button
                onClick={() => toggleCard(i)}
                className="w-full text-left p-6 cursor-pointer"
              >
                <div className="flex items-start justify-between gap-3">
                  <div className="flex items-start gap-4">
                    <div className={`w-11 h-11 flex items-center justify-center rounded-xl flex-shrink-0 ${card.bg}`}>
                      <i className={`${card.icon} text-xl ${card.color}`} />
                    </div>
                    <div>
                      <h3 className="font-nunito font-extrabold text-nemo-dark text-base mb-1.5">
                        {card.title}
                      </h3>
                      <p className="font-nunito text-nemo-muted text-sm leading-relaxed">
                        {card.preview}
                      </p>
                    </div>
                  </div>
                  <div className={`w-7 h-7 flex items-center justify-center rounded-full border border-nemo-sand flex-shrink-0 transition-transform duration-200 ${openCards[i] ? 'rotate-180' : ''}`}>
                    <i className="ri-arrow-down-s-line text-nemo-muted text-base" />
                  </div>
                </div>
              </button>

              {openCards[i] && (
                <div className="px-6 pb-6 border-t border-nemo-sand">
                  <ul className="mt-4 space-y-2.5">
                    {card.details.map((detail) => (
                      <li key={detail} className="flex items-start gap-2.5">
                        <i className="ri-check-line text-nemo-green text-base mt-0.5 flex-shrink-0" />
                        <span className="font-nunito text-nemo-text text-sm leading-snug">{detail}</span>
                      </li>
                    ))}
                  </ul>
                  <button
                    onClick={scrollToContact}
                    className="mt-5 w-full py-2.5 bg-nemo-warm border border-nemo-sand rounded-xl text-nemo-orange font-nunito font-bold text-sm cursor-pointer hover:bg-nemo-sand transition-colors whitespace-nowrap"
                  >
                    Contactează-ne pentru detalii
                  </button>
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default InfoSection;
