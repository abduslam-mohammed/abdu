import { motion } from 'motion/react';
import { ArrowUpRight, ArrowRight, CheckCircle2 } from 'lucide-react';

const FADE_UP = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.8, ease: [0.16, 1, 0.3, 1] } }
};

const solutions = [
  {
    title: "Digital Transformation",
    tagline: "Modernize legacy infrastructure",
    desc: "Complete overhaul of legacy systems into unified, cloud-native architectures. We guide enterprises through full-stack modernization, minimizing downtime while maximizing global operational efficiency and scale.",
    points: ["Legacy API Migration", "Microservices Architecture", "Serverless Deployment", "Data Silo Elimination"],
    image: "https://images.unsplash.com/photo-1451187580459-43490279c0fa?q=80&w=2072&auto=format&fit=crop",
    metrics: [
      { label: "Deployment Speed", value: "3x Faster" },
      { label: "OpEx Reduction", value: "40%" }
    ]
  },
  {
    title: "AI-Powered Intelligence",
    tagline: "Predictive decision making",
    desc: "Injecting machine learning directly into your operational workflow. From NLP-driven customer interfaces to deep-learning supply chain optimization, we turn raw data into an active asset.",
    points: ["Predictive Analytics", "NLP Interfaces", "Automated QA", "Recommendation Engines"],
    image: "https://images.unsplash.com/photo-1639322537504-6427a16b0a28?q=80&w=2070&auto=format&fit=crop",
    metrics: [
      { label: "Accuracy", value: "99.8%" },
      { label: "Data Processing", value: "10 Pb/s" }
    ]
  },
  {
    title: "Enterprise Systems",
    tagline: "Mission-critical reliability",
    desc: "Robust, zero-trust secure platforms built for 99.999% uptime. Our architecture is designed to withstand coordinated attacks while maintaining lightning-fast latencies across global edge networks.",
    points: ["Zero-trust Security", "Disaster Recovery", "Global Edge Network", "Compliance Tracking"],
    image: "https://images.unsplash.com/photo-1550751827-4bd374c3f58b?q=80&w=2070&auto=format&fit=crop",
    metrics: [
      { label: "Uptime SLA", value: "99.999%" },
      { label: "Edge Nodes", value: "500+" }
    ]
  }
];

export function Solutions() {
  return (
    <div className="pt-12 pb-32">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        <motion.div initial="hidden" animate="visible" variants={FADE_UP} className="max-w-3xl mb-24">
          <h1 className="text-5xl md:text-7xl font-semibold leading-[0.95] tracking-tighter mb-8 bg-clip-text text-transparent bg-gradient-to-b from-white via-white to-slate-500">Enterprise Solutions</h1>
          <p className="text-xl text-slate-400 font-light">
            Architectured for scale. Engineered for intelligence. We provide foundational transformation across every vertical to secure the future of your business.
          </p>
        </motion.div>

        <div className="space-y-32">
          {solutions.map((solution, i) => (
            <motion.div 
              key={i}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: "-100px" }}
              variants={FADE_UP}
              className={`flex flex-col gap-12 lg:gap-20 ${i % 2 !== 0 ? 'lg:flex-row-reverse' : 'lg:flex-row'} items-center`}
            >
              <div className="w-full lg:w-1/2 group relative">
                 <div className="absolute -inset-4 bg-gradient-to-r from-blue-500/20 to-cyan-400/20 blur-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-700 rounded-3xl" />
                 <div className="relative aspect-[4/3] rounded-2xl overflow-hidden glass-panel object-cover">
                    <img src={solution.image} alt={solution.title} className="w-full h-full object-cover opacity-80 group-hover:opacity-100 transition-opacity duration-1000 group-hover:scale-105" />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#020203] via-[#020203]/20 to-transparent opacity-80" />
                 </div>
              </div>

              <div className="w-full lg:w-1/2 flex flex-col justify-center">
                <span className="text-[10px] font-bold uppercase tracking-widest text-blue-400 mb-4">{solution.tagline}</span>
                <h2 className="text-3xl md:text-4xl font-semibold mb-6 tracking-tighter text-white">{solution.title}</h2>
                <p className="text-lg text-slate-400 mb-8 font-light leading-relaxed">{solution.desc}</p>
                
                <div className="grid grid-cols-2 gap-y-4 gap-x-8 mb-10">
                  {solution.points.map((pt, j) => (
                    <div key={j} className="flex items-start gap-3">
                      <CheckCircle2 className="w-4 h-4 text-cyan-400/70 mt-0.5 shrink-0" />
                      <span className="text-[11px] font-bold tracking-widest uppercase text-slate-300 leading-snug">{pt}</span>
                    </div>
                  ))}
                </div>

                <div className="grid grid-cols-2 gap-4 border-y border-white/5 py-6 mb-10">
                  {solution.metrics.map((metric, k) => (
                    <div key={k}>
                       <div className="text-2xl font-semibold text-white">{metric.value}</div>
                       <div className="text-[10px] font-bold tracking-widest uppercase text-slate-500 mt-1">{metric.label}</div>
                    </div>
                  ))}
                </div>

                <button className="flex items-center gap-3 text-sm font-bold text-white hover:text-blue-400 transition-colors w-fit group">
                  Explore Implementation 
                  <div className="w-8 h-8 rounded-full border border-white/10 flex items-center justify-center group-hover:border-blue-400/50 transition-colors bg-white/5">
                    <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                  </div>
                </button>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
}
