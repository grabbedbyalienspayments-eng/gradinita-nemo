import { useState, useRef, useEffect } from 'react';

const ContactSection = ({ onOpenPrivacy }: { onOpenPrivacy?: () => void }) => {
  const [status, setStatus] = useState<'idle' | 'loading' | 'success' | 'error'>('idle');
  const [charCount, setCharCount] = useState(0);
  const formRef = useRef<HTMLFormElement>(null);
  const sectionRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const els = entry.target.querySelectorAll('[data-anim]');
            els.forEach((el, i) => {
              setTimeout(() => {
                (el as HTMLElement).classList.remove('opacity-0', 'translate-y-5');
                (el as HTMLElement).classList.add('opacity-100', 'translate-y-0');
              }, i * 120);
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

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const form = e.currentTarget;
    const formData = new FormData(form);
    const honeypot = formData.get('_honeypot') as string;
    if (honeypot && honeypot.length > 0) return;

    setStatus('loading');
    const data = new URLSearchParams();
    formData.forEach((value, key) => {
      if (key !== '_honeypot') data.append(key, value as string);
    });

    try {
      const res = await fetch('https://readdy.ai/api/form/d6u234pqcrg2vc5aq050', {
        method: 'POST',
        headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
        body: data.toString(),
      });
      if (res.ok) {
        setStatus('success');
        form.reset();
        setCharCount(0);
      } else {
        setStatus('error');
      }
    } catch {
      setStatus('error');
    }
  };

  return (
    <section id="contact" className="py-20 bg-white" ref={sectionRef}>
      <div className="max-w-6xl mx-auto px-6 lg:px-8">
        <div
          data-anim
          className="opacity-0 translate-y-5 transition-all duration-500 text-center mb-12"
        >
          <div className="inline-block bg-nemo-orange/10 text-nemo-orange font-nunito font-bold text-sm px-4 py-1.5 rounded-full mb-4">
            Suntem aproape
          </div>
          <h2 className="font-nunito font-extrabold text-nemo-dark text-3xl lg:text-4xl leading-tight">
            Contact
          </h2>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-14">
          {/* Left: contact info + map */}
          <div data-anim className="opacity-0 translate-y-5 transition-all duration-500">
            <div className="space-y-4 mb-6">
              <a
                href="https://maps.google.com/?q=Str.+Calusei+nr.+41,+sector+2,+Bucuresti"
                target="_blank"
                rel="nofollow noopener noreferrer"
                className="flex items-start gap-4 p-4 rounded-2xl border border-nemo-sand bg-nemo-cream hover:border-nemo-orange/40 transition-colors cursor-pointer group"
              >
                <div className="w-10 h-10 flex items-center justify-center rounded-xl bg-nemo-orange/10 flex-shrink-0">
                  <i className="ri-map-pin-2-line text-nemo-orange text-lg" />
                </div>
                <div>
                  <p className="font-nunito font-bold text-nemo-dark text-sm mb-0.5">Adresă</p>
                  <p className="font-nunito text-nemo-muted text-sm leading-snug">
                    Str. Călușei nr. 41, sector 2, București
                  </p>
                </div>
              </a>

              <a
                href="tel:+40734169116"
                className="flex items-center gap-4 p-4 rounded-2xl border border-nemo-sand bg-nemo-cream hover:border-nemo-orange/40 transition-colors cursor-pointer"
              >
                <div className="w-10 h-10 flex items-center justify-center rounded-xl bg-nemo-orange/10 flex-shrink-0">
                  <i className="ri-phone-line text-nemo-orange text-lg" />
                </div>
                <div>
                  <p className="font-nunito font-bold text-nemo-dark text-sm mb-0.5">Telefon</p>
                  <p className="font-nunito text-nemo-muted text-sm">0734 16 91 16</p>
                </div>
              </a>

              <a
                href="mailto:office@gradinitanemo.ro"
                className="flex items-center gap-4 p-4 rounded-2xl border border-nemo-sand bg-nemo-cream hover:border-nemo-orange/40 transition-colors cursor-pointer"
              >
                <div className="w-10 h-10 flex items-center justify-center rounded-xl bg-nemo-orange/10 flex-shrink-0">
                  <i className="ri-mail-line text-nemo-orange text-lg" />
                </div>
                <div>
                  <p className="font-nunito font-bold text-nemo-dark text-sm mb-0.5">Email</p>
                  <p className="font-nunito text-nemo-muted text-sm">office@gradinitanemo.ro</p>
                </div>
              </a>
            </div>

            <div className="rounded-2xl overflow-hidden border border-nemo-sand" style={{ height: '260px' }}>
              <iframe
                title="Localizare Grădinița și Creșa NEMO — Str. Călușei nr. 41, sector 2, București"
                src="https://maps.google.com/maps?q=Str.+Calusei+41,+Sector+2,+Bucuresti,+Romania&t=&z=16&ie=UTF8&iwloc=&output=embed"
                width="100%"
                height="100%"
                style={{ border: 0 }}
                allowFullScreen={false}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>
          </div>

          {/* Right: contact form */}
          <div data-anim className="opacity-0 translate-y-5 transition-all duration-500">
            <div className="bg-nemo-cream border border-nemo-sand rounded-3xl p-7 lg:p-8">
              <h3 className="font-nunito font-extrabold text-nemo-dark text-xl mb-1.5">
                Trimite un mesaj
              </h3>
              <p className="font-nunito text-nemo-muted text-sm mb-6">
                Te contactăm noi în cel mai scurt timp.
              </p>

              {status === 'success' ? (
                <div className="text-center py-10">
                  <div className="w-14 h-14 flex items-center justify-center rounded-full bg-nemo-green/10 mx-auto mb-4">
                    <i className="ri-checkbox-circle-line text-nemo-green text-3xl" />
                  </div>
                  <h4 className="font-nunito font-bold text-nemo-dark text-base mb-2">Mesaj trimis!</h4>
                  <p className="font-nunito text-nemo-muted text-sm">Îți vom răspunde cât mai curând.</p>
                  <button
                    onClick={() => setStatus('idle')}
                    className="mt-5 px-5 py-2 bg-nemo-orange text-white font-nunito font-bold text-sm rounded-full cursor-pointer whitespace-nowrap"
                  >
                    Trimite alt mesaj
                  </button>
                </div>
              ) : (
                <form
                  ref={formRef}
                  data-readdy-form
                  onSubmit={handleSubmit}
                  className="space-y-4"
                >
                  {/* Honeypot - hidden from real users */}
                  <input
                    type="text"
                    name="_honeypot"
                    tabIndex={-1}
                    autoComplete="off"
                    aria-hidden="true"
                    style={{ position: 'absolute', left: '-9999px', width: '1px', height: '1px', opacity: 0 }}
                  />

                  <div>
                    <label className="block text-sm font-nunito font-semibold text-nemo-text mb-1.5">
                      Nume <span className="text-nemo-orange">*</span>
                    </label>
                    <input
                      type="text"
                      name="name"
                      required
                      placeholder="Numele tău"
                      className="w-full border border-nemo-sand rounded-xl px-4 py-2.5 text-sm font-nunito text-nemo-text placeholder-nemo-muted/60 focus:outline-none focus:border-nemo-orange transition-colors bg-white"
                    />
                  </div>

                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm font-nunito font-semibold text-nemo-text mb-1.5">
                        Telefon <span className="text-nemo-orange">*</span>
                      </label>
                      <input
                        type="tel"
                        name="phone"
                        required
                        placeholder="07xx xxx xxx"
                        className="w-full border border-nemo-sand rounded-xl px-4 py-2.5 text-sm font-nunito text-nemo-text placeholder-nemo-muted/60 focus:outline-none focus:border-nemo-orange transition-colors bg-white"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-nunito font-semibold text-nemo-text mb-1.5">
                        Email
                      </label>
                      <input
                        type="email"
                        name="email"
                        placeholder="email@exemplu.ro"
                        className="w-full border border-nemo-sand rounded-xl px-4 py-2.5 text-sm font-nunito text-nemo-text placeholder-nemo-muted/60 focus:outline-none focus:border-nemo-orange transition-colors bg-white"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-sm font-nunito font-semibold text-nemo-text mb-1.5">
                      Mesaj <span className="text-nemo-orange">*</span>
                    </label>
                    <textarea
                      name="mesaj"
                      required
                      maxLength={500}
                      rows={4}
                      placeholder="Cum te putem ajuta?"
                      onChange={(e) => setCharCount(e.target.value.length)}
                      className="w-full border border-nemo-sand rounded-xl px-4 py-2.5 text-sm font-nunito text-nemo-text placeholder-nemo-muted/60 focus:outline-none focus:border-nemo-orange transition-colors bg-white resize-none"
                    />
                    <p className="text-right text-xs text-nemo-muted mt-1 font-nunito">{charCount}/500</p>
                  </div>

                  <div className="flex items-start gap-3 pt-1">
                    <input
                      type="checkbox"
                      id="gdpr_consent"
                      name="gdpr_consent"
                      required
                      className="mt-0.5 w-4 h-4 accent-nemo-orange flex-shrink-0 cursor-pointer"
                    />
                    <label htmlFor="gdpr_consent" className="font-nunito text-xs text-nemo-muted leading-relaxed cursor-pointer">
                      Am citit și sunt de acord cu prelucrarea datelor cu caracter personal conform{' '}
                      <button
                        type="button"
                        onClick={onOpenPrivacy}
                        className="text-nemo-orange font-semibold hover:underline cursor-pointer"
                      >
                        Politicii de Confidențialitate
                      </button>
                      . Datele sunt folosite exclusiv pentru a răspunde solicitării tale.
                    </label>
                  </div>

                  {status === 'error' && (
                    <p className="text-red-500 text-sm font-nunito text-center">
                      A apărut o eroare. Te rugăm să încerci din nou sau să ne contactezi telefonic.
                    </p>
                  )}

                  <button
                    type="submit"
                    disabled={status === 'loading'}
                    className="w-full py-3 bg-nemo-orange text-white font-nunito font-extrabold text-base rounded-xl cursor-pointer hover:bg-nemo-peach transition-colors disabled:opacity-60 whitespace-nowrap"
                  >
                    {status === 'loading' ? 'Se trimite...' : 'Trimite mesajul'}
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ContactSection;
