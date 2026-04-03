import { motion } from 'motion/react';
import { SEO } from '../components/SEO';
import { Clock } from 'lucide-react';

export function Hours() {
  return (
    <div className="w-full pt-24 min-h-screen bg-brand-white">
      <SEO 
        title="Öffnungszeiten | Baugeschäft Jasinski" 
        description="Unsere Öffnungszeiten. Sie erreichen uns Werktags vor Ort oder telefonisch."
      />
      <section className="py-24">
        <div className="container mx-auto px-6 md:px-12 max-w-4xl">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-center mb-16"
          >
            <h1 className="text-5xl md:text-7xl font-heading font-medium mb-8 tracking-tighter">
              Öffnungszeiten
            </h1>
            <p className="text-xl text-gray-600 leading-relaxed">
              Sie erreichen uns Werktags vor Ort oder telefonisch.
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="bg-white p-8 md:p-12 rounded-3xl shadow-xl border border-gray-100 max-w-2xl mx-auto"
          >
            <div className="flex justify-center mb-8">
              <div className="w-16 h-16 bg-gray-100 rounded-full flex items-center justify-center text-brand-black">
                <Clock size={32} />
              </div>
            </div>
            <ul className="space-y-4 text-lg text-gray-700">
              <li className="flex justify-between items-center border-b border-gray-100 pb-4">
                <span className="font-medium">Montag</span>
                <span>7 – 16 Uhr</span>
              </li>
              <li className="flex justify-between items-center border-b border-gray-100 pb-4">
                <span className="font-medium">Dienstag</span>
                <span>7 – 16 Uhr</span>
              </li>
              <li className="flex justify-between items-center border-b border-gray-100 pb-4">
                <span className="font-medium">Mittwoch</span>
                <span>7 – 16 Uhr</span>
              </li>
              <li className="flex justify-between items-center border-b border-gray-100 pb-4">
                <span className="font-medium">Donnerstag</span>
                <span>7 – 16 Uhr</span>
              </li>
              <li className="flex justify-between items-center pt-2">
                <span className="font-medium">Freitag</span>
                <span>7 – 16 Uhr</span>
              </li>
            </ul>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
