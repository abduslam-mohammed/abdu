import { motion } from 'motion/react';

const FADE_UP = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.8, ease: [0.16, 1, 0.3, 1] } }
};

export function Contact() {
  return (
    <div className="pt-12 pb-32">
      <div className="max-w-7xl mx-auto px-6 md:px-12 grid grid-cols-1 lg:grid-cols-2 gap-16">
        <motion.div initial="hidden" animate="visible" variants={FADE_UP} className="max-w-lg">
          <h1 className="text-5xl md:text-7xl font-semibold leading-[0.95] tracking-tighter mb-8 bg-clip-text text-transparent bg-gradient-to-b from-white via-white to-slate-500">Let's build<br/> the future.</h1>
          <p className="text-xl text-slate-400 font-light mb-12">
            Reach out to discuss enterprise solutions, schedule a demo, or explore strategic partnerships.
          </p>
          
          <div className="space-y-8">
            <div>
              <h4 className="text-[10px] font-bold uppercase tracking-widest text-slate-500 mb-2">Global Headquarters</h4>
              <p className="text-lg text-slate-200">100 Innovation Way<br/>San Francisco, CA 94105</p>
            </div>
            <div>
              <h4 className="text-[10px] font-bold uppercase tracking-widest text-slate-500 mb-2">Contact</h4>
              <p className="text-lg text-slate-200">enterprise@bionares.com<br/>+1 (800) BIONARES</p>
            </div>
          </div>
        </motion.div>

        <motion.div initial="hidden" animate="visible" variants={{...FADE_UP, visible: {...FADE_UP.visible, transition: { ...FADE_UP.visible.transition, delay: 0.2 }}}} className="glass-panel p-8 md:p-12 rounded-2xl">
          <form className="flex flex-col gap-6" onSubmit={(e) => e.preventDefault()}>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              <div className="flex flex-col gap-2">
                <label className="text-[10px] uppercase tracking-widest font-bold text-slate-400">First Name</label>
                <input type="text" className="bg-black/40 border border-white/5 rounded-md px-4 py-3 text-white outline-none focus:border-blue-500 focus:bg-blue-500/5 transition-all text-sm" />
              </div>
              <div className="flex flex-col gap-2">
                <label className="text-[10px] uppercase tracking-widest font-bold text-slate-400">Last Name</label>
                <input type="text" className="bg-black/40 border border-white/5 rounded-md px-4 py-3 text-white outline-none focus:border-blue-500 focus:bg-blue-500/5 transition-all text-sm" />
              </div>
            </div>
            
            <div className="flex flex-col gap-2">
              <label className="text-[10px] uppercase tracking-widest font-bold text-slate-400">Work Email</label>
              <input type="email" className="bg-black/40 border border-white/5 rounded-md px-4 py-3 text-white outline-none focus:border-blue-500 focus:bg-blue-500/5 transition-all text-sm" />
            </div>

            <div className="flex flex-col gap-2">
              <label className="text-[10px] uppercase tracking-widest font-bold text-slate-400">Company Size</label>
              <select className="bg-black/40 border border-white/5 rounded-md px-4 py-3 text-slate-200 outline-none focus:border-blue-500 focus:bg-blue-500/5 transition-all appearance-none text-sm cursor-pointer">
                <option>1-50 Employees</option>
                <option>51-200 Employees</option>
                <option>201-1000 Employees</option>
                <option>1000+ Employees</option>
              </select>
            </div>

            <div className="flex flex-col gap-2">
              <label className="text-[10px] uppercase tracking-widest font-bold text-slate-400">How can we help?</label>
              <textarea rows={4} className="bg-black/40 border border-white/5 rounded-md px-4 py-3 text-white outline-none focus:border-blue-500 focus:bg-blue-500/5 transition-all resize-none text-sm" />
            </div>

            <button className="btn-primary mt-4 w-full">
              SUBMIT REQUEST
            </button>
          </form>
        </motion.div>
      </div>
    </div>
  );
}
