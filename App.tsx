import { useState, useRef, Suspense } from "react";
import { motion, AnimatePresence, useScroll, useTransform } from "framer-motion";
import { 
  Heart, 
  Sparkles, 
  Utensils, 
  Film, 
  Plane, 
  Home, 
  HandHeart
} from "lucide-react";
import { Canvas, useFrame } from "@react-three/fiber";
import { Float, MeshDistortMaterial, Sphere, PerspectiveCamera, OrbitControls } from "@react-three/drei";
import confetti from "canvas-confetti";
import * as THREE from "three";

// --- 3D Components ---
function AnimatedHeart3D({ color = "#ff4d4d", scale = 1.5 }) {
  const mesh = useRef<THREE.Mesh>(null!);
  
  // Create a heart shape
  const heartShape = new THREE.Shape();
  heartShape.moveTo(0, 0);
  heartShape.bezierCurveTo(0, 0, -0.5, 1, -1.5, 1);
  heartShape.bezierCurveTo(-3, 1, -3, -1.5, -3, -1.5);
  heartShape.bezierCurveTo(-3, -3, -1.5, -4.5, 0, -6);
  heartShape.bezierCurveTo(1.5, -4.5, 3, -3, 3, -1.5);
  heartShape.bezierCurveTo(3, -1.5, 3, 1, 1.5, 1);
  heartShape.bezierCurveTo(0.5, 1, 0, 0, 0, 0);

  const extrudeSettings = {
    depth: 1,
    bevelEnabled: true,
    bevelSegments: 2,
    steps: 2,
    bevelSize: 0.5,
    bevelThickness: 0.5,
  };

  useFrame((state) => {
    mesh.current.rotation.y = state.clock.getElapsedTime() * 0.5;
    mesh.current.rotation.x = Math.sin(state.clock.getElapsedTime()) * 0.1;
  });

  return (
    <Float speed={2} rotationIntensity={1} floatIntensity={2}>
      <mesh ref={mesh} scale={scale * 0.2} rotation={[Math.PI, 0, 0]} position={[0, 0.5, 0]}>
        <extrudeGeometry args={[heartShape, extrudeSettings]} />
        <MeshDistortMaterial
          color={color}
          speed={2}
          distort={0.2}
          roughness={0.1}
          metalness={0.9}
        />
      </mesh>
    </Float>
  );
}

const BackgroundStars = () => {
  const stars = Array.from({ length: 50 }).map((_, i) => ({
    id: i,
    size: Math.random() * 2 + 1,
    left: Math.random() * 100,
    top: Math.random() * 100,
    duration: 2 + Math.random() * 3,
  }));

  return (
    <div className="fixed inset-0 pointer-events-none overflow-hidden z-0">
      {stars.map((star) => (
        <motion.div
          key={star.id}
          initial={{ opacity: 0.1 }}
          animate={{ opacity: [0.1, 0.6, 0.1] }}
          transition={{ duration: star.duration, repeat: Infinity }}
          className="absolute rounded-full bg-white shadow-[0_0_10px_white]"
          style={{
            width: star.size,
            height: star.size,
            left: `${star.left}%`,
            top: `${star.top}%`,
          }}
        />
      ))}
    </div>
  );
};

// --- Content Sections ---
const HeroSection = () => (
  <section className="h-screen flex flex-col items-center justify-center relative px-6 text-center">
    <motion.div
      initial={{ opacity: 0, scale: 0.8, y: 20 }}
      animate={{ opacity: 1, scale: 1, y: 0 }}
      transition={{ duration: 1.5, ease: "easeOut" }}
      className="z-10"
    >
      <motion.div 
        initial={{ opacity: 0, y: -10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.5 }}
        className="mb-6 inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-rose-500/30 bg-rose-500/10 text-rose-300 text-sm font-medium tracking-widest uppercase shadow-[0_0_15px_rgba(244,63,94,0.2)]"
      >
        <Sparkles size={14} className="text-rose-400" />
        Hardyesh to Denisa
      </motion.div>
      <h1 className="font-serif text-6xl md:text-9xl font-bold mb-6 text-glow leading-tight select-none">
        Our <br />
        <span className="text-transparent bg-clip-text bg-gradient-to-r from-rose-300 via-rose-500 to-red-600 font-handwriting italic py-2">
          Forever
        </span>
      </h1>
      <p className="text-rose-100/60 text-lg md:text-2xl max-w-2xl mx-auto leading-relaxed font-light tracking-wide">
        I don't just want a Valentine. <br className="hidden md:block" />
        I want a lifetime of messy mornings, shared chores, <br className="hidden md:block" />
        grand travels, and quiet, soulful nights with you.
      </p>
    </motion.div>
    
    <div className="absolute inset-0 z-0 opacity-70">
      <Canvas>
        <PerspectiveCamera makeDefault position={[0, 0, 5]} />
        <ambientLight intensity={0.7} />
        <pointLight position={[10, 10, 10]} intensity={1.5} />
        <Suspense fallback={null}>
          <AnimatedHeart3D scale={1.8} />
        </Suspense>
      </Canvas>
    </div>

    <motion.div 
      initial={{ opacity: 0 }}
      animate={{ opacity: [0, 1, 0] }}
      transition={{ duration: 2, repeat: Infinity }}
      className="absolute bottom-10 flex flex-col items-center text-rose-400/50"
    >
      <span className="text-[10px] uppercase tracking-[0.4em] mb-4 font-bold">Swipe to Begin Our Story</span>
      <div className="w-[1px] h-16 bg-gradient-to-b from-rose-500/0 via-rose-500 to-rose-500/0" />
    </motion.div>
  </section>
);

