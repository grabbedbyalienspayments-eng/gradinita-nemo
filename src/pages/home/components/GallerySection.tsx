import { useEffect, useRef } from 'react';

const allImages = [
  {
    src: '/images/nemo-gal4-01.webp',
    alt: 'Serbare de sfârșit de an',
    rotate: '-1.2deg',
    featured: true,
  },
  {
    src: '/images/nemo-gal4-02.webp',
    alt: 'Atelier de pictură',
    rotate: '0.8deg',
  },
  {
    src: '/images/nemo-gal4-03.webp',
    alt: 'Joacă în aer liber',
    rotate: '-0.5deg',
  },
  {
    src: '/images/nemo-gal4-04.webp',
    alt: 'Povestea zilei',
    rotate: '1.0deg',
  },
  {
    src: '/images/nemo-gal4-05.webp',
    alt: 'Masa de prânz',
    rotate: '-0.8deg',
  },
  {
    src: '/images/nemo-gal4-06.webp',
    alt: 'Activitate muzicală',
    rotate: '0.5deg',
  },
  {
    src: '/images/nemo-gal4-07.webp',
    alt: 'Jocuri educative',
    rotate: '-1.0deg',
  },
  {
    src: '/images/nemo-gal4-08.webp',
    alt: 'Ateliere creative',
    rotate: '0.6deg',
  },
  {
    src: '/images/nemo-gal4-09.webp',
    alt: 'Activități cognitive',
    rotate: '-0.4deg',
  },
];

