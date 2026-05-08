import { motion } from 'motion/react';

const FADE_UP = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.8, ease: [0.16, 1, 0.3, 1] } }
};

export function InnovationHub() {
  return (
    <div className="pt-12 pb-32">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        <motion.div initial="hidden" animate="visible" variants={FADE_UP} className="max-w-4xl mx-auto text-center mb-24">
          <span className="text-blue-400 font-bold text-[10px] uppercase tracking-widest mb-4 block">Bionares Labs</span>
          <h1 className="text-5xl md:text-7xl font-semibold leading-[0.95] tracking-tighter mb-8 bg-clip-text text-transparent bg-gradient-to-b from-white via-white to-slate-500">Innovation Hub</h1>
          <p className="text-xl text-slate-400 font-light">
            An interactive sandbox for our latest experimental models, predictive simulations, and generative frameworks.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
           {/* Abstract Simulation Box 1 */}
           <motion.div initial="hidden" whileInView="visible" viewport={{ once:true }} variants={FADE_UP} className="h-96 rounded-2xl glass-panel relative overflow-hidden flex items-center justify-center group">
              <div className="absolute inset-0 flex items-center justify-center">
                 <div className="w-48 h-48 rounded-full bg-blue-500/10 blur-3xl group-hover:scale-150 transition-transform duration-1000" />
                 <div className="w-32 h-32 rounded-full border border-blue-500/20 absolute animate-[spin_10s_linear_infinite]" />
                 <div className="w-40 h-40 rounded-full border border-cyan-400/20 absolute animate-[spin_15s_linear_infinite_reverse]" />
              </div>
              <div className="relative z-10 text-center">
                <h3 className="text-2xl font-semibold tracking-tighter mb-2">Neural Prediction</h3>
                <span className="text-[10px] font-bold uppercase tracking-widest px-3 py-1 bg-white/5 border border-white/10 rounded-sm">v2.1.4 Beta</span>
              </div>
           </motion.div>

           {/* Abstract Simulation Box 2 */}
           <motion.div initial="hidden" whileInView="visible" viewport={{ once:true }} variants={FADE_UP} className="h-96 rounded-2xl glass-panel relative overflow-hidden flex items-center justify-center group">
              <div className="absolute inset-0 grid grid-cols-12 grid-rows-12 gap-1 opacity-20 p-8">
                 {Array.from({ length: 144 }).map((_, i) => (
                    <div key={i} className="bg-white rounded-sm hover:bg-blue-500 transition-colors duration-500" />
                 ))}
              </div>
              <div className="relative z-10 text-center glass p-6 rounded-xl">
                <h3 className="text-2xl font-semibold tracking-tighter mb-2">Quantum Grid Model</h3>
                <span className="text-[10px] font-bold uppercase tracking-widest px-3 py-1 bg-white/5 border border-white/10 rounded-sm">Simulation Ready</span>
              </div>
           </motion.div>
        </div>
      </div>
    </div>
  );
}
