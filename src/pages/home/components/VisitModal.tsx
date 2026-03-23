import { useState, useEffect } from 'react';

interface VisitModalProps {
  isOpen: boolean;
  onClose: () => void;
}

const VisitModal = ({ isOpen, onClose }: VisitModalProps) => {
  const [status, setStatus] = useState<'idle' | 'loading' | 'success' | 'error'>('idle');
  const [charCount, setCharCount] = useState(0);

  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
      setStatus('idle');
      setCharCount(0);
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [isOpen]);

  if (!isOpen) return null;

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setStatus('loading');
    const form = e.currentTarget;
    const formData = new FormData(form);

    // Honeypot anti-spam check
    const honeypot = formData.get('_honeypot') as string;
    if (honeypot && honeypot.length > 0) {
      setStatus('success');
      return;
    }

    const data = new URLSearchParams();
    formData.forEach((value, key) => {
      if (key !== '_honeypot') data.append(key, value as string);
    });
    try {
      const res = await fetch('https://readdy.ai/api/form/d6u1tspqcrg2vc5apvv0', {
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
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 overflow-y-auto">
      <div
        className="absolute inset-0 bg-nemo-dark/60"
        onClick={onClose}
      />
      <div className="relative w-full max-w-lg bg-white rounded-2xl overflow-hidden z-10 my-auto">
        <div className="bg-nemo-orange px-6 py-5 flex items-center justify-between">
          <div>
            <h2 className="font-nunito font-800 text-white text-xl font-extrabold leading-tight">
              Programează o vizită
            </h2>
            <p className="text-white/80 text-sm font-nunito mt-0.5">
              Completează formularul și te contactăm noi!
            </p>
          </div>
          <button
            onClick={onClose}
            className="w-9 h-9 flex items-center justify-center rounded-full bg-white/20 text-white hover:bg-white/30 transition-colors cursor-pointer"
            aria-label="Închide"
          >
            <i className="ri-close-line text-xl" />
          </button>
        </div>

        <div className="px-6 py-6 overflow-y-auto" style={{ maxHeight: 'calc(90vh - 80px)' }}>
          {status === 'success' ? (
            <div className="text-center py-8">
              <div className="w-16 h-16 flex items-center justify-center rounded-full bg-nemo-green/10 mx-auto mb-4">
                <i className="ri-checkbox-circle-line text-nemo-green text-4xl" />
              </div>
              <h3 className="font-nunito font-bold text-nemo-dark text-lg mb-2">
                Cerere trimisă cu succes!
              </h3>
              <p className="text-nemo-muted text-sm font-nunito">
                Te vom contacta în cel mai scurt timp pentru a stabili detaliile vizitei. Mulțumim!
              </p>
              <button
                onClick={onClose}
                className="mt-6 px-6 py-2.5 bg-nemo-orange text-white font-nunito font-bold rounded-full cursor-pointer hover:bg-nemo-peach transition-colors whitespace-nowrap"
              >
                Închide
              </button>
            </div>
          ) : (
            <form
              data-readdy-form
              onSubmit={handleSubmit}
              className="space-y-4"
            >
              {/* Honeypot – hidden from real users, catches bots */}
              <input
                type="text"
                name="_honeypot"
                tabIndex={-1}
                autoComplete="off"
                aria-hidden="true"
                style={{ position: 'absolute', left: '-9999px', width: '1px', height: '1px', opacity: 0 }}
              />

              <div className="grid grid-cols-2 gap-4">
                <div className="col-span-2">
                  <label className="block text-sm font-nunito font-semibold text-nemo-text mb-1.5">
                    Nume și prenume <span className="text-nemo-orange">*</span>
                  </label>
                  <input
                    type="text"
                    name="name"
                    required
                    placeholder="ex. Maria Ionescu"
                    className="w-full border border-nemo-sand rounded-xl px-4 py-2.5 text-sm font-nunito text-nemo-text placeholder-nemo-muted/60 focus:outline-none focus:border-nemo-orange transition-colors bg-nemo-warm"
                  />
                </div>
                <div>
                  <label className="block text-sm font-nunito font-semibold text-nemo-text mb-1.5">
                    Telefon <span className="text-nemo-orange">*</span>
                  </label>
                  <input
                    type="tel"
                    name="phone"
                    required
                    placeholder="07xx xxx xxx"
                    className="w-full border border-nemo-sand rounded-xl px-4 py-2.5 text-sm font-nunito text-nemo-text placeholder-nemo-muted/60 focus:outline-none focus:border-nemo-orange transition-colors bg-nemo-warm"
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
                    className="w-full border border-nemo-sand rounded-xl px-4 py-2.5 text-sm font-nunito text-nemo-text placeholder-nemo-muted/60 focus:outline-none focus:border-nemo-orange transition-colors bg-nemo-warm"
                  />
                </div>
                <div>
                  <label className="block text-sm font-nunito font-semibold text-nemo-text mb-1.5">
                    Vârsta copilului <span className="text-nemo-orange">*</span>
                  </label>
                  <select
                    name="varsta_copil"
                    required
                    className="w-full border border-nemo-sand rounded-xl px-4 py-2.5 text-sm font-nunito text-nemo-text focus:outline-none focus:border-nemo-orange transition-colors bg-nemo-warm cursor-pointer"
                  >
                    <option value="">Selectează</option>
                    <option value="0-1 ani">0–1 an</option>
                    <option value="1-2 ani">1–2 ani</option>
                    <option value="2-3 ani">2–3 ani</option>
                    <option value="3-4 ani">3–4 ani</option>
                    <option value="4-5 ani">4–5 ani</option>
                    <option value="5-6 ani">5–6 ani</option>
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-nunito font-semibold text-nemo-text mb-1.5">
                    Data preferată
                  </label>
                  <input
                    type="date"
                    name="data_preferata"
                    className="w-full border border-nemo-sand rounded-xl px-4 py-2.5 text-sm font-nunito text-nemo-text focus:outline-none focus:border-nemo-orange transition-colors bg-nemo-warm"
                  />
                </div>
                <div className="col-span-2">
                  <label className="block text-sm font-nunito font-semibold text-nemo-text mb-1.5">
                    Mesaj <span className="text-nemo-muted font-normal">(opțional)</span>
                  </label>
                  <textarea
                    name="mesaj"
                    maxLength={500}
                    rows={3}
                    placeholder="Orice întrebare sau detaliu relevant..."
                    onChange={(e) => setCharCount(e.target.value.length)}
                    className="w-full border border-nemo-sand rounded-xl px-4 py-2.5 text-sm font-nunito text-nemo-text placeholder-nemo-muted/60 focus:outline-none focus:border-nemo-orange transition-colors bg-nemo-warm resize-none"
                  />
                  <p className="text-right text-xs text-nemo-muted mt-1 font-nunito">{charCount}/500</p>
                </div>
              </div>

              {status === 'error' && (
                <p className="text-red-500 text-sm font-nunito text-center">
                  A apărut o eroare. Te rugăm să încerci din nou.
                </p>
              )}

              <button
                type="submit"
                disabled={status === 'loading'}
                className="w-full py-3 bg-nemo-orange text-white font-nunito font-extrabold text-base rounded-xl cursor-pointer hover:bg-nemo-peach transition-colors disabled:opacity-60 whitespace-nowrap"
              >
                {status === 'loading' ? 'Se trimite...' : 'Trimite cererea'}
              </button>
              <p className="text-center text-xs text-nemo-muted font-nunito">
                Te contactăm în maxim 24 de ore pentru confirmare.
              </p>
            </form>
          )}
        </div>
      </div>
    </div>
  );
};

export default VisitModal;