const DailyLifeSection = () => {
  const { scrollYProgress } = useScroll();
  const y1 = useTransform(scrollYProgress, [0, 1], [0, -200]);
  const y2 = useTransform(scrollYProgress, [0, 1], [0, 200]);

  const cards = [
    {
      icon: <Utensils className="text-rose-400" />,
      title: "Making Food",
      desc: "From complex recipes to 2 AM snacks, I want to cook up a life of flavor with you.",
      color: "bg-rose-500/10",
      emoji: "🍳"
    },
    {
      icon: <Home className="text-blue-400" />,
      title: "Washing Dishes",
      desc: "The music loud, the soap bubbles flying—even chores are a dance with you.",
      color: "bg-blue-500/10",
      emoji: "🧼"
    },
    {
      icon: <Film className="text-purple-400" />,
      title: "Watching Movies",
      desc: "Losing ourselves in stories, but knowing our own is the best one ever told.",
      color: "bg-purple-500/10",
      emoji: "🍿"
    },
    {
      icon: <Plane className="text-teal-400" />,
      title: "Grand Travels",
      desc: "New maps, old souls. Every destination is better because you're there.",
      color: "bg-teal-500/10",
      emoji: "🏔️"
    }
  ];

  return (
    <section className="min-h-screen py-32 px-6 flex flex-col items-center justify-center relative overflow-hidden">
      <motion.div 
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        className="text-center mb-20 z-10"
      >
        <span className="text-rose-400 font-bold tracking-[0.3em] uppercase text-xs mb-4 block">The Everyday Magic</span>
        <h2 className="text-5xl md:text-7xl font-serif font-bold mb-6 text-glow">Life Together</h2>
        <p className="text-rose-200/50 max-w-lg mx-auto text-lg">It's not just about the big days. It's about the beauty in every mundane task we share.</p>
      </motion.div>
      
      <div className="max-w-5xl w-full grid md:grid-cols-2 gap-10 relative z-10">
        {cards.map((card, idx) => (
          <motion.div
            key={idx}
            style={{ y: idx % 2 === 0 ? y1 : y2 }}
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            whileHover={{ y: idx % 2 === 0 ? -10 : 10, scale: 1.02 }}
            className={`p-10 rounded-[3rem] glass border-rose-500/10 flex flex-col items-start gap-6 hover:border-rose-500/40 transition-all duration-500 relative overflow-hidden group`}
          >
            <div className="absolute -top-4 -right-4 text-7xl opacity-5 group-hover:opacity-20 group-hover:scale-150 transition-all duration-1000 pointer-events-none rotate-12">
              {card.emoji}
            </div>
            <div className={`p-5 rounded-[1.5rem] ${card.color} group-hover:scale-110 transition-transform duration-500 shadow-xl shadow-rose-900/20`}>
              {card.icon}
            </div>
            <div>
              <h3 className="text-3xl font-bold font-serif mb-3 text-white group-hover:text-rose-300 transition-colors">{card.title}</h3>
              <p className="text-rose-100/60 leading-relaxed text-lg">{card.desc}</p>
            </div>
          </motion.div>
        ))}
      </div>
      
      {/* Decorative Blobs */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full h-full opacity-30 pointer-events-none z-0">
         <motion.div 
           animate={{ 
             scale: [1, 1.2, 1],
             rotate: [0, 90, 0]
           }}
           transition={{ duration: 20, repeat: Infinity }}
           className="absolute top-0 left-0 w-[500px] h-[500px] bg-rose-900 rounded-full blur-[180px]" 
         />
         <motion.div 
           animate={{ 
            scale: [1.2, 1, 1.2],
            rotate: [90, 0, 90]
          }}
          transition={{ duration: 20, repeat: Infinity }}
           className="absolute bottom-0 right-0 w-[500px] h-[500px] bg-red-900 rounded-full blur-[180px]" 
         />
      </div>
    </section>
  );
};

const IntimateSection = () => {
  const [touchCount, setTouchCount] = useState(0);

  const handleTouch = () => {
    setTouchCount(prev => prev + 1);
    confetti({
      particleCount: 40,
      startVelocity: 30,
      spread: 360,
      origin: { x: Math.random(), y: Math.random() },
      colors: ['#fb7185', '#e11d48', '#ffffff'],
      shapes: ['circle'],
      scalar: 0.7
    });
  };

  return (
    <section className="min-h-screen relative flex flex-col items-center justify-center px-6 overflow-hidden py-24">
      <div className="max-w-3xl text-center z-10 space-y-10">
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          className="inline-block p-4 bg-rose-500/10 rounded-full text-rose-400 mb-4 border border-rose-500/20"
        >
          <HandHeart size={40} className="heart-animation" />
        </motion.div>
        
        <motion.h2 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          className="text-5xl md:text-7xl font-serif font-bold italic text-glow"
        >
          Sensational <br /> <span className="text-rose-400">Connection</span>
        </motion.h2>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="text-rose-100/70 text-lg md:text-xl leading-relaxed font-light"
        >
          I imagine the warmth of your embrace after a long day. 
          The sensational feeling of your hand in mine as we walk through life. 
          The playful kisses while we cook, and the quiet moments before we sleep. 
          Every touch with you is a spark that lights up my soul.
        </motion.p>

        <motion.button
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          onClick={handleTouch}
          className="glass px-8 py-4 rounded-full border-rose-500/30 text-rose-300 font-medium flex items-center gap-3 mx-auto hover:bg-rose-500/20 transition-all"
        >
          <Sparkles size={20} />
          Tap for a virtual kiss ({touchCount})
        </motion.button>
      </div>

      <div className="absolute inset-0 opacity-40 z-0 pointer-events-none">
         <Canvas>
            <Float speed={3} rotationIntensity={1.5} floatIntensity={3}>
              <Sphere args={[1.5, 64, 64]}>
                <MeshDistortMaterial
                  color="#be123c"
                  speed={3}
                  distort={0.5}
                  roughness={0.2}
                  metalness={0.8}
                />
              </Sphere>
            </Float>
            <ambientLight intensity={0.5} />
            <pointLight position={[10, 10, 10]} />
         </Canvas>
      </div>
    </section>
  );
};

const TheProposal = () => {
  const [hasProposed, setHasProposed] = useState(false);
  const [noButtonStyle, setNoButtonStyle] = useState({});

  const handleYes = () => {
    setHasProposed(true);
    confetti({
      particleCount: 200,
      spread: 100,
      origin: { y: 0.6 },
      colors: ['#ff4d4d', '#ffffff', '#ff8585', '#ffd700'],
      scalar: 1.5
    });
    
    // Multiple bursts for extra sensation
    setTimeout(() => {
      confetti({
        particleCount: 100,
        angle: 60,
        spread: 55,
        origin: { x: 0 },
        colors: ['#ff4d4d', '#ffd700']
      });
      confetti({
        particleCount: 100,
        angle: 120,
        spread: 55,
        origin: { x: 1 },
        colors: ['#ff4d4d', '#ffd700']
      });
    }, 400);
  };

  const moveNoButton = () => {
    const x = Math.random() * 300 - 150;
    const y = Math.random() * 300 - 150;
    setNoButtonStyle({ 
      position: 'relative' as const,
      transform: `translate(${x}px, ${y}px)`,
      transition: 'transform 0.2s ease-out'
    });
  };

  return (
    <section className="min-h-screen flex flex-col items-center justify-center px-6 relative py-32 overflow-hidden">
      <AnimatePresence mode="wait">
        {!hasProposed ? (
          <motion.div
            key="question"
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 1.1, filter: "blur(10px)" }}
            className="text-center space-y-12 max-w-2xl glass p-10 md:p-16 rounded-[4rem] border-rose-500/20 shadow-[0_20px_60px_rgba(0,0,0,0.5)] relative z-10"
          >
            <div className="inline-block p-6 bg-rose-500/20 rounded-full text-rose-400 mb-2 shadow-[0_0_30px_rgba(244,63,94,0.3)]">
              <motion.div
                animate={{ scale: [1, 1.2, 1] }}
                transition={{ duration: 0.8, repeat: Infinity }}
              >
                <Heart fill="currentColor" size={60} />
              </motion.div>
            </div>
            
            <h2 className="text-5xl md:text-7xl font-bold font-serif leading-tight">
              Denisa, <br />
              <span className="text-rose-400">Will you marry my future?</span>
            </h2>
            
            <div className="space-y-4 text-rose-100/70 text-lg md:text-xl">
              <p>Through every morning coffee and every late-night laundry.</p>
              <p>Through every festival and every quiet moment.</p>
              <p className="font-bold text-rose-300">Will you be mine, today and all our tomorrows?</p>
            </div>
            
            <div className="flex flex-col sm:flex-row gap-8 justify-center items-center pt-8">
              <motion.button
                whileHover={{ scale: 1.1, boxShadow: "0 0 30px rgba(244,63,94,0.6)" }}
                whileTap={{ scale: 0.95 }}
                onClick={handleYes}
                className="px-16 py-6 bg-gradient-to-r from-rose-500 to-red-600 text-white rounded-full font-bold text-2xl shadow-[0_10px_40px_rgba(244,63,94,0.4)] transition-all cursor-pointer z-20"
              >
                YES, A THOUSAND TIMES! ❤️
              </motion.button>
              
              <motion.button
                style={noButtonStyle}
                onMouseEnter={moveNoButton}
                onClick={moveNoButton}
                className="px-8 py-4 bg-white/5 border border-white/10 text-white/30 rounded-full font-medium transition-all"
              >
                No
              </motion.button>
            </div>
          </motion.div>
        ) : (
          <motion.div
            key="success"
            initial={{ opacity: 0, scale: 0.5 }}
            animate={{ opacity: 1, scale: 1 }}
            className="text-center space-y-10 z-10"
          >
            <motion.div 
              initial={{ rotate: -180, scale: 0 }}
              animate={{ rotate: 0, scale: 1 }}
              transition={{ type: "spring", damping: 10 }}
              className="text-9xl md:text-[12rem] filter drop-shadow-[0_0_30px_rgba(255,215,0,0.5)]"
            >
              💍
            </motion.div>
            <h2 className="text-7xl md:text-9xl font-handwriting text-transparent bg-clip-text bg-gradient-to-r from-rose-300 via-rose-500 to-red-500 py-4">
              I Love You!
            </h2>
            <p className="text-3xl text-rose-100 font-light tracking-widest uppercase">
              Denisa + Hardyesh <br />
              <span className="text-rose-400 font-bold">Forever Starts Now</span>
            </p>
            
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 1 }}
              className="pt-12"
            >
               <div className="glass px-8 py-4 rounded-full inline-flex items-center gap-4">
                  <Sparkles className="text-yellow-400" />
                  <span>The happiest day of my life</span>
                  <Sparkles className="text-yellow-400" />
               </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      <div className="absolute inset-0 z-0 opacity-40 pointer-events-none">
        <Canvas>
          <OrbitControls enableZoom={false} enablePan={false} autoRotate autoRotateSpeed={4} />
          <AnimatedHeart3D color="#ff0044" scale={2.5} />
          <ambientLight intensity={1.5} />
          <pointLight position={[10, 10, 10]} intensity={2} />
        </Canvas>
      </div>
    </section>
  );
};

export function App() {
  const containerRef = useRef<HTMLDivElement>(null);
  
  return (
    <div ref={containerRef} className="relative bg-romantic-gradient font-sans text-white overflow-x-hidden">
      <BackgroundStars />
      
      {/* Scroll Progress */}
      <motion.div 
        className="fixed top-0 left-0 right-0 h-1 bg-rose-500 origin-left z-50 shadow-[0_0_10px_#f43f5e]"
        style={{ scaleX: useScroll().scrollYProgress }}
      />

      {/* Audio Placeholder (User can imagine or add later) */}
      <div className="fixed bottom-6 right-6 z-50">
        <div className="glass p-3 rounded-full text-rose-400 animate-pulse">
          <Sparkles size={20} />
        </div>
      </div>

      <main>
        <HeroSection />
        
        <div className="h-24" /> {/* Spacer */}
        
        <DailyLifeSection />
        
        <div className="h-24" /> {/* Spacer */}
        
        <IntimateSection />
        
        <TheProposal />
      </main>

      <footer className="py-20 text-center opacity-40 text-sm tracking-[0.3em] uppercase">
        Hardyesh ❤️ Denisa | Valentine 2024
      </footer>
    </div>
  );
}
