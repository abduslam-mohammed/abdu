import { Link } from 'react-router-dom';
import { Hexagon, ArrowUpRight, Github, Twitter, Linkedin } from 'lucide-react';

export function Footer() {
  return (
    <footer className="w-full border-t border-white/5 py-12 flex flex-col items-center justify-center bg-black/40 backdrop-blur-md relative z-20">
      <div className="max-w-7xl w-full mx-auto px-6 md:px-10 flex flex-col md:flex-row items-center justify-between gap-12">
        <div className="flex flex-col gap-3 md:w-1/3">
          <span className="text-[10px] font-bold tracking-[0.3em] uppercase text-slate-500">Enterprise Ready</span>
          <p className="text-slate-400 text-[11px] max-w-sm">
            Pioneering futuristic enterprise solutions. We build AI-first platforms for global scale and intelligence.
          </p>
        </div>

        <div className="flex gap-12">
          <div className="flex flex-col text-center md:text-left">
            <span className="text-xl font-bold">99.9%</span>
            <span className="text-[9px] text-slate-500 uppercase tracking-[0.2em] font-semibold mt-1">Uptime SLA</span>
          </div>
          <div className="h-12 w-[1px] bg-white/5 hidden md:block"></div>
          <div className="flex flex-col text-center md:text-left">
            <span className="text-xl font-bold">500+</span>
            <span className="text-[9px] text-slate-500 uppercase tracking-[0.2em] font-semibold mt-1">Global Nodes</span>
          </div>
          <div className="h-12 w-[1px] bg-white/5 hidden md:block"></div>
          <div className="flex flex-col text-center md:text-left">
            <span className="text-xl font-bold">SOC2</span>
            <span className="text-[9px] text-slate-500 uppercase tracking-[0.2em] font-semibold mt-1">Certified</span>
          </div>
        </div>

        <div className="flex flex-col items-end md:w-1/3">
          <span className="text-[10px] font-bold tracking-[0.3em] uppercase text-blue-500 mb-2">Ready for Scale?</span>
          <Link to="/contact" className="group flex items-center gap-2 text-sm font-medium hover:text-blue-400 transition-colors">
            Speak with an Executive <ArrowUpRight className="w-4 h-4 group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
          </Link>
        </div>
      </div>
      <div className="w-full max-w-7xl mx-auto px-6 md:px-10 mt-12 pt-6 border-t border-white/5 flex flex-col md:flex-row justify-between items-center text-[10px] uppercase tracking-widest text-slate-500">
        <span>© {new Date().getFullYear()} BIONARES BUSINESS.</span>
        <div className="flex gap-6 mt-4 md:mt-0">
          <Link to="#" className="hover:text-blue-400">PRIVACY POLICY</Link>
          <Link to="#" className="hover:text-blue-400">TERMS OF SERVICE</Link>
        </div>
      </div>
    </footer>
  );
}
