import { SEO } from '../components/SEO';

export function Impressum() {
  return (
    <div className="pt-32 pb-24 min-h-screen bg-brand-white">
      <SEO 
        title="Impressum | Baugeschäft Jasinski" 
        description="Impressum und rechtliche Hinweise des Baugeschäft Jasinski in Kiel." 
      />
      <div className="container mx-auto px-6 md:px-12 max-w-3xl">
        <h1 className="text-4xl md:text-5xl font-heading font-bold mb-12">Impressum</h1>
        
        <div className="space-y-8 text-gray-700">
          <section>
            <h2 className="text-2xl font-heading font-medium mb-4">Angaben gemäß § 5 TMG</h2>
            <p>
              Baugeschäft Jasinski<br />
              Musterstraße 1<br />
              24103 Kiel
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-heading font-medium mb-4">Kontakt</h2>
            <p>
              Telefon: +49 (0) 431 1234567<br />
              E-Mail: kontakt@baugeschaeft-jasinski.de
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-heading font-medium mb-4">Umsatzsteuer-ID</h2>
            <p>
              Umsatzsteuer-Identifikationsnummer gemäß § 27 a Umsatzsteuergesetz:<br />
              DE 123 456 789
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-heading font-medium mb-4">Verbraucherstreitbeilegung/Universalschlichtungsstelle</h2>
            <p>
              Wir sind nicht bereit oder verpflichtet, an Streitbeilegungsverfahren vor einer Verbraucherschlichtungsstelle teilzunehmen.
            </p>
          </section>
        </div>
      </div>
    </div>
  );
}
