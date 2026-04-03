import { motion } from 'motion/react';
import { SEO } from '../components/SEO';

export function About() {
  return (
    <div className="w-full pt-24">
      <SEO 
        title="Über uns | Tradition trifft Innovation" 
        description="Baugeschäft Jasinski ist ein traditionsreicher Meisterbetrieb in Kiel, der sich auf innovative und schwer umsetzbare Bauvorhaben spezialisiert hat."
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
            <div className="sr-only">
              Über Baugeschäft Jasinski: Wir sind ein traditionsreicher Meisterbetrieb in Kiel, der sich auf innovative und schwer umsetzbare Bauvorhaben spezialisiert hat.
            </div>
            <h1 className="text-5xl md:text-7xl font-heading font-medium mb-8 tracking-tighter">
              Tradition trifft <br />
              <span className="text-gray-400">Innovation.</span>
            </h1>
            <p className="text-xl text-gray-600 max-w-2xl leading-relaxed">
              Seit unserer Gründung stehen wir für handwerkliche Exzellenz. Wir haben uns kontinuierlich weiterentwickelt, um den komplexesten Anforderungen der modernen Bauwirtschaft gerecht zu werden.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Content Section */}
      <section className="py-24 bg-brand-gray">
        <div className="container mx-auto px-6 md:px-12">
          <div className="flex flex-col lg:flex-row gap-16 items-start">
            <div className="lg:w-1/2">
              <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8 }}
                className="aspect-[3/4] bg-gray-200 overflow-hidden sticky top-32"
              >
                <img 
                  src="https://images.unsplash.com/photo-1504307651254-35680f356dfd?q=80&w=2940&auto=format&fit=crop" 
                  alt="Handwerk Tradition" 
                  className="w-full h-full object-cover"
                  referrerPolicy="no-referrer"
                />
              </motion.div>
            </div>
            
            <div className="lg:w-1/2 space-y-16">
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6 }}
              >
                <h2 className="text-3xl font-heading font-medium mb-6">Unsere Philosophie</h2>
                <p className="text-gray-600 leading-relaxed mb-6">
                  Wir glauben daran, dass wahre Qualität aus der perfekten Balance zwischen bewährtem Handwerkswissen und dem Mut zu neuen, innovativen Wegen entsteht. Als Meisterbetrieb im Maurer- und Fliesenlegerhandwerk sind wir stolz auf unsere Wurzeln, blicken aber stets nach vorne.
                </p>
                <p className="text-gray-600 leading-relaxed">
                  Unsere Spezialisierung auf "schwer umsetzbare Bauvorhaben" ist kein Zufall, sondern das Ergebnis unserer Leidenschaft für Herausforderungen. Wir wachsen mit jedem Projekt, das andere für unmöglich halten.
                </p>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6 }}
              >
                <h2 className="text-3xl font-heading font-medium mb-6">Die Nische: Bauen am offenen Herzen</h2>
                <p className="text-gray-600 leading-relaxed mb-6">
                  Unsere Arbeit in sensiblen medizinischen Bereichen, insbesondere für das Universitätsklinikum Schleswig-Holstein (UKSH), erfordert mehr als nur handwerkliches Geschick. Sie erfordert absolute Zuverlässigkeit, chirurgische Präzision und ein tiefes Verständnis für die Abläufe unserer Kunden.
                </p>
                <p className="text-gray-600 leading-relaxed">
                  Wir arbeiten staubarm, lärmreduziert und integrieren uns nahtlos in den laufenden Betrieb. Das ist unser Versprechen an unsere Partner.
                </p>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6 }}
              >
                <h2 className="text-3xl font-heading font-medium mb-6">Ein starkes Netzwerk</h2>
                <p className="text-gray-600 leading-relaxed">
                  Erfolg ist selten das Werk eines Einzelnen. Wir sind stolz auf unsere engen Partnerschaften, wie die Zusammenarbeit mit der FMSH und der Baugenossenschaft Kiel-WIK eG. Gemeinsam realisieren wir Projekte, die Bestand haben.
                </p>
              </motion.div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
