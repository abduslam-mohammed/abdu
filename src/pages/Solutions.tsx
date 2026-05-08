import { motion } from 'motion/react';
import { ArrowUpRight } from 'lucide-react';

const FADE_UP = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.8, ease: [0.16, 1, 0.3, 1] } }
};

export function Solutions() {
  return (
    <div className="pt-12 pb-32">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        <motion.div initial="hidden" animate="visible" variants={FADE_UP} className="max-w-3xl mb-24">
          <h1 className="text-5xl md:text-7xl font-semibold leading-[0.95] tracking-tighter mb-8 bg-clip-text text-transparent bg-gradient-to-b from-white via-white to-slate-500">Enterprise Solutions</h1>
          <p className="text-xl text-slate-400 font-light">
            Architectured for scale. Engineered for intelligence. We provide foundational transformation across every vertical.
          </p>
        </motion.div>

        <div className="space-y-12">
          {[
            {
              title: "Digital Transformation",
              desc: "Complete overhaul of legacy systems into unified, cloud-native architectures.",
              points: ["Legacy API Migration", "Microservices Architecture", "Serverless Deployment"]
            },
            {
              title: "AI-Powered Business Solutions",
              desc: "Injecting machine learning directly into your operational workflow.",
              points: ["Predictive Analytics", "NLP Interfaces", "Automated QA"]
            },
            {
              title: "Enterprise Systems",
              desc: "Robust, zero-trust secure platforms built for 99.999% uptime.",
              points: ["Zero-trust Security", "Disaster Recovery", "Global Edge Network"]
            }
          ].map((solution, i) => (
            <motion.div 
              key={i}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              variants={FADE_UP}
              className="group flex flex-col md:flex-row border-t border-white/5 pt-12 gap-8 md:gap-16"
            >
              <div className="md:w-1/3">
                <h2 className="text-2xl font-semibold mb-4 group-hover:text-blue-400 transition-colors">{solution.title}</h2>
              </div>
              <div className="md:w-2/3">
                <p className="text-lg text-slate-400 mb-8 font-light">{solution.desc}</p>
                <ul className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {solution.points.map((pt, j) => (
                    <li key={j} className="flex items-center text-[11px] font-mono tracking-widest uppercase text-slate-300">
                      <ArrowUpRight className="w-4 h-4 mr-2 text-blue-400" />
                      {pt}
                    </li>
                  ))}
                </ul>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
}
