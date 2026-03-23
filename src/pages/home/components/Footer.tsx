import { LegalDoc } from './LegalModal';

interface FooterProps {
  onOpenLegal: (doc: LegalDoc) => void;
  onOpenModal: () => void;
}

const quickLinks = [
  { label: 'Acasă', href: '#acasa' },
  { label: 'Grădinița', href: '#gradinita' },
  { label: 'Creșa', href: '#cresa' },
  { label: 'Activități', href: '#activitati' },
  { label: 'Nutriție', href: '#nutritie' },
  { label: 'Galerie', href: '#galerie' },
  { label: 'Contact', href: '#contact' },
];

const Footer = ({ onOpenLegal, onOpenModal }: FooterProps) => {
  const year = new Date().getFullYear();

  const scrollTo = (href: string) => {
    const el = document.querySelector(href);
    if (el) {
      const y = (el as HTMLElement).getBoundingClientRect().top + window.scrollY - 80;
      window.scrollTo({ top: y, behavior: 'smooth' });
    }
  };

  const scrollToTop = () => window.scrollTo({ top: 0, behavior: 'smooth' });

  return (
    <footer id="footer" style={{ backgroundColor: '#2C1A0E' }} className="text-white">
      <div className="max-w-6xl mx-auto px-6 lg:px-8 pt-14 pb-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 mb-12">
          {/* Brand column */}
          <div className="lg:col-span-2">
            <button onClick={scrollToTop} className="cursor-pointer mb-5 block">
              <img
                src="/images/9d685f6fa7d4.webp"
                alt="Grădinița și Creșa NEMO"
                className="h-12 w-auto object-contain brightness-0 invert"
                loading="lazy"
              />
            </button>
            <p className="font-nunito text-white/60 text-sm leading-relaxed mb-6 max-w-xs">
              Un loc sigur și vesel unde copilul tău crește frumos, zi de zi. Autorizați de Ministerul Educației.
            </p>

            <div className="space-y-2.5">
              <a
                href="tel:+40734169116"
                className="flex items-center gap-2.5 text-white/70 hover:text-white transition-colors cursor-pointer"
              >
                <i className="ri-phone-line text-nemo-orange text-base" />
                <span className="font-nunito text-sm">0734 16 91 16</span>
              </a>
              <a
                href="mailto:office@gradinitanemo.ro"
                className="flex items-center gap-2.5 text-white/70 hover:text-white transition-colors cursor-pointer"
              >
                <i className="ri-mail-line text-nemo-orange text-base" />
                <span className="font-nunito text-sm">office@gradinitanemo.ro</span>
              </a>
              <div className="flex items-center gap-2.5 text-white/70">
                <i className="ri-map-pin-2-line text-nemo-orange text-base" />
                <span className="font-nunito text-sm">Str. Călușei nr. 41, sector 2, București</span>
              </div>
            </div>

            <div className="flex items-center gap-3 mt-6">
              <a
                href="https://www.facebook.com/"
                target="_blank"
                rel="nofollow noopener noreferrer"
                className="w-9 h-9 flex items-center justify-center rounded-full bg-white/10 hover:bg-nemo-orange transition-colors cursor-pointer"
                aria-label="Facebook NEMO"
              >
                <i className="ri-facebook-fill text-base" />
              </a>
              <a
                href="https://www.instagram.com/"
                target="_blank"
                rel="nofollow noopener noreferrer"
                className="w-9 h-9 flex items-center justify-center rounded-full bg-white/10 hover:bg-nemo-orange transition-colors cursor-pointer"
                aria-label="Instagram NEMO"
              >
                <i className="ri-instagram-line text-base" />
              </a>
            </div>
          </div>

          {/* Quick links */}
          <div>
            <h4 className="font-nunito font-extrabold text-white text-sm uppercase tracking-wider mb-5">
              <a href="#acasa" onClick={(e) => { e.preventDefault(); scrollToTop(); }}>Navigare</a>
            </h4>
            <ul className="space-y-2.5">
              {quickLinks.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    onClick={(e) => { e.preventDefault(); scrollTo(link.href); }}
                    className="font-nunito text-white/60 text-sm hover:text-white transition-colors cursor-pointer"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* CTA + Legal */}
          <div>
            <h4 className="font-nunito font-extrabold text-white text-sm uppercase tracking-wider mb-5">
              Programare
            </h4>
            <p className="font-nunito text-white/60 text-sm leading-relaxed mb-4">
              Vino să descoperi grădinița și cunoaște echipa noastră.
            </p>
            <button
              onClick={onOpenModal}
              className="w-full py-2.5 bg-nemo-orange text-white font-nunito font-bold text-sm rounded-full hover:bg-nemo-peach transition-colors cursor-pointer whitespace-nowrap mb-8"
            >
              Programează o vizită
            </button>

            <h4 className="font-nunito font-extrabold text-white text-sm uppercase tracking-wider mb-4">
              Legal
            </h4>
            <ul className="space-y-2.5">
              <li>
                <button
                  onClick={() => onOpenLegal('privacy')}
                  className="font-nunito text-white/60 text-sm hover:text-white transition-colors cursor-pointer text-left"
                >
                  Politica de Confidențialitate
                </button>
              </li>
              <li>
                <button
                  onClick={() => onOpenLegal('cookies')}
                  className="font-nunito text-white/60 text-sm hover:text-white transition-colors cursor-pointer text-left"
                >
                  Politica Cookies
                </button>
              </li>
              <li>
                <button
                  onClick={() => onOpenLegal('terms')}
                  className="font-nunito text-white/60 text-sm hover:text-white transition-colors cursor-pointer text-left"
                >
                  Termeni și Condiții
                </button>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-white/10 pt-6 flex flex-col sm:flex-row items-center justify-between gap-3">
          <div className="flex items-center gap-3">
            <i className="ri-fish-line text-nemo-teal text-base opacity-70" />
            <p className="font-nunito text-white/40 text-xs">
              &copy; {year} Grădinița și Creșa NEMO. Toate drepturile rezervate.
            </p>
          </div>
          <a
            href="https://websiteon.ro/"
            target="_blank"
            rel="nofollow noopener noreferrer"
            className="font-nunito text-white/40 text-xs hover:text-white/70 transition-colors cursor-pointer"
          >
            Website creat de WebsiteON
          </a>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
