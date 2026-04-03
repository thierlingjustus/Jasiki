import { motion } from 'motion/react';
import { ArrowRight, Check } from 'lucide-react';
import { Link } from 'react-router-dom';
import { SEO } from '../components/SEO';

export function Services() {
  const schema = {
    "@context": "https://schema.org",
    "@type": "Service",
    "serviceType": "Bauunternehmen",
    "provider": {
      "@type": "LocalBusiness",
      "name": "Baugeschäft Jasinski"
    },
    "areaServed": {
      "@type": "City",
      "name": "Kiel"
    },
    "hasOfferCatalog": {
      "@type": "OfferCatalog",
      "name": "Bauleistungen",
      "itemListElement": [
        {
          "@type": "Offer",
          "itemOffered": {
            "@type": "Service",
            "name": "Badsanierung"
          }
        },
        {
          "@type": "Offer",
          "itemOffered": {
            "@type": "Service",
            "name": "Fliesenarbeiten"
          }
        },
        {
          "@type": "Offer",
          "itemOffered": {
            "@type": "Service",
            "name": "Trockenbau"
          }
        }
      ]
    }
  };

  const services = [
    {
      id: 'bad-und-fliesen',
      title: 'Badsanierung & Fliesen',
      subtitle: 'Präzision in Nassbereichen',
      description: 'Wir verwandeln Badezimmer in moderne Wohlfühloasen. Fachgerechte Ausführung sämtlicher Fliesenlegearbeiten und Sanierungen aus einer Hand.',
      items: ['Badsanierung', 'Fliesenarbeiten'],
      images: ['/bad-1.jpg', '/bad-2.jpg'],
      fallback: ['https://images.unsplash.com/photo-1552321554-5fefe8c9ef14?q=80&w=2940&auto=format&fit=crop'],
      reverse: false,
    },
    {
      id: 'innenausbau',
      title: 'Innenausbau & Gestaltung',
      subtitle: 'Räume neu erleben',
      description: 'Von der Planung bis zur perfekten Oberfläche. Wir gestalten Innenräume mit modernsten Techniken für ein optimales Wohn- und Arbeitsklima.',
      items: ['Trockenbau', 'Spachteltechniken', 'Planerische Gestaltung'],
      images: ['/wand-1.jpg'],
      fallback: ['https://images.unsplash.com/photo-1503387762-592deb58ef4e?q=80&w=2831&auto=format&fit=crop'],
      reverse: true,
    },
    {
      id: 'modernisierung',
      title: 'Modernisierung & Ausbau',
      subtitle: 'Werterhalt & Neustrukturierung',
      description: 'Ganzheitliche Modernisierungslösungen für Küchen, Wohnbereiche und gewerbliche Räume. Wir kümmern uns um den soliden Untergrund und beständigen Schutz.',
      items: ['Modernisierungsarbeiten', 'Estricharbeiten', 'Holz- und Bautenschutz'],
      images: ['/kueche-1.jpg'],
      fallback: ['https://images.unsplash.com/photo-1556910103-1c02745aae4d?q=80&w=2940&auto=format&fit=crop'],
      reverse: false,
    },
    {
      id: 'service',
      title: 'Service & Instandhaltung',
      subtitle: 'Schnell & Zuverlässig',
      description: 'Auch für die kleinen Dinge sind wir Ihr verlässlicher Ansprechpartner. Wir sorgen dafür, dass Reparaturen schnell und fachmännisch erledigt werden.',
      items: ['Kleinstreparaturen', 'uvm.'],
      images: ['/bad-3.jpg'],
      fallback: ['https://images.unsplash.com/photo-1584622650111-993a426fbf0a?q=80&w=2940&auto=format&fit=crop'],
      reverse: true,
    }
  ];

  return (
    <div className="w-full pt-24 bg-brand-white">
      <SEO 
        title="Leistungen | Maurer & Fliesenleger Kiel" 
        description="Unsere Leistungen: Badsanierung, Fliesenarbeiten, Trockenbau, Estrich und vieles mehr. Ihr Meisterbetrieb in Kiel."
        schema={schema}
      />
      
      {/* Header Section */}
      <section className="py-24 bg-brand-white">
        <div className="container mx-auto px-6 md:px-12">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="max-w-4xl"
          >
            <h1 className="text-5xl md:text-7xl font-heading font-medium mb-8 tracking-tighter">
              Unsere Leistungen
            </h1>
            <p className="text-xl text-gray-600 max-w-2xl leading-relaxed">
              Vielfältiges Handwerk auf höchstem Niveau. Von der kompletten Badsanierung über Trockenbau bis hin zu Kleinstreparaturen.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Services Iteration */}
      <div className="pb-32">
        {services.map((service, index) => (
          <section key={service.id} className={`py-24 ${index % 2 !== 0 ? 'bg-brand-gray' : 'bg-brand-white'}`}>
            <div className="container mx-auto px-6 md:px-12">
              <div className={`flex flex-col lg:flex-row gap-16 items-center ${service.reverse ? 'lg:flex-row-reverse' : ''}`}>
                
                {/* Text Content */}
                <div className="lg:w-1/2">
                  <motion.div
                    initial={{ opacity: 0, x: service.reverse ? 20 : -20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6 }}
                  >
                    <p className="text-sm uppercase tracking-widest text-gray-500 mb-4 font-medium">{service.subtitle}</p>
                    <h2 className="text-4xl md:text-5xl font-heading font-medium mb-6">
                      {service.title}
                    </h2>
                    <p className="text-gray-600 mb-8 leading-relaxed">
                      {service.description}
                    </p>
                    <ul className="space-y-4 mb-10">
                      {service.items.map((item, i) => (
                        <li key={i} className="flex items-center space-x-3 text-lg">
                          <span className="flex-shrink-0 w-6 h-6 flex items-center justify-center rounded-full bg-black text-white">
                            <Check size={14} strokeWidth={3} />
                          </span>
                          <span className="text-gray-800 font-medium">{item}</span>
                        </li>
                      ))}
                    </ul>
                    <Link to="/contact" className="inline-flex items-center space-x-2 text-sm uppercase tracking-wide font-medium hover:text-gray-500 transition-colors group">
                      <span className="border-b border-transparent group-hover:border-gray-500 transition-colors pb-0.5">Projekt anfragen</span>
                      <ArrowRight size={16} className="transform group-hover:translate-x-1 transition-transform" />
                    </Link>
                  </motion.div>
                </div>

                {/* Image Content */}
                <div className="lg:w-1/2 w-full">
                  <motion.div
                    initial={{ opacity: 0, scale: 0.95 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.8 }}
                    className={`relative ${service.images.length > 1 ? 'aspect-square' : 'aspect-[4/3]'} bg-gray-200 overflow-hidden rounded-sm`}
                  >
                    {service.images.length === 1 ? (
                      <img 
                        src={service.images[0]} 
                        onError={(e) => {
                          (e.target as HTMLImageElement).src = service.fallback[0];
                        }}
                        alt={service.title} 
                        className="w-full h-full object-cover hover:scale-105 transition-transform duration-1000"
                        referrerPolicy="no-referrer"
                      />
                    ) : (
                      // Grid for multiple images (e.g. bad-1.jpg and bad-2.jpg)
                      <div className="grid grid-cols-2 grid-rows-2 h-full gap-2">
                        <div className="col-span-2 row-span-1 overflow-hidden h-full">
                           <img 
                            src={service.images[0]} 
                            onError={(e) => {
                               (e.target as HTMLImageElement).src = service.fallback[0];
                            }}
                            alt={`${service.title} 1`} 
                            className="w-full h-full object-cover hover:scale-105 transition-transform duration-1000"
                            referrerPolicy="no-referrer"
                          />
                        </div>
                        <div className="col-span-2 row-span-1 overflow-hidden h-full relative">
                          <img 
                            src={service.images[1]} 
                            onError={(e) => {
                               (e.target as HTMLImageElement).src = service.fallback[0];
                            }}
                            alt={`${service.title} 2`} 
                            className="w-full h-full object-cover hover:scale-105 transition-transform duration-1000 object-center"
                            referrerPolicy="no-referrer"
                          />
                        </div>
                      </div>
                    )}
                  </motion.div>
                </div>

              </div>
            </div>
          </section>
        ))}
      </div>

    </div>
  );
}
