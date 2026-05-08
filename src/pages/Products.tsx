import { motion } from 'motion/react';
import { ArrowRight, Activity, Terminal, ShieldAlert, GitCommit, ShieldCheck, FileText } from 'lucide-react';
import { useState, useEffect } from 'react';

const FADE_UP = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.8, ease: [0.16, 1, 0.3, 1] } }
};

const NexusSimulation = () => {
  const [data, setData] = useState([40, 70, 45, 90, 65, 85, 30, 50]);
  
  useEffect(() => {
    const interval = setInterval(() => {
      setData(prev => [...prev.slice(1), Math.floor(Math.random() * 80) + 20]);
    }, 800);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="w-full h-full flex flex-col p-4 justify-end gap-1 relative">
      <div className="absolute top-4 left-4 text-[9px] font-mono text-blue-400">LIVE DATA STREAM</div>
      <div className="flex items-end justify-between h-24 gap-1">
        {data.map((val, i) => (
          <motion.div 
            key={i} 
            layout
            initial={{ height: 0 }}
            animate={{ height: `${val}%` }}
            className="w-full bg-blue-500/40 rounded-t-sm"
          />
        ))}
      </div>
    </div>
  );
};

const BrainOSSimulation = () => {
  const lines = [
    "> Initializing neural weights...",
    "> Connecting to mainframe...",
    "> Syncing logic gates... OK.",
    "> Awaiting instruction."
  ];
  const [visibleLines, setVisibleLines] = useState<number>(1);

  useEffect(() => {
    const interval = setInterval(() => {
      setVisibleLines(v => (v < lines.length ? v + 1 : 1));
    }, 1500);
    return () => clearInterval(interval);
  }, [lines.length]);

  return (
    <div className="w-full h-full p-4 font-mono text-[10px] text-slate-400 flex flex-col gap-2 bg-black/60">
      <div className="flex items-center gap-2 text-cyan-400 mb-2 border-b border-white/10 pb-2">
        <Terminal className="w-3 h-3" /> TERMINAL
      </div>
      {lines.slice(0, visibleLines).map((line, i) => (
        <motion.div key={i} initial={{ opacity: 0, x: -5 }} animate={{ opacity: 1, x: 0 }}>
          {line}
        </motion.div>
      ))}
      <motion.div 
        animate={{ opacity: [0, 1, 0] }} 
        transition={{ repeat: Infinity, duration: 0.8 }}
        className="w-2 h-3 bg-cyan-400 inline-block mt-1"
      />
    </div>
  );
};

const SentinelSimulation = () => {
  const [threat, setThreat] = useState(false);

  useEffect(() => {
    const interval = setInterval(() => {
      setThreat(t => !t);
    }, 2000);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="w-full h-full p-4 flex items-center justify-center relative bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-blue-900/20 to-transparent">
      <div className="absolute inset-0 grid grid-cols-6 grid-rows-4 gap-1 opacity-10 p-2">
          {Array.from({ length: 24 }).map((_, i) => (
            <div key={i} className="border border-white/20 rounded-sm" />
          ))}
      </div>
      <motion.div 
        layout
        className={`z-10 flex flex-col items-center justify-center w-24 h-24 rounded-full border border-white/10 glass ${threat ? 'text-red-400 shadow-[0_0_30px_rgba(248,113,113,0.3)]' : 'text-emerald-400 shadow-[0_0_30px_rgba(52,211,153,0.2)]'}`}
      >
        {threat ? <ShieldAlert className="w-8 h-8" /> : <ShieldCheck className="w-8 h-8" />}
        <span className="text-[8px] font-mono mt-2 tracking-widest">{threat ? 'ANOMALY DETECTED' : 'SECURE'}</span>
      </motion.div>
    </div>
  );
};

const FlowStateSimulation = () => {
  const nodes = [1, 2, 3];
  const [active, setActive] = useState(1);

  useEffect(() => {
    const interval = setInterval(() => {
      setActive(a => (a < 3 ? a + 1 : 1));
    }, 1200);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="w-full h-full p-6 flex items-center justify-between relative">
      <div className="absolute top-1/2 left-8 right-8 h-px bg-white/10 -translate-y-1/2" />
      {nodes.map((node) => (
        <div key={node} className="relative z-10">
          <motion.div 
            animate={{ 
              backgroundColor: active === node ? 'rgba(59, 130, 246, 0.2)' : 'rgba(0,0,0,0.5)',
              borderColor: active === node ? 'rgba(59, 130, 246, 0.8)' : 'rgba(255,255,255,0.1)',
              scale: active === node ? 1.1 : 1
            }}
            className="w-12 h-12 rounded-xl border flex items-center justify-center bg-black/50 backdrop-blur-md"
          >
            <GitCommit className={`w-5 h-5 ${active === node ? 'text-blue-400' : 'text-slate-500'}`} />
          </motion.div>
        </div>
      ))}
    </div>
  );
};

export function Products() {
  const products = [
    { 
      name: "Nexus Core", 
      category: "Data Engine", 
      desc: "The ultimate big-data pipeline tool handling petabytes with zero latency.",
      caseStudy: "Global Logistics: 10x Data Throughput",
      Preview: NexusSimulation
    },
    { 
      name: "BrainOS", 
      category: "Neural Interface", 
      desc: "Conversational UI framework for enterprise intranets.",
      caseStudy: "Fortune 500: Automating Helpdesks",
      Preview: BrainOSSimulation
    },
    { 
      name: "Sentinel", 
      category: "Security", 
      desc: "Automated threat response matrix leveraging deep learning.",
      caseStudy: "FinTech: Zero-Day Threat Mitigation",
      Preview: SentinelSimulation
    },
    { 
      name: "FlowState", 
      category: "Automation", 
      desc: "Drag-and-drop serverless workflow builder.",
      caseStudy: "Healthcare: Compliance Pipelines",
      Preview: FlowStateSimulation
    }
  ];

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
          {products.map((product, i) => (
            <motion.div 
              key={i}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              variants={FADE_UP}
              className="glass-panel p-8 flex flex-col relative group overflow-hidden rounded-2xl h-[480px]"
            >
              <div className="absolute inset-0 bg-gradient-to-br from-blue-500/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-700 pointer-events-none" />
              
              <div className="flex-1 w-full bg-[#020203] rounded-xl border border-white/5 mb-8 relative overflow-hidden flex items-center justify-center">
                <product.Preview />
              </div>

              <div className="z-10 bg-transparent flex flex-col flex-1 justify-end">
                <div className="mb-5">
                  <span className="text-[10px] uppercase tracking-widest font-bold text-blue-400 mb-2 block">{product.category}</span>
                  <h3 className="text-2xl font-semibold mb-2 tracking-tighter text-white">{product.name}</h3>
                  <p className="text-slate-400 font-light text-sm leading-relaxed mb-4">{product.desc}</p>
                  
                  <div className="flex items-center gap-2 text-[10px] font-bold tracking-widest text-slate-500 hover:text-blue-400 transition-colors cursor-pointer uppercase w-fit group/cs">
                    <FileText className="w-3 h-3 group-hover/cs:text-blue-400" />
                    <span>Case Study: {product.caseStudy}</span>
                  </div>
                </div>

                <div className="mt-auto flex justify-between items-center w-full border-t border-white/5 pt-4">
                  <span className="text-[11px] uppercase tracking-widest font-bold group-hover:text-blue-400 transition-colors cursor-pointer text-slate-300">Explore Product</span>
                  <div className="w-10 h-10 rounded-full border border-white/10 flex items-center justify-center group-hover:bg-white group-hover:text-black transition-all cursor-pointer bg-black/20">
                    <ArrowRight className="w-4 h-4" />
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
}