const GallerySection = () => {
  const sectionRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const heading = entry.target.querySelector('[data-heading]');
            if (heading) {
              (heading as HTMLElement).classList.remove('opacity-0', 'translate-y-4');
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
    <section id="galerie" className="py-20 bg-nemo-sea relative overflow-hidden" ref={sectionRef}>

      {/* Decorative depth bubbles */}
      <div className="absolute top-12 left-8 w-8 h-8 rounded-full bg-nemo-teal/18 animate-float pointer-events-none" />
      <div className="absolute top-24 right-10 w-5 h-5 rounded-full bg-nemo-orange/15 animate-float-slow pointer-events-none" />
      <div className="absolute bottom-16 left-16 w-6 h-6 rounded-full bg-nemo-yellow/20 animate-float-delay pointer-events-none" />
      <div className="absolute bottom-32 right-20 w-4 h-4 rounded-full bg-nemo-teal/15 animate-float-slow-2 pointer-events-none" />

      <div className="max-w-6xl mx-auto px-6 lg:px-8">
        <div
          data-heading
          className="text-center mb-12 opacity-0 translate-y-4 transition-all duration-500"
        >
          <div className="inline-flex items-center gap-2 bg-nemo-teal/15 text-nemo-teal font-nunito font-bold text-sm px-4 py-1.5 rounded-full mb-4">
            <i className="ri-camera-line text-sm" />
            <span>Momente reale</span>
          </div>
          <h2 className="font-nunito font-extrabold text-nemo-dark text-3xl lg:text-4xl leading-tight mb-4">
            Viața la NEMO
          </h2>
          <p className="font-nunito text-nemo-text text-base leading-relaxed max-w-xl mx-auto mb-2">
            Serbări, ateliere, activități tematice, ieșiri educative și jocuri în aer liber —
            fiecare zi aduce ceva nou și memorabil.
          </p>
          <p className="font-nunito font-semibold text-nemo-orange text-sm">
            Fiecare zi este o experiență nouă.
          </p>
        </div>

        {/* Editorial cinematic composition */}
        {/* Row 1: featured wide + portrait */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-3 mb-3">
          {/* Featured image — 2/3 */}
          <div
            className="lg:col-span-2 overflow-hidden rounded-3xl relative group cursor-pointer shadow-depth-md"
            style={{
              height: '380px',
              transform: `rotate(${allImages[0].rotate})`,
              transition: 'transform 0.4s ease, box-shadow 0.4s ease',
            }}
            onMouseEnter={(e) => {
              (e.currentTarget as HTMLDivElement).style.transform = 'rotate(0deg) scale(1.01)';
              (e.currentTarget as HTMLDivElement).style.boxShadow = '0 24px 80px rgba(45,36,36,0.22)';
              (e.currentTarget as HTMLDivElement).style.zIndex = '10';
            }}
            onMouseLeave={(e) => {
              (e.currentTarget as HTMLDivElement).style.transform = `rotate(${allImages[0].rotate})`;
              (e.currentTarget as HTMLDivElement).style.boxShadow = '';
              (e.currentTarget as HTMLDivElement).style.zIndex = '';
            }}
          >
            <img src={allImages[0].src} alt={allImages[0].alt} className="w-full h-full object-cover object-top group-hover:scale-105 transition-transform duration-600" />
            <div className="absolute inset-0 bg-gradient-to-t from-nemo-dark/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 rounded-3xl" />
            <span className="absolute bottom-4 left-4 right-4 text-white font-nunito font-bold text-sm px-4 py-2 rounded-full bg-nemo-dark/50 backdrop-blur-sm text-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
              {allImages[0].alt}
            </span>
          </div>
          {/* Portrait — 1/3 */}
          <div
            className="overflow-hidden rounded-3xl relative group cursor-pointer shadow-depth-sm"
            style={{
              height: '380px',
              transform: `rotate(${allImages[1].rotate})`,
              transition: 'transform 0.4s ease, box-shadow 0.4s ease',
            }}
            onMouseEnter={(e) => {
              (e.currentTarget as HTMLDivElement).style.transform = 'rotate(0deg) scale(1.02)';
              (e.currentTarget as HTMLDivElement).style.boxShadow = '0 24px 80px rgba(45,36,36,0.22)';
              (e.currentTarget as HTMLDivElement).style.zIndex = '10';
            }}
            onMouseLeave={(e) => {
              (e.currentTarget as HTMLDivElement).style.transform = `rotate(${allImages[1].rotate})`;
              (e.currentTarget as HTMLDivElement).style.boxShadow = '';
              (e.currentTarget as HTMLDivElement).style.zIndex = '';
            }}
          >
            <img src={allImages[1].src} alt={allImages[1].alt} className="w-full h-full object-cover object-top group-hover:scale-105 transition-transform duration-600" />
            <div className="absolute inset-0 bg-gradient-to-t from-nemo-dark/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 rounded-3xl" />
            <span className="absolute bottom-4 left-4 right-4 text-white font-nunito font-bold text-sm px-4 py-2 rounded-full bg-nemo-dark/50 backdrop-blur-sm text-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
              {allImages[1].alt}
            </span>
          </div>
        </div>

        {/* Rows 2+: CSS columns masonry for all remaining images */}
        <div className="columns-1 sm:columns-2 lg:columns-3" style={{ columnGap: '12px' }}>
          {allImages.slice(2).map((img) => (
            <div
              key={img.alt}
              className="break-inside-avoid mb-3 overflow-hidden rounded-2xl relative group cursor-pointer shadow-depth-sm"
              style={{
                transform: `rotate(${img.rotate})`,
                transition: 'transform 0.4s ease, box-shadow 0.4s ease',
              }}
              onMouseEnter={(e) => {
                (e.currentTarget as HTMLDivElement).style.transform = 'rotate(0deg) scale(1.02)';
                (e.currentTarget as HTMLDivElement).style.boxShadow = '0 16px 60px rgba(45,36,36,0.18)';
                (e.currentTarget as HTMLDivElement).style.zIndex = '10';
              }}
              onMouseLeave={(e) => {
                const card = e.currentTarget as HTMLDivElement;
                card.style.transform = `rotate(${img.rotate})`;
                card.style.boxShadow = '';
                card.style.zIndex = '';
              }}
            >
              <img src={img.src} alt={img.alt} loading="lazy" className="w-full h-auto block group-hover:scale-105 transition-transform duration-600" />
              <div className="absolute inset-0 bg-gradient-to-t from-nemo-dark/55 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 rounded-2xl" />
              <span className="absolute bottom-3 left-3 right-3 text-white font-nunito font-semibold text-xs bg-nemo-dark/50 backdrop-blur-sm px-3 py-1.5 rounded-full text-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                {img.alt}
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default GallerySection;
