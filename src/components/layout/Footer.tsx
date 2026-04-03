import { useState, FormEvent } from 'react';
import { Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'motion/react';
import { ArrowRight, CheckCircle2 } from 'lucide-react';

export function Footer() {
  const [step, setStep] = useState(1);
  const [formData, setFormData] = useState({
    gewerk: '',
    flaeche: '',
    dringlichkeit: '',
    ort: '',
    name: '',
    email: '',
  });
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleNext = () => setStep((s) => Math.min(s + 1, 4));
  const handlePrev = () => setStep((s) => Math.max(s - 1, 1));

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    // Simulate submission
    setTimeout(() => {
      setIsSubmitted(true);
    }, 800);
  };

  return (
    <footer className="bg-brand-black text-brand-white pt-24 pb-12">
      <div className="container mx-auto px-6 md:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 mb-24">
          {/* Contact Form Section */}
          <div>
            <h2 className="text-4xl md:text-5xl font-heading font-medium mb-6">
              Lassen Sie uns Ihr Projekt besprechen.
            </h2>
            <p className="text-gray-400 mb-12 max-w-md">
              Füllen Sie das kurze Formular aus, um uns erste Details zu Ihrem Bauvorhaben mitzuteilen. Wir melden uns umgehend bei Ihnen.
            </p>

            <div className="bg-white/5 p-8 border border-white/10">
              <AnimatePresence mode="wait">
                {!isSubmitted ? (
                  <motion.form
                    key="form"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    onSubmit={handleSubmit}
                  >
                    {/* Step 1: Gewerk */}
                    {step === 1 && (
                      <motion.div
                        initial={{ opacity: 0, x: 20 }}
                        animate={{ opacity: 1, x: 0 }}
                        exit={{ opacity: 0, x: -20 }}
                      >
                        <h3 className="text-xl font-heading mb-6">Welches Gewerk benötigen Sie?</h3>
                        <div className="space-y-3">
                          {['Maurerarbeiten', 'Fliesenarbeiten', 'Spezialbau / Sanierung', 'Komplettsanierung'].map((option) => (
                            <label
                              key={option}
                              className={`block p-4 border cursor-pointer transition-colors ${
                                formData.gewerk === option
                                  ? 'border-brand-white bg-white/10'
                                  : 'border-white/20 hover:border-white/50'
                              }`}
                            >
                              <input
                                type="radio"
                                name="gewerk"
                                value={option}
                                className="hidden"
                                checked={formData.gewerk === option}
                                onChange={(e) => setFormData({ ...formData, gewerk: e.target.value })}
                              />
                              {option}
                            </label>
                          ))}
                        </div>
                        <button
                          type="button"
                          onClick={handleNext}
                          disabled={!formData.gewerk}
                          className="mt-8 flex items-center space-x-2 text-sm uppercase tracking-wide disabled:opacity-50"
                        >
                          <span>Weiter</span> <ArrowRight size={16} />
                        </button>
                      </motion.div>
                    )}

                    {/* Step 2: Fläche & Ort */}
                    {step === 2 && (
                      <motion.div
                        initial={{ opacity: 0, x: 20 }}
                        animate={{ opacity: 1, x: 0 }}
                        exit={{ opacity: 0, x: -20 }}
                      >
                        <h3 className="text-xl font-heading mb-6">Projektdetails</h3>
                        <div className="space-y-6">
                          <div>
                            <label className="block text-sm text-gray-400 mb-2">Ungefähre Fläche (m²)</label>
                            <input
                              type="text"
                              className="w-full bg-transparent border-b border-white/30 py-2 focus:outline-none focus:border-brand-white transition-colors"
                              value={formData.flaeche}
                              onChange={(e) => setFormData({ ...formData, flaeche: e.target.value })}
                              placeholder="z.B. 150"
                            />
                          </div>
                          <div>
                            <label className="block text-sm text-gray-400 mb-2">Ort (Region Kiel)</label>
                            <input
                              type="text"
                              className="w-full bg-transparent border-b border-white/30 py-2 focus:outline-none focus:border-brand-white transition-colors"
                              value={formData.ort}
                              onChange={(e) => setFormData({ ...formData, ort: e.target.value })}
                              placeholder="z.B. Kiel Mitte"
                            />
                          </div>
                        </div>
                        <div className="mt-8 flex items-center justify-between">
                          <button
                            type="button"
                            onClick={handlePrev}
                            className="text-sm text-gray-400 hover:text-white transition-colors"
                          >
                            Zurück
                          </button>
                          <button
                            type="button"
                            onClick={handleNext}
                            disabled={!formData.flaeche || !formData.ort}
                            className="flex items-center space-x-2 text-sm uppercase tracking-wide disabled:opacity-50"
                          >
                            <span>Weiter</span> <ArrowRight size={16} />
                          </button>
                        </div>
                      </motion.div>
                    )}

                    {/* Step 3: Dringlichkeit */}
                    {step === 3 && (
                      <motion.div
                        initial={{ opacity: 0, x: 20 }}
                        animate={{ opacity: 1, x: 0 }}
                        exit={{ opacity: 0, x: -20 }}
                      >
                        <h3 className="text-xl font-heading mb-6">Wie dringend ist das Projekt?</h3>
                        <div className="space-y-3">
                          {['Sofort (Notfall/Krise)', 'Innerhalb von 1-3 Monaten', 'In 3-6 Monaten', 'Noch in Planung'].map((option) => (
                            <label
                              key={option}
                              className={`block p-4 border cursor-pointer transition-colors ${
                                formData.dringlichkeit === option
                                  ? 'border-brand-white bg-white/10'
                                  : 'border-white/20 hover:border-white/50'
                              }`}
                            >
                              <input
                                type="radio"
                                name="dringlichkeit"
                                value={option}
                                className="hidden"
                                checked={formData.dringlichkeit === option}
                                onChange={(e) => setFormData({ ...formData, dringlichkeit: e.target.value })}
                              />
                              {option}
                            </label>
                          ))}
                        </div>
                        <div className="mt-8 flex items-center justify-between">
                          <button
                            type="button"
                            onClick={handlePrev}
                            className="text-sm text-gray-400 hover:text-white transition-colors"
                          >
                            Zurück
                          </button>
                          <button
                            type="button"
                            onClick={handleNext}
                            disabled={!formData.dringlichkeit}
                            className="flex items-center space-x-2 text-sm uppercase tracking-wide disabled:opacity-50"
                          >
                            <span>Weiter</span> <ArrowRight size={16} />
                          </button>
                        </div>
                      </motion.div>
                    )}

                    {/* Step 4: Kontakt */}
                    {step === 4 && (
                      <motion.div
                        initial={{ opacity: 0, x: 20 }}
                        animate={{ opacity: 1, x: 0 }}
                        exit={{ opacity: 0, x: -20 }}
                      >
                        <h3 className="text-xl font-heading mb-6">Ihre Kontaktdaten</h3>
                        <div className="space-y-6">
                          <div>
                            <label className="block text-sm text-gray-400 mb-2">Name / Unternehmen</label>
                            <input
                              type="text"
                              required
                              className="w-full bg-transparent border-b border-white/30 py-2 focus:outline-none focus:border-brand-white transition-colors"
                              value={formData.name}
                              onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                            />
                          </div>
                          <div>
                            <label className="block text-sm text-gray-400 mb-2">E-Mail Adresse</label>
                            <input
                              type="email"
                              required
                              className="w-full bg-transparent border-b border-white/30 py-2 focus:outline-none focus:border-brand-white transition-colors"
                              value={formData.email}
                              onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                            />
                          </div>
                        </div>
                        <div className="mt-8 flex items-center justify-between">
                          <button
                            type="button"
                            onClick={handlePrev}
                            className="text-sm text-gray-400 hover:text-white transition-colors"
                          >
                            Zurück
                          </button>
                          <button
                            type="submit"
                            disabled={!formData.name || !formData.email}
                            className="bg-brand-white text-brand-black px-6 py-3 text-sm uppercase tracking-wide font-medium hover:bg-gray-200 transition-colors disabled:opacity-50"
                          >
                            Anfrage Senden
                          </button>
                        </div>
                      </motion.div>
                    )}
                  </motion.form>
                ) : (
                  <motion.div
                    key="success"
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    className="text-center py-12"
                  >
                    <CheckCircle2 size={48} className="mx-auto mb-6 text-green-400" />
                    <h3 className="text-2xl font-heading mb-4">Vielen Dank für Ihre Anfrage!</h3>
                    <p className="text-gray-400">
                      Wir haben Ihre Daten erhalten und werden uns in Kürze mit Ihnen in Verbindung setzen.
                    </p>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </div>

          {/* Contact Info & Links */}
          <div className="lg:pl-16 flex flex-col justify-between">
            <div>
              <h3 className="text-2xl font-heading mb-8">Baugeschäft Jasinski</h3>
              <div className="space-y-4 text-gray-400">
                <p>Kiel, Schleswig-Holstein</p>
                <p>E-Mail: kontakt@baugeschaeft-jasinski.de</p>
                <p>Tel: +49 (0) 431 1234567</p>
              </div>
              
              <div className="mt-12">
                <h4 className="text-sm uppercase tracking-wider text-gray-500 mb-4">Rechtliches</h4>
                <div className="space-y-2 text-sm text-gray-400">
                  <p className="mt-4">Wir sind bereit für den Empfang von E-Rechnungen (gemäß gesetzlicher Vorgaben ab 2025/2026).</p>
                </div>
              </div>
            </div>

            <div className="mt-16 pt-8 border-t border-white/10 flex flex-col md:flex-row items-center justify-between text-sm text-gray-500">
              <p>&copy; {new Date().getFullYear()} Baugeschäft Jasinski. Alle Rechte vorbehalten.</p>
              <div className="flex space-x-6 mt-4 md:mt-0">
                <Link to="/impressum" className="hover:text-white transition-colors">Impressum</Link>
                <Link to="/datenschutz" className="hover:text-white transition-colors">Datenschutz</Link>
              </div>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
