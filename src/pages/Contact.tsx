import { useState, FormEvent } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { MessageSquare, X, Send } from 'lucide-react';
import { SEO } from '../components/SEO';

export function Contact() {
  const [isChatOpen, setIsChatOpen] = useState(false);
  const [messages, setMessages] = useState([
    { role: 'assistant', content: 'Guten Tag! Ich bin der digitale Assistent von Baugeschäft Jasinski. Wie kann ich Ihnen helfen? Haben Sie Fragen zu unseren Leistungen?' }
  ]);
  const [input, setInput] = useState('');

  const handleSend = (e: FormEvent) => {
    e.preventDefault();
    if (!input.trim()) return;

    const userMsg = input;
    setMessages(prev => [...prev, { role: 'user', content: userMsg }]);
    setInput('');

    // Simulate AI response
    setTimeout(() => {
      let aiResponse = 'Vielen Dank für Ihre Nachricht. Ein Mitarbeiter wird sich in Kürze bei Ihnen melden.';
      
      if (userMsg.toLowerCase().includes('uksh') || userMsg.toLowerCase().includes('krankenhaus')) {
        aiResponse = 'Wir haben umfangreiche Erfahrung im "Bauen am offenen Herzen", insbesondere durch unsere Rahmenverträge mit der FMSH für das UKSH. Wir arbeiten staubarm und lärmreduziert im laufenden Betrieb.';
      }

      setMessages(prev => [...prev, { role: 'assistant', content: aiResponse }]);
    }, 1000);
  };

  return (
    <div className="w-full pt-24">
      <SEO 
        title="Kontakt | Baugeschäft Jasinski" 
        description="Kontaktieren Sie Baugeschäft Jasinski in Kiel. Wir stehen Ihnen für Ihre Bauvorhaben zur Verfügung."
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
              Kontaktieren Sie Baugeschäft Jasinski in Kiel. Wir stehen Ihnen für Ihre Bauvorhaben zur Verfügung.
            </div>
            <h1 className="text-5xl md:text-7xl font-heading font-medium mb-8 tracking-tighter">
              Kontakt
            </h1>
            <p className="text-xl text-gray-600 max-w-2xl leading-relaxed">
              Wir freuen uns darauf, von Ihrem Projekt zu hören. Nutzen Sie das Formular am Ende der Seite oder kontaktieren Sie uns direkt.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Contact Info & Chatbot Placeholder */}
      <section className="py-24 bg-brand-gray">
        <div className="container mx-auto px-6 md:px-12">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
            
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              <h2 className="text-3xl font-heading font-medium mb-8">Direkter Kontakt</h2>
              <div className="space-y-6 text-lg text-gray-600">
                <div>
                  <p className="font-medium text-brand-black">Adresse</p>
                  <p>Baugeschäft Jasinski</p>
                  <p>Musterstraße 123</p>
                  <p>24105 Kiel</p>
                </div>
                <div>
                  <p className="font-medium text-brand-black">Kommunikation</p>
                  <p>Tel: +49 (0) 431 1234567</p>
                  <p>E-Mail: kontakt@baugeschaeft-jasinski.de</p>
                </div>
                <div>
                  <p className="font-medium text-brand-black">Bürozeiten</p>
                  <p>Mo - Do: 07:00 - 16:00 Uhr</p>
                  <p>Fr: 07:00 - 13:00 Uhr</p>
                </div>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="bg-brand-white p-8 border border-gray-200 shadow-sm flex flex-col items-center justify-center text-center relative overflow-hidden"
            >
              <AnimatePresence mode="wait">
                {!isChatOpen ? (
                  <motion.div
                    key="prompt"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    className="flex flex-col items-center"
                  >
                    <MessageSquare size={48} className="text-gray-300 mb-6" />
                    <h3 className="text-2xl font-heading font-medium mb-4">Haben Sie Fragen?</h3>
                    <p className="text-gray-600 mb-8 max-w-sm">
                      Unser digitaler Assistent beantwortet gerne Ihre häufigsten Fragen.
                    </p>
                    <button 
                      onClick={() => setIsChatOpen(true)}
                      className="bg-brand-black text-brand-white px-8 py-4 text-sm uppercase tracking-wide font-medium hover:bg-gray-800 transition-colors"
                    >
                      Chat starten
                    </button>
                  </motion.div>
                ) : (
                  <motion.div
                    key="chat"
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: 20 }}
                    className="w-full h-[400px] flex flex-col text-left"
                  >
                    <div className="flex justify-between items-center mb-4 border-b pb-4">
                      <h3 className="font-heading font-medium">Digitaler Assistent</h3>
                      <button onClick={() => setIsChatOpen(false)} className="text-gray-400 hover:text-brand-black">
                        <X size={20} />
                      </button>
                    </div>
                    
                    <div className="flex-grow overflow-y-auto mb-4 space-y-4 pr-2">
                      {messages.map((msg, i) => (
                        <div key={i} className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}>
                          <div className={`max-w-[80%] p-3 rounded-sm ${msg.role === 'user' ? 'bg-brand-black text-brand-white' : 'bg-gray-100 text-gray-800'}`}>
                            <p className="text-sm">{msg.content}</p>
                          </div>
                        </div>
                      ))}
                    </div>

                    <form onSubmit={handleSend} className="flex gap-2">
                      <input
                        type="text"
                        value={input}
                        onChange={(e) => setInput(e.target.value)}
                        placeholder="Ihre Nachricht..."
                        className="flex-grow border border-gray-300 px-4 py-2 text-sm focus:outline-none focus:border-brand-black"
                      />
                      <button type="submit" className="bg-brand-black text-brand-white px-4 py-2 hover:bg-gray-800">
                        <Send size={16} />
                      </button>
                    </form>
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.div>

          </div>
        </div>
      </section>
    </div>
  );
}
