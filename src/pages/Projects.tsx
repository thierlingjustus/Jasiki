import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ArrowLeft, ArrowRight } from 'lucide-react';
import { SEO } from '../components/SEO';

const projects = [
  {
    id: 1,
    title: 'KÜCHEN & ESSBEREICHE',
    image: '/kitchen.jpg', // Ersetze dies durch das tatsächliche Bild (Bild 4 aus dem Chat)
    fallback: 'https://images.unsplash.com/photo-1556910103-1c02745aae4d?q=80&w=2940&auto=format&fit=crop',
  },
  {
    id: 2,
    title: 'BÄDER & SANITÄR',
    image: '/bathroom.jpg', // Ersetze dies durch das tatsächliche Bild (Bild 5 aus dem Chat)
    fallback: 'https://images.unsplash.com/photo-1584622650111-993a426fbf0a?q=80&w=2940&auto=format&fit=crop',
  }
];

export function Projects() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [direction, setDirection] = useState(1);

  const nextSlide = () => {
    setDirection(1);
    setCurrentIndex((prevIndex) => (prevIndex + 1) % projects.length);
  };

  const prevSlide = () => {
    setDirection(-1);
    setCurrentIndex((prevIndex) => (prevIndex - 1 + projects.length) % projects.length);
  };

  const variants = {
    enter: (direction: number) => ({
      x: direction > 0 ? 1000 : -1000,
      opacity: 0
    }),
    center: {
      z: 1,
      x: 0,
      opacity: 1
    },
    exit: (direction: number) => ({
      z: 0,
      x: direction < 0 ? 1000 : -1000,
      opacity: 0
    })
  };

  return (
    <div className="w-full h-screen relative bg-brand-white flex flex-col pt-[80px]">
      <SEO 
        title="Projekte" 
        description="Entdecken Sie unsere Referenzprojekte: Küchen, Bäder und weitere Ausbauten."
      />

      <div className="flex-1 relative overflow-hidden group">
        <AnimatePresence initial={false} custom={direction}>
          <motion.div
            key={currentIndex}
            custom={direction}
            variants={variants}
            initial="enter"
            animate="center"
            exit="exit"
            transition={{
              x: { type: "spring", stiffness: 300, damping: 30 },
              opacity: { duration: 0.2 }
            }}
            drag="x"
            dragConstraints={{ left: 0, right: 0 }}
            dragElastic={1}
            onDragEnd={(e, { offset, velocity }) => {
              const swipe = offset.x;
              const swipePower = Math.abs(offset.x) * velocity.x;

              if (swipe < -50 || swipePower < -50000) {
                nextSlide();
              } else if (swipe > 50 || swipePower > 50000) {
                prevSlide();
              }
            }}
            className="absolute inset-0 w-full h-full cursor-grab active:cursor-grabbing"
          >
            {/* Background Image */}
            <div className="absolute inset-0">
               <img
                src={projects[currentIndex].image}
                onError={(e) => {
                  // Fallback falls die Bilder noch nicht im public Ordner sind
                  (e.target as HTMLImageElement).src = projects[currentIndex].fallback;
                }}
                alt={projects[currentIndex].title}
                className="w-full h-full object-cover"
              />
              {/* Dark Overlay for better text readability */}
              <div className="absolute inset-0 bg-black/20 hover:bg-black/40 transition-colors duration-700"></div>
            </div>

            {/* Centered Title */}
            <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
              <h1 className="text-4xl sm:text-6xl md:text-8xl lg:text-[10rem] font-bold text-white text-center tracking-tighter uppercase px-4 drop-shadow-2xl font-heading scale-y-110">
                {projects[currentIndex].title}
              </h1>
            </div>
          </motion.div>
        </AnimatePresence>

        {/* Navigation Controls (Bottom Left) */}
        <div className="absolute bottom-8 left-6 md:bottom-12 md:left-12 flex items-center gap-0 z-10">
          <button 
            onClick={prevSlide}
            className="w-14 h-14 md:w-16 md:h-16 flex items-center justify-center border border-white/50 text-white backdrop-blur-md hover:bg-white hover:text-black transition-all cursor-pointer"
            aria-label="Vorheriges Projekt"
          >
            <ArrowLeft size={24} strokeWidth={1.5} />
          </button>
          <button 
            onClick={nextSlide}
            className="w-14 h-14 md:w-16 md:h-16 flex items-center justify-center border border-white/50 text-white backdrop-blur-md hover:bg-white hover:text-black transition-all cursor-pointer border-l-0"
            aria-label="Nächstes Projekt"
          >
            <ArrowRight size={24} strokeWidth={1.5} />
          </button>
        </div>
        
        {/* Swipe Hint (Bottom Right) */}
        <div className="absolute bottom-8 right-6 md:bottom-12 md:right-12 z-10 text-white flex flex-col items-end">
          <div className="max-w-xs text-right">
            <p className="text-sm md:text-base font-light tracking-wide text-white/90">
              Klicken Sie auf die Pfeile, um durch unsere Referenzprojekte zu navigieren.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
