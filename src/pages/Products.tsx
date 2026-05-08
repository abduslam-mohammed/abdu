import { motion } from 'motion/react';
import { ArrowRight } from 'lucide-react';

const FADE_UP = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.8, ease: [0.16, 1, 0.3, 1] } }
};

export function Products() {
  return (
    <div className="pt-12 pb-32">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        <motion.div initial="hidden" animate="visible" variants={FADE_UP} className="max-w-3xl mb-24">
          <h1 className="text-5xl md:text-7xl font-semibold leading-[0.95] tracking-tighter mb-8 bg-clip-text text-transparent bg-gradient-to-b from-white via-white to-slate-500">Our Products</h1>
          <p className="text-xl text-slate-400 font-light">
            Next-generation SaaS platforms built to accelerate human potential through machine intelligence.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {[
             { name: "Nexus Core", category: "Data Engine", desc: "The ultimate big-data pipeline tool handling petabytes with zero latency." },
             { name: "BrainOS", category: "Neural Interface", desc: "Conversational UI framework for enterprise intranets." },
             { name: "Sentinel", category: "Security", desc: "Automated threat response matrix leveraging deep learning." },
             { name: "FlowState", category: "Automation", desc: "Drag-and-drop serverless workflow builder." }
          ].map((product, i) => (
            <motion.div 
              key={i}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              variants={FADE_UP}
              className="glass-panel p-10 flex flex-col justify-between aspect-square md:aspect-[4/3] relative group overflow-hidden rounded-2xl"
            >
              <div className="absolute inset-0 bg-gradient-to-br from-blue-500/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-700" />
              
              <div className="z-10">
                <span className="text-[10px] uppercase tracking-widest font-bold text-blue-400 mb-4 block">{product.category}</span>
                <h3 className="text-3xl font-semibold mb-4 tracking-tighter">{product.name}</h3>
                <p className="text-slate-400 font-light leading-relaxed">{product.desc}</p>
              </div>

              <div className="z-10 mt-auto flex justify-between items-center w-full">
                <span className="text-[11px] uppercase tracking-widest font-bold group-hover:text-blue-400 transition-colors cursor-pointer">Explore Product</span>
                <div className="w-10 h-10 rounded-full border border-white/20 flex items-center justify-center group-hover:bg-white group-hover:text-black transition-all cursor-pointer">
                  <ArrowRight className="w-5 h-5" />
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
}
