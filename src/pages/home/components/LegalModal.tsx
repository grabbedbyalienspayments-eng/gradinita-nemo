export type LegalDoc = 'privacy' | 'cookies' | 'terms';

interface LegalModalProps {
  doc: LegalDoc | null;
  onClose: () => void;
}

const docs: Record<LegalDoc, { title: string; content: React.ReactNode }> = {
  privacy: {
    title: 'Politica de Confidențialitate',
    content: (
      <div className="space-y-6 font-nunito text-nemo-text text-sm leading-relaxed">
        <p className="text-nemo-muted text-xs">Ultima actualizare: {new Date().getFullYear()}</p>

        <div>
          <h3 className="font-bold text-nemo-dark text-base mb-2">1. Operatorul datelor</h3>
          <p>Grădinița și Creșa NEMO, cu sediul în București, România, este operatorul datelor cu caracter personal colectate prin intermediul acestui website.</p>
        </div>

        <div>
          <h3 className="font-bold text-nemo-dark text-base mb-2">2. Ce date colectăm</h3>
          <p>Colectăm exclusiv datele furnizate voluntar prin formularele de pe website: <strong>nume, număr de telefon și adresă de email</strong>. Nu colectăm date automate de navigare, cookies de tracking sau date de localizare.</p>
        </div>

        <div>
          <h3 className="font-bold text-nemo-dark text-base mb-2">3. Scopul prelucrării</h3>
          <p>Datele sunt utilizate exclusiv pentru:</p>
          <ul className="list-disc list-inside mt-2 space-y-1 pl-2">
            <li>Procesarea cererilor de programare a unei vizite</li>
            <li>Răspunsul la mesajele de contact</li>
            <li>Furnizarea informațiilor solicitate despre serviciile NEMO</li>
          </ul>
        </div>

        <div>
          <h3 className="font-bold text-nemo-dark text-base mb-2">4. Temeiul juridic</h3>
          <p>Prelucrarea se bazează pe consimțământul explicit al persoanei vizate (Art. 6 alin. (1) lit. a) din Regulamentul (UE) 2016/679 – GDPR), exprimat prin bifarea căsuței de consimțământ din formulare.</p>
        </div>

        <div>
          <h3 className="font-bold text-nemo-dark text-base mb-2">5. Durata stocării</h3>
          <p>Datele sunt păstrate pe durata necesară soluționării solicitării, dar nu mai mult de <strong>24 de luni</strong> de la ultima interacțiune. La expirarea acestei perioade, datele sunt șterse.</p>
        </div>

        <div>
          <h3 className="font-bold text-nemo-dark text-base mb-2">6. Destinatarii datelor</h3>
          <p>Datele nu sunt vândute, închiriate sau transferate unor terțe părți în scopuri comerciale. Pot fi accesate de servicii tehnice de procesare a formularelor, obligate contractual să respecte confidențialitatea.</p>
        </div>

        <div>
          <h3 className="font-bold text-nemo-dark text-base mb-2">7. Drepturile tale</h3>
          <p>Conform GDPR, ai dreptul de a:</p>
          <ul className="list-disc list-inside mt-2 space-y-1 pl-2">
            <li><strong>Acces</strong> – să știi ce date deținem despre tine</li>
            <li><strong>Rectificare</strong> – să corectezi datele inexacte</li>
            <li><strong>Ștergere</strong> – să soliciți eliminarea datelor</li>
            <li><strong>Restricționare</strong> – să limitezi prelucrarea</li>
            <li><strong>Portabilitate</strong> – să primești datele într-un format uzual</li>
            <li><strong>Opoziție</strong> – să te opui prelucrării</li>
          </ul>
          <p className="mt-2">Pentru exercitarea drepturilor, contactează-ne la adresa de email de pe website.</p>
        </div>

        <div>
          <h3 className="font-bold text-nemo-dark text-base mb-2">8. Autoritatea de supraveghere</h3>
          <p>Ai dreptul să depui o plângere la <strong>ANSPDCP</strong> – Autoritatea Națională de Supraveghere a Prelucrării Datelor cu Caracter Personal (<a href="https://www.dataprotection.ro" target="_blank" rel="nofollow noopener noreferrer" className="text-nemo-orange">www.dataprotection.ro</a>).</p>
        </div>
      </div>
    ),
  },
  cookies: {
    title: 'Politica Cookies',
    content: (
      <div className="space-y-6 font-nunito text-nemo-text text-sm leading-relaxed">
        <p className="text-nemo-muted text-xs">Ultima actualizare: {new Date().getFullYear()}</p>

        <div>
          <h3 className="font-bold text-nemo-dark text-base mb-2">Ce sunt cookie-urile</h3>
          <p>Cookie-urile sunt fișiere mici de text stocate pe dispozitivul tău atunci când vizitezi un website. Ele permit website-ului să-și amintească preferințele sau acțiunile tale.</p>
        </div>

        <div>
          <h3 className="font-bold text-nemo-dark text-base mb-2">Cookie-urile utilizate pe acest website</h3>
          <p className="mb-3">Acest website folosește <strong>exclusiv cookie-uri strict necesare și funcționale</strong>. Nu folosim cookie-uri de analiză, tracking, marketing sau reclame.</p>

          <div className="bg-nemo-cream rounded-xl p-4 border border-nemo-sand">
            <table className="w-full text-xs">
              <thead>
                <tr className="border-b border-nemo-sand">
                  <th className="text-left font-bold text-nemo-dark py-2 pr-4">Tip</th>
                  <th className="text-left font-bold text-nemo-dark py-2 pr-4">Scop</th>
                  <th className="text-left font-bold text-nemo-dark py-2">Durată</th>
                </tr>
              </thead>
              <tbody className="space-y-1">
                <tr className="border-b border-nemo-sand/50">
                  <td className="py-2 pr-4 font-semibold">Sesiune</td>
                  <td className="py-2 pr-4 text-nemo-muted">Funcționarea corectă a website-ului</td>
                  <td className="py-2 text-nemo-muted">Sesiune</td>
                </tr>
                <tr>
                  <td className="py-2 pr-4 font-semibold">Funcțional</td>
                  <td className="py-2 pr-4 text-nemo-muted">Amintirea preferințelor de navigare</td>
                  <td className="py-2 text-nemo-muted">30 zile</td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>

        <div>
          <h3 className="font-bold text-nemo-dark text-base mb-2">Ce NU folosim</h3>
          <ul className="space-y-1.5 pl-2">
            {['Google Analytics sau alte instrumente de analiză', 'Facebook Pixel sau alte pixeli de marketing', 'Cookie-uri de remarketing sau advertising', 'Cookie-uri de rețele sociale', 'Orice alt instrument de tracking al comportamentului'].map((item) => (
              <li key={item} className="flex items-start gap-2">
                <i className="ri-close-circle-line text-red-400 text-base flex-shrink-0 mt-0.5" />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h3 className="font-bold text-nemo-dark text-base mb-2">Cum poți gestiona cookie-urile</h3>
          <p>Poți șterge sau bloca cookie-urile din setările browser-ului tău. Rețineți că dezactivarea cookie-urilor strict necesare poate afecta funcționarea website-ului.</p>
          <ul className="mt-2 space-y-1 text-nemo-muted pl-2">
            <li>• <strong>Chrome:</strong> Setări &gt; Confidențialitate și securitate &gt; Cookie-uri</li>
            <li>• <strong>Firefox:</strong> Setări &gt; Confidențialitate și securitate</li>
            <li>• <strong>Safari:</strong> Preferințe &gt; Confidențialitate</li>
          </ul>
        </div>
      </div>
    ),
  },
  terms: {
    title: 'Termeni și Condiții',
    content: (
      <div className="space-y-6 font-nunito text-nemo-text text-sm leading-relaxed">
        <p className="text-nemo-muted text-xs">Ultima actualizare: {new Date().getFullYear()}</p>

        <div>
          <h3 className="font-bold text-nemo-dark text-base mb-2">1. Scopul website-ului</h3>
          <p>Acest website este administrat de <strong>Grădinița și Creșa NEMO</strong>, București, și are scop exclusiv informativ – prezentarea serviciilor educaționale oferite și facilitarea contactului cu părinții interesați.</p>
        </div>

        <div>
          <h3 className="font-bold text-nemo-dark text-base mb-2">2. Proprietate intelectuală</h3>
          <p>Conținutul acestui website (texte, imagini, logo, design) este proprietatea Grădinița și Creșa NEMO sau este utilizat cu acordul deținătorilor de drepturi. Reproducerea fără acordul scris al operatorului este interzisă.</p>
        </div>

        <div>
          <h3 className="font-bold text-nemo-dark text-base mb-2">3. Corectitudinea informațiilor</h3>
          <p>Ne străduim să menținem informațiile de pe website actualizate și corecte. Totuși, nu garantăm exhaustivitatea sau acuratețea absolută a conținutului. Informațiile detaliate despre tarife, program și disponibilitate se confirmă direct cu echipa noastră.</p>
        </div>

        <div>
          <h3 className="font-bold text-nemo-dark text-base mb-2">4. Limitarea răspunderii</h3>
          <p>Grădinița și Creșa NEMO nu este responsabilă pentru eventuale pierderi sau daune rezultate din utilizarea informațiilor de pe website sau din imposibilitatea accesării acestuia.</p>
        </div>

        <div>
          <h3 className="font-bold text-nemo-dark text-base mb-2">5. Link-uri externe</h3>
          <p>Website-ul poate conține linkuri către site-uri terțe. Nu controlăm și nu suntem responsabili de conținutul acestora. Accesarea lor se face pe propria răspundere a utilizatorului. Linkurile externe poartă atributul <code className="bg-nemo-cream px-1 rounded">rel="nofollow"</code>.</p>
        </div>

        <div>
          <h3 className="font-bold text-nemo-dark text-base mb-2">6. Legislația aplicabilă</h3>
          <p>Acești termeni sunt guvernați de legislația română în vigoare. Orice dispută se soluționează pe cale amiabilă sau, în lipsa unui acord, prin instanțele competente din România.</p>
        </div>

        <div>
          <h3 className="font-bold text-nemo-dark text-base mb-2">7. Modificări ale termenilor</h3>
          <p>Ne rezervăm dreptul de a actualiza acești termeni. Continuarea utilizării website-ului după publicarea modificărilor reprezintă acordul cu noile condiții.</p>
        </div>
      </div>
    ),
  },
};

const LegalModal = ({ doc, onClose }: LegalModalProps) => {
  if (!doc) return null;
  const current = docs[doc];

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      <div className="absolute inset-0 bg-nemo-dark/60" onClick={onClose} />
      <div className="relative w-full max-w-2xl bg-white rounded-2xl overflow-hidden z-10 flex flex-col max-h-[85vh]">
        <div className="flex items-center justify-between px-6 py-5 border-b border-nemo-sand flex-shrink-0">
          <h2 className="font-nunito font-extrabold text-nemo-dark text-lg">
            {current.title}
          </h2>
          <button
            onClick={onClose}
            className="w-9 h-9 flex items-center justify-center rounded-full bg-nemo-cream hover:bg-nemo-sand transition-colors cursor-pointer"
            aria-label="Închide"
          >
            <i className="ri-close-line text-nemo-dark text-xl" />
          </button>
        </div>
        <div className="overflow-y-auto px-6 py-6 flex-1">
          {current.content}
        </div>
        <div className="px-6 py-4 border-t border-nemo-sand flex-shrink-0">
          <button
            onClick={onClose}
            className="px-6 py-2.5 bg-nemo-orange text-white font-nunito font-bold text-sm rounded-full cursor-pointer hover:bg-nemo-peach transition-colors whitespace-nowrap"
          >
            Am înțeles
          </button>
        </div>
      </div>
    </div>
  );
};

export default LegalModal;
