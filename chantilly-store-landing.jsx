
import React, { useState, useEffect, useRef } from 'react';
import { motion, useScroll, useTransform, useSpring, useMotionValue, animate } from 'framer-motion';

/**
 * CHANTILLY STORE - LUXURY LANDING
 * Palette: 
 * BG: #FDFBF7 (Soft Creamy White)
 * Accent: #F0D9E0 (Soothing Blush Pink)
 * Text: #4A403A (Warm Dark Taupe)
 */

// --- Components ---

const FloatingOrb = ({ color, size, position, duration }) => (
  <motion.div
    animate={{
      x: [0, 50, -50, 0],
      y: [0, -80, 80, 0],
      scale: [1, 1.2, 0.8, 1],
    }}
    transition={{
      duration,
      repeat: Infinity,
      ease: "linear",
    }}
    style={{
      position: 'absolute',
      width: size,
      height: size,
      borderRadius: '50%',
      backgroundColor: color,
      filter: 'blur(80px)',
      opacity: 0.6,
      zIndex: -1,
      left: position.x,
      top: position.y,
    }}
  />
);

const TiltCard = ({ image, title }) => {
  const x = useMotionValue(0);
  const y = useMotionValue(0);

  const mouseX = useSpring(x, { stiffness: 150, damping: 20 });
  const mouseY = useSpring(y, { stiffness: 150, damping: 20 });

  function handleMouseMove(e) {
    const rect = e.currentTarget.getBoundingClientRect();
    const centerX = rect.left + rect.width / 2;
    const centerY = rect.top + rect.height / 2;
    x.set((e.clientX - centerX) / 15);
    y.set((e.clientY - centerY) / 15);
  }

  function handleMouseLeave() {
    x.set(0);
    y.set(0);
  }

  return (
    <motion.div
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      style={{
        rotateY: mouseX,
        rotateX: useTransform(mouseY, (v) => -v),
        transformStyle: 'preserve-3d',
      }}
      className="relative group cursor-pointer rounded-3xl overflow-hidden transition-all duration-500 ease-out shadow-sm hover:shadow-pink-200/50"
    >
      <div className="absolute inset-0 bg-[#F0D9E0] opacity-0 group-hover:opacity-20 blur-xl transition-opacity duration-500" />
      <img 
        src={image} 
        alt={title} 
        className="w-full h-full object-cover aspect-[3/4] transition-transform duration-700 group-hover:scale-110" 
      />
      <div className="absolute inset-0 bg-gradient-to-t from-[#4A403A]/40 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 flex items-end p-6">
        <p className="text-white font-serif italic text-lg">{title}</p>
      </div>
    </motion.div>
  );
};

