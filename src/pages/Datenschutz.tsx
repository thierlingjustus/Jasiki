import { SEO } from '../components/SEO';

export function Datenschutz() {
  return (
    <div className="pt-32 pb-24 min-h-screen bg-brand-white">
      <SEO 
        title="Datenschutz | Baugeschäft Jasinski" 
        description="Datenschutzerklärung des Baugeschäft Jasinski in Kiel." 
      />
      <div className="container mx-auto px-6 md:px-12 max-w-3xl">
        <h1 className="text-4xl md:text-5xl font-heading font-bold mb-12">Datenschutzerklärung</h1>
        
        <div className="space-y-8 text-gray-700">
          <section>
            <h2 className="text-2xl font-heading font-medium mb-4">1. Datenschutz auf einen Blick</h2>
            <h3 className="text-xl font-medium mb-2">Allgemeine Hinweise</h3>
            <p className="mb-4">
              Die folgenden Hinweise geben einen einfachen Überblick darüber, was mit Ihren personenbezogenen Daten passiert, wenn Sie diese Website besuchen. Personenbezogene Daten sind alle Daten, mit denen Sie persönlich identifiziert werden können.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-heading font-medium mb-4">2. Allgemeine Hinweise und Pflichtinformationen</h2>
            <h3 className="text-xl font-medium mb-2">Datenschutz</h3>
            <p className="mb-4">
              Die Betreiber dieser Seiten nehmen den Schutz Ihrer persönlichen Daten sehr ernst. Wir behandeln Ihre personenbezogenen Daten vertraulich und entsprechend der gesetzlichen Datenschutzvorschriften sowie dieser Datenschutzerklärung.
            </p>
            <h3 className="text-xl font-medium mb-2">Hinweis zur verantwortlichen Stelle</h3>
            <p className="mb-4">
              Die verantwortliche Stelle für die Datenverarbeitung auf dieser Website ist:<br /><br />
              Baugeschäft Jasinski<br />
              Musterstraße 1<br />
              24103 Kiel<br /><br />
              Telefon: +49 (0) 431 1234567<br />
              E-Mail: kontakt@baugeschaeft-jasinski.de
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-heading font-medium mb-4">3. Datenerfassung auf dieser Website</h2>
            <h3 className="text-xl font-medium mb-2">Kontaktformular</h3>
            <p className="mb-4">
              Wenn Sie uns per Kontaktformular Anfragen zukommen lassen, werden Ihre Angaben aus dem Anfrageformular inklusive der von Ihnen dort angegebenen Kontaktdaten zwecks Bearbeitung der Anfrage und für den Fall von Anschlussfragen bei uns gespeichert. Diese Daten geben wir nicht ohne Ihre Einwilligung weiter.
            </p>
          </section>
        </div>
      </div>
    </div>
  );
}
