import { motion } from 'motion/react';
import { HeroScene } from '../components/3d/HeroScene';
import { ArrowRight, Cpu, Network, Shield, Zap, Globe, BarChart } from 'lucide-react';
import { Link } from 'react-router-dom';

const FADE_UP = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.8, ease: [0.16, 1, 0.3, 1] } }
};

const STAGGER = {
  hidden: { opacity: 0 },
  visible: { opacity: 1, transition: { staggerChildren: 0.1 } }
};

export function Home() {
  return (
    <div className="relative overflow-hidden">
      {/* 1. HERO EXPERIENCE */}
      <section className="relative min-h-[90vh] flex items-center pt-24 pb-32">
        <HeroScene />
        <div className="max-w-7xl mx-auto px-6 md:px-12 relative z-10 w-full">
          <motion.div
            initial="hidden"
            animate="visible"
            variants={STAGGER}
            className="max-w-4xl"
          >
            <motion.div variants={FADE_UP} className="inline-flex items-center gap-2 px-3 py-1 bg-blue-500/10 border border-blue-500/20 rounded-full w-fit mb-8">
              <span className="text-[10px] font-bold tracking-widest text-blue-400 uppercase">The Global Standard for Digital Transformation</span>
            </motion.div>
            
            <motion.h1 variants={FADE_UP} className="text-5xl md:text-7xl font-semibold leading-[0.95] tracking-tighter mb-8 bg-clip-text text-transparent bg-gradient-to-b from-white via-white to-slate-500">
              Orchestrating the<br/>Enterprise Future.
            </motion.h1>
            
            <motion.p variants={FADE_UP} className="text-lg text-slate-400 font-light leading-relaxed max-w-lg mb-10">
              Scale intelligence across every touchpoint. Bionares Business delivers AI-powered systems that transform raw data into global competitive advantage for the Fortune 500.
            </motion.p>
            
            <motion.div variants={FADE_UP} className="flex flex-col sm:flex-row items-center gap-4">
              <Link to="/contact" className="btn-primary w-full sm:w-auto text-center">
                EXPLORE SOLUTIONS
              </Link>
              <Link to="/solutions" className="btn-outline w-full sm:w-auto text-center">
                REQUEST DEMO
              </Link>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* 2. TRUST / SOCIAL PROOF */}
      <section className="py-12 border-y border-white/5 bg-black/40">
        <div className="max-w-7xl mx-auto px-6 md:px-12 overflow-hidden flex flex-col md:flex-row items-center justify-between gap-8 md:gap-16">
          <span className="text-[10px] font-bold tracking-[0.3em] uppercase text-slate-500 whitespace-nowrap">Enterprise Partners</span>
          <div className="flex justify-between items-center opacity-30 grayscale contrast-125 font-bold tracking-tighter text-xl gap-8 overflow-x-auto pb-4 md:pb-0 hide-scrollbar w-full">
            <span className="text-white">GOLMAN</span>
            <span className="text-white">AXIOS</span>
            <span className="text-white">METRA</span>
            <span className="text-white">VERTIC</span>
            <span className="text-white">VANGUARD</span>
          </div>
        </div>
      </section>

      {/* 3. SOLUTIONS ECOSYSTEM */}
      <section className="py-32 relative">
        <div className="max-w-7xl mx-auto px-6 md:px-12">
          <motion.div 
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
            variants={FADE_UP}
            className="mb-20"
          >
            <h2 className="text-4xl md:text-5xl font-semibold leading-[0.95] tracking-tighter mb-6 bg-clip-text text-transparent bg-gradient-to-b from-white via-white to-slate-500">The Bionares Ecosystem</h2>
            <p className="text-slate-400 text-lg max-w-2xl font-light">
              An interconnected suite of enterprise-grade solutions designed to automate, scale, and secure your operations.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
             {/* Solution Card */}
            {[
              { icon: Cpu, title: 'AI Systems', desc: 'Custom neural networks tailored for deep business logic and automation.' },
              { icon: Zap, title: 'Automation', desc: 'Eliminate friction with high-throughput workflow execution pipelines.' },
              { icon: Network, title: 'Cloud Infrastructure', desc: 'Edge-optimized, globally distributed serverless architecture.' },
              { icon: BarChart, title: 'Data Intelligence', desc: 'Real-time predictive analytics built on massive datasets.' },
              { icon: Shield, title: 'Cybersecurity', desc: 'Zero-trust protocols and quantum-resistant encryption layers.' },
              { icon: Globe, title: 'SaaS Platforms', desc: 'White-label, enterprise dashboarding and integration tools.' }
            ].map((sol, i) => (
              <motion.div 
                key={i}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, margin: "-100px" }}
                variants={{
                  hidden: { opacity: 0, y: 20 },
                  visible: { opacity: 1, y: 0, transition: { delay: i * 0.1, duration: 0.6 } }
                }}
                className="glass-panel p-8 rounded-xl group hover:-translate-y-1 transition-all duration-500 cursor-pointer"
              >
                <div className="w-12 h-12 bg-white/5 border border-white/5 rounded-lg flex items-center justify-center mb-6 overflow-hidden">
                   <sol.icon className="w-6 h-6 text-blue-400 group-hover:scale-110 transition-transform duration-500" />
                </div>
                <h3 className="text-lg font-bold text-white mb-3 tracking-wide">{sol.title}</h3>
                <p className="text-slate-400 text-sm leading-relaxed mb-6 font-light">{sol.desc}</p>
                <div className="flex items-center text-[10px] font-bold tracking-[0.2em] uppercase text-blue-400 opacity-0 group-hover:opacity-100 transition-opacity translate-y-2 group-hover:translate-y-0 duration-300">
                  EXPLORE <ArrowRight className="w-3 h-3 ml-1" />
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* 4. AI INNOVATION SHOWCASE */}
      <section className="py-32 bg-[#020203] text-center border-t border-white/5">
        <div className="max-w-7xl mx-auto px-6 md:px-12">
           <motion.div 
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={FADE_UP}
            className="max-w-3xl mx-auto"
          >
            <h2 className="text-4xl md:text-5xl font-semibold leading-[0.95] tracking-tighter mb-6 bg-clip-text text-transparent bg-gradient-to-b from-white via-white to-slate-500">Experience the AI Revolution</h2>
            <p className="text-slate-400 mb-12 text-lg font-light">Interact with our most advanced predictive models and automation workflows in real-time.</p>
            
            <div className="relative aspect-video rounded-2xl border border-white/10 bg-slate-900/40 overflow-hidden group shadow-2xl flex items-center justify-center p-6">
               <div className="absolute inset-0 bg-gradient-to-tr from-blue-600/10 to-cyan-400/10 opacity-50 group-hover:scale-105 transition-transform duration-1000" />
               <div className="absolute top-4 right-4 flex items-center gap-1.5 opacity-60">
                 <div className="w-1.5 h-1.5 rounded-full bg-red-500/80"></div>
                 <div className="w-1.5 h-1.5 rounded-full bg-yellow-500/80"></div>
                 <div className="w-1.5 h-1.5 rounded-full bg-green-500/80"></div>
               </div>
               
               <Link to="/innovation-hub" className="relative z-10 btn-outline flex items-center gap-3 backdrop-blur-md">
                 <Cpu className="text-blue-400" />
                 ENTER INNOVATION HUB
               </Link>
            </div>
          </motion.div>
        </div>
      </section>

    </div>
  );
}