const App = () => {
  const { scrollYProgress } = useScroll();
  const yText = useTransform(scrollYProgress, [0, 0.2], [0, -100]);
  const opacityHero = useTransform(scrollYProgress, [0, 0.2], [1, 0]);

  return (
    <div className="min-h-screen w-full overflow-x-hidden selection:bg-[#F0D9E0] selection:text-[#4A403A]" 
         style={{ backgroundColor: '#FDFBF7', color: '#4A403A', fontFamily: 'ui-sans-serif, system-ui' }}>
      
      {/* Global Typography Injection */}
      <style>
        {`
          @import url('https://fonts.googleapis.com/css2?family=Playfair+Display:ital,wght@0,400;0,500;1,400&family=Quicksand:wght@300;400;500&display=swap');
          .font-serif { font-family: 'Playfair Display', serif; }
          .font-sans { font-family: 'Quicksand', sans-serif; }
          .glass {
            background: rgba(255, 255, 255, 0.4);
            backdrop-filter: blur(12px);
            border: 1px solid rgba(255, 255, 255, 0.7);
            box-shadow: 0 8px 32px 0 rgba(240, 217, 224, 0.5);
          }
        `}
      </style>

      {/* 3D Ambient Background */}
      <div className="fixed inset-0 pointer-events-none">
        <FloatingOrb color="#F0D9E0" size="40vw" position={{ x: '-10%', y: '10%' }} duration={20} />
        <FloatingOrb color="#F0D9E0" size="30vw" position={{ x: '60%', y: '50%' }} duration={25} />
        <FloatingOrb color="#FDFBF7" size="50vw" position={{ x: '30%', y: '20%' }} duration={18} />
      </div>

      {/* Hero Section */}
      <section className="relative h-screen w-full flex items-center justify-center overflow-hidden">
        <motion.div 
          style={{ y: yText, opacity: opacityHero }}
          className="text-center z-10 px-4"
        >
          <motion.h1 
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1.5, ease: [0.22, 1, 0.36, 1] }}
            className="text-[clamp(4rem,15vw,12rem)] font-serif leading-none tracking-tighter mb-8"
          >
            Chantilly
          </motion.h1>

          <motion.div 
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.6, duration: 1.2, ease: "easeOut" }}
            className="glass max-w-md mx-auto p-8 rounded-[2rem] text-center"
          >
            <p className="font-sans text-lg mb-6 font-light italic opacity-80">
              Modern Women's Fashion in Setúbal
            </p>
            <motion.button 
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="px-8 py-3 bg-[#F0D9E0] text-[#4A403A] rounded-full font-sans font-medium transition-colors hover:bg-[#e2c4cd] shadow-sm"
            >
              Discover Our World
            </motion.button>
          </motion.div>
        </motion.div>
      </section>

      {/* Lookbook Section */}
      <section className="relative py-32 px-6 max-w-7xl mx-auto">
        <motion.div 
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 1 }}
          className="text-center mb-20"
        >
          <h2 className="text-4xl font-serif italic mb-4">The Lookbook</h2>
          <p className="font-sans opacity-60 uppercase tracking-widest text-xs">Curated aesthetics for the modern soul</p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <TiltCard image="https://images.unsplash.com/photo-1539109210-9470569b8277?auto=format&fit=crop&w=600&q=80" title="Summer Breeze" />
          <div className="md:col-span-1 space-y-8">
             <TiltCard image="https://images.unsplash.com/photo-1496747615629-6a087ff564cd?auto=format&fit=crop&w=600&q=80" title="Quiet Luxury" />
             <TiltCard image="https://images.unsplash.com/photo-1515886658621-a29967785442?auto=format&fit=crop&w=600&q=80" title="Pastel Dreams" />
          </div>
          <div className="space-y-8">
             <TiltCard image="https://images.unsplash.com/photo-143438967766t-df8703843b85?auto=format&fit=crop&w=600&q=80" title="Urban Chic" />
             <TiltCard image="https://images.unsplash.com/photo-1509631179647-01771b67973c?auto=format&fit=crop&w=600&q=80" title="Softness" />
          </div>
        </div>
      </section>

      {/* Experience Section */}
      <section className="relative py-40 overflow-hidden">
        <div className="max-w-6xl mx-auto px-6 grid grid-cols-1 md:grid-cols-2 gap-20 items-center">
          <motion.div 
            initial={{ x: -100, opacity: 0 }}
            whileInView={{ x: 0, opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 1, ease: "easeOut" }}
            className="relative"
          >
            <div className="aspect-square bg-[#F0D9E0] rounded-full blur-3xl absolute -inset-10 opacity-40 animate-pulse" />
            <img 
              src="https://images.unsplash.com/photo-1441984965557-b397d70f38fb?auto=format&fit=crop&w=800&q=80" 
              className="relative rounded-[3rem] shadow-2xl z-10 grayscale hover:grayscale-0 transition-all duration-1000"
              alt="Boutique Interior"
            />
          </motion.div>

          <motion.div 
            initial={{ x: 100, opacity: 0 }}
            whileInView={{ x: 0, opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 1, ease: "easeOut" }}
            className="text-left space-y-6"
          >
            <h3 className="text-5xl font-serif leading-tight">
              More than just clothes. <br />
              <span className="italic opacity-70">A curated experience for the modern woman.</span>
            </h3>
            <p className="font-sans text-lg opacity-60 leading-relaxed max-w-md">
              Step into a world where softness meets sophistication. Every piece in our collection is chosen to celebrate your individuality and elegance.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Location & Connect */}
      <section className="relative py-32 flex items-center justify-center px-6">
        <motion.div 
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 1 }}
          className="glass max-w-2xl w-full p-12 rounded-[3rem] text-center relative overflow-hidden"
        >
          {/* Decorative soft glow */}
          <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-[#F0D9E0] to-transparent" />
          
          <h4 className="text-3xl font-serif mb-8">Visit the Sanctuary</h4>
          
          <div className="space-y-4 mb-12">
            <p className="font-serif text-xl">Chantilly Store</p>
            <p className="font-sans opacity-60">
              Av. Luísa Todi 225 R/C, <br />
              2900-462 Setúbal, Portugal
            </p>
          </div>

          <motion.a 
            href="https://www.instagram.com/chantillystoreofc/" 
            target="_blank" 
            rel="noopener noreferrer"
            whileHover={{ scale: 1.05 }}
            className="relative inline-flex items-center justify-center px-10 py-4 bg-[#F0D9E0] text-[#4A403A] rounded-full font-sans font-medium transition-all group"
          >
            {/* Pulse Animation Effect */}
            <span className="absolute inset-0 rounded-full bg-[#F0D9E0] animate-ping opacity-40" />
            <span className="relative">Follow us on Instagram @chantillystoreofc</span>
          </motion.a>
        </motion.div>
      </section>

      <footer className="py-10 text-center font-sans text-xs opacity-40">
        © {new Date().getFullYear()} Chantilly Store. All Rights Reserved.
      </footer>
    </div>
  );
};

export default App;
