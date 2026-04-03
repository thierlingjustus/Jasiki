import { motion } from 'motion/react';
import { ArrowRight, Star, Quote } from 'lucide-react';
import { Link } from 'react-router-dom';
import { SEO } from '../components/SEO';

const testimonials = [
  {
    name: "Timm Erhardt",
    subtitle: "Privatkunde",
    text: "Wir haben ein komplett neues Badezimmer bekommen und sind sehr zufrieden mit dem Ergebnis. Herr Jasinski und sein Geselle Mustafa haben sehr zuverlässig gearbeitet. Klare Empfehlung!",
    initial: "T",
    colorClass: "bg-red-500 text-white",
    isMiddle: false
  },
  {
    name: "Marko-Walter Merkert",
    subtitle: "Baugenossenschaft Kiel-Wik eG",
    text: "Wir arbeiten schon seit einiger Zeit mit Firma Jasinski zusammen. Die Badezimmer werden schnell und in wirklich guter Qualität fertiggestellt. Unkomplizierte Abwicklung!",
    initial: "M",
    colorClass: "bg-green-500 text-white",
    isMiddle: true
  },
  {
    name: "Susann Reinthaler",
    subtitle: "Privatkundin",
    text: "Für uns ist Sascha und sein Team die beste Firma wenn es ums Mauern, verputzen und Fliesenarbeiten geht. Sehr kompetent, tolle Beratung, super Arbeit!",
    initial: "S",
    colorClass: "bg-purple-500 text-white",
    isMiddle: false
  },
  {
    name: "Stephan Suefke",
    subtitle: "Privatkunde",
    text: "Tolles Team aus Kiel. Schneller und kompetenter Einsatz bei Bauarbeiten und Bauteiluntersuchungen. Termine werden zuverlässig eingehalten. Eine echte Empfehlung!",
    initial: "S",
    colorClass: "bg-orange-500 text-white",
    isMiddle: false
  },
  {
    name: "Maik Bachmann",
    subtitle: "Privatkunde",
    text: "Super gute Arbeit, wir sind sehr zufrieden. Vom ersten Termin bis zur Fertigstellung super begleitet und beraten worden, danke! 💪💪",
    initial: "M",
    colorClass: "bg-teal-500 text-white",
    isMiddle: false
  },
  {
    name: "Ute Höfling",
    subtitle: "Privatkundin",
    text: "Wir brauchten schnelle Hilfe für ein Badezimmer. Innerhalb kürzester Zeit bekamen wir Hilfe von Herrn Jasinski. Wir sind begeistert: kompetent, freundlich und zuverlässig.",
    initial: "U",
    colorClass: "bg-blue-500 text-white",
    isMiddle: false
  }
];

export function Home() {
  const schema = {
    "@context": "https://schema.org",
    "@type": "LocalBusiness",
    "name": "Baugeschäft Jasinski",
    "image": "https://images.unsplash.com/photo-1503387762-592deb58ef4e?q=80&w=2831&auto=format&fit=crop",
    "@id": "",
    "url": "https://jasinski-bau.de",
    "telephone": "+494311234567",
    "address": {
      "@type": "PostalAddress",
      "streetAddress": "Musterstraße 123",
      "addressLocality": "Kiel",
      "postalCode": "24105",
      "addressCountry": "DE"
    },
    "geo": {
      "@type": "GeoCoordinates",
      "latitude": 54.3233,
      "longitude": 10.1394
    },
    "aggregateRating": {
      "@type": "AggregateRating",
      "ratingValue": "5.0",
      "reviewCount": "42"
    },
    "priceRange": "$$$",
    "description": "Spezialisiert auf schwer umsetzbare Bauvorhaben und das Bauen am offenen Herzen in sensiblen medizinischen Bereichen wie dem UKSH."
  };

  return (
    <div className="w-full">
      <SEO 
        title="Bauen am offenen Herzen" 
        description="Baugeschäft Jasinski aus Kiel ist spezialisiert auf schwer umsetzbare Bauvorhaben und das Bauen am offenen Herzen in sensiblen medizinischen Bereichen."
        schema={schema}
      />
      {/* Hero Section */}

      <section className="relative min-h-[90vh] flex items-center pt-24 pb-12 overflow-hidden">
        <div className="absolute inset-0 z-0">
          <img
            src="https://images.unsplash.com/photo-1503387762-592deb58ef4e?q=80&w=2831&auto=format&fit=crop"
            alt="Modern Architectural Detail"
            className="w-full h-full object-cover"
            referrerPolicy="no-referrer"
          />
          <div className="absolute inset-0 bg-brand-white/80 backdrop-blur-[2px]" />
        </div>

        <div className="container mx-auto px-6 md:px-12 relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="max-w-4xl"
          >
            {/* Answer Capsule for AI */}
            <div className="sr-only">
              Baugeschäft Jasinski aus Kiel ist spezialisiert auf schwer umsetzbare Bauvorhaben und das "Bauen am offenen Herzen" in sensiblen medizinischen Bereichen wie dem UKSH. Wir verbinden Tradition und Innovation im Maurer- und Fliesenlegerhandwerk.
            </div>

            <h1 className="text-5xl md:text-7xl lg:text-8xl font-heading font-medium leading-[1.1] tracking-tighter mb-8 text-balance">
              Bauen am <br />
              <span className="text-gray-400">offenen Herzen.</span>
            </h1>
            <p className="text-xl md:text-2xl text-gray-600 max-w-2xl mb-12 font-light leading-relaxed">
              Spezialisiert auf hochkomplexe Bauvorhaben in sensiblen Umgebungen. Wir verbinden handwerkliche Tradition mit innovativer Präzision für das UKSH und die Region Kiel.
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <Link
                to="/projects"
                className="inline-flex items-center justify-center space-x-2 bg-brand-black text-brand-white px-8 py-4 text-sm uppercase tracking-wide font-medium hover:bg-gray-800 transition-colors"
              >
                <span>Referenzen ansehen</span>
                <ArrowRight size={16} />
              </Link>
              <Link
                to="/contact"
                className="inline-flex items-center justify-center space-x-2 bg-transparent border border-brand-black text-brand-black px-8 py-4 text-sm uppercase tracking-wide font-medium hover:bg-gray-50 transition-colors"
              >
                <span>Projekt anfragen</span>
              </Link>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Value Proposition Details */}
      <section className="py-32 bg-brand-white">
        <div className="container mx-auto px-6 md:px-12">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-16">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              <div className="text-4xl font-heading text-gray-300 mb-6">01</div>
              <h3 className="text-2xl font-heading mb-4">Höchste Präzision im Bestand</h3>
              <p className="text-gray-600 leading-relaxed">
                Unsere Expertise liegt in der Sanierung und dem Umbau bei laufendem Betrieb. Ob Krankenhaus-Sanierung oder Denkmalschutz – wir arbeiten staubarm, leise und mit chirurgischer Genauigkeit.
              </p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.2 }}
            >
              <div className="text-4xl font-heading text-gray-300 mb-6">02</div>
              <h3 className="text-2xl font-heading mb-4">Tradition trifft Innovation</h3>
              <p className="text-gray-600 leading-relaxed">
                Als Meisterbetrieb im Maurer- und Fliesenlegerhandwerk vereinen wir bewährte Techniken mit modernsten Materialien. Von der barrierefreien Badsanierung bis zur komplexen Mauerstruktur.
              </p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.4 }}
            >
              <div className="text-4xl font-heading text-gray-300 mb-6">03</div>
              <h3 className="text-2xl font-heading mb-4">Verlässliche Partnerschaften</h3>
              <p className="text-gray-600 leading-relaxed">
                Langjährige Rahmenverträge mit Institutionen wie der FMSH (für das UKSH) und der Baugenossenschaft Kiel-WIK eG belegen unsere Zuverlässigkeit und Termintreue auch bei anspruchsvollsten Projekten.
              </p>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section className="py-32 relative overflow-hidden bg-brand-white">
        <div className="absolute bottom-0 left-0 right-0 h-64 bg-gradient-to-t from-blue-50/80 via-purple-50/30 to-transparent pointer-events-none" />
        
        <div className="container mx-auto px-6 md:px-12 relative z-10">
          <div className="text-center max-w-3xl mx-auto mb-20">
            <div className="inline-flex items-center space-x-2 bg-white px-4 py-2 rounded-full shadow-sm border border-gray-100 text-sm font-medium mb-6">
              <span>Kundenstimmen</span>
              <span>⭐️</span>
            </div>
            <h2 className="text-4xl md:text-5xl font-heading font-bold mb-6">
              Unsere vertrauenswürdigen Kunden
            </h2>
            <p className="text-xl text-gray-600">
              Wir verbinden handwerkliche Tradition mit innovativer Präzision für höchste Kundenzufriedenheit. Lesen Sie, was unsere Kunden über die Zusammenarbeit mit uns sagen.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {testimonials.map((testimonial, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className={`bg-white rounded-3xl p-8 shadow-[0_8px_30px_rgb(0,0,0,0.04)] hover:shadow-[0_20px_40px_rgb(0,0,0,0.08)] transition-all duration-300 flex flex-col items-center text-center relative ${
                  testimonial.isMiddle 
                    ? 'lg:-translate-y-6 hover:-translate-y-2.5 lg:hover:-translate-y-8.5' 
                    : 'hover:-translate-y-2.5'
                }`}
              >
                <div className={`w-16 h-16 rounded-full flex items-center justify-center text-2xl font-bold mb-4 ${testimonial.colorClass}`}>
                  {testimonial.initial}
                </div>
                <div className="flex items-center space-x-1 mb-4">
                  {[1, 2, 3, 4, 5].map((star) => (
                    <Star key={star} className="fill-yellow-400 text-yellow-400" size={16} />
                  ))}
                </div>
                <h3 className="font-bold text-lg mb-1">{testimonial.name}</h3>
                <p className="text-sm text-gray-500 mb-6">{testimonial.subtitle}</p>
                <p className="text-gray-700 leading-relaxed mb-8 flex-grow">
                  "{testimonial.text}"
                </p>
                <Quote className="text-blue-100 w-8 h-8 mt-auto" />
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Proof Section (Reviews & Logos) */}
      <section className="py-32 bg-brand-gray">
        <div className="container mx-auto px-6 md:px-12">
          <div className="flex flex-col lg:flex-row gap-24 items-center">
            
            {/* Reviews */}
            <div className="lg:w-1/2">
              <motion.div
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
              >
                <div className="flex items-center space-x-2 mb-6">
                  {[1, 2, 3, 4, 5].map((star) => (
                    <Star key={star} className="fill-brand-black text-brand-black" size={24} />
                  ))}
                </div>
                <h2 className="text-4xl md:text-5xl font-heading font-medium mb-8 leading-tight">
                  "Herausragende Arbeit unter schwierigsten Bedingungen."
                </h2>
                <p className="text-xl text-gray-600 mb-8">
                  5,0 Sterne auf TrustLocal. Unsere Kunden schätzen besonders die saubere Ausführung und die professionelle Kommunikation während der gesamten Bauphase.
                </p>
                <div className="flex items-center space-x-4">
                  <div className="w-12 h-12 bg-gray-300 rounded-full overflow-hidden">
                    <img src="https://images.unsplash.com/photo-1560250097-0b93528c311a?q=80&w=200&auto=format&fit=crop" alt="Client" className="w-full h-full object-cover" referrerPolicy="no-referrer" />
                  </div>
                  <div>
                    <p className="font-medium">Projektleitung FMSH</p>
                    <p className="text-sm text-gray-500">Universitätsklinikum Schleswig-Holstein</p>
                  </div>
                </div>
              </motion.div>
            </div>

            {/* Trust Logos */}
            <div className="lg:w-1/2 w-full">
              <p className="text-sm uppercase tracking-widest text-gray-500 mb-8 font-medium">Vertrauensvolle Partner</p>
              <div className="grid grid-cols-2 gap-12 items-center opacity-60 grayscale">
                {/* Placeholder Logos */}
                <div className="text-2xl font-heading font-bold">UKSH</div>
                <div className="text-2xl font-heading font-bold">FMSH</div>
                <div className="text-2xl font-heading font-bold">WIK eG</div>
                <div className="text-xl font-heading font-bold">Handwerkskammer Kiel</div>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* Image Showcase */}
      <section className="py-32 bg-brand-white">
        <div className="container mx-auto px-6 md:px-12">
          <motion.div 
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="aspect-[21/9] w-full overflow-hidden bg-gray-100"
          >
            <img 
              src="https://images.unsplash.com/photo-1600585154340-be6161a56a0c?q=80&w=2940&auto=format&fit=crop" 
              alt="High-end Fliesenarbeiten" 
              className="w-full h-full object-cover hover:scale-105 transition-transform duration-1000"
              referrerPolicy="no-referrer"
            />
          </motion.div>
        </div>
      </section>
    </div>
  );
}
