import { motion } from 'motion/react';
import { Terminal, Gamepad2, Code2 } from 'lucide-react';

export default function Hero() {
  return (
    <div className="relative py-24 px-6 overflow-hidden">
      {/* Background Decor */}
      <div className="absolute top-0 left-0 w-full h-full -z-10 opacity-20">
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-emerald-500/20 blur-[120px] rounded-full" />
        <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-blue-500/20 blur-[120px] rounded-full" />
      </div>

      <div className="max-w-7xl mx-auto grid lg:grid-cols-2 gap-12 items-center">
        <motion.div 
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
          className="space-y-8"
        >
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-emerald-500/30 bg-emerald-500/5 text-emerald-400 text-[10px] font-mono uppercase tracking-[0.2em]">
            <Terminal className="w-3 h-3" /> System Status: Online
          </div>
          
          <h1 className="text-6xl md:text-8xl font-black tracking-tighter leading-[0.85] uppercase text-white scale-y-110 origin-left">
            Forge Your <span className="text-emerald-500 outline-text">Reality</span>
          </h1>

          <p className="text-neutral-400 font-mono text-sm leading-relaxed max-w-md">
            Experiment with liquid-smooth gameplay mechanics in real-time. 
            Adjust gravity, modulate velocity, and redefine the laws of motion.
          </p>

          <div className="flex flex-wrap gap-4 pt-4">
            <button className="px-8 py-4 bg-emerald-500 text-black font-mono font-bold uppercase text-xs tracking-widest hover:bg-emerald-400 transition-colors flex items-center gap-2">
              <Gamepad2 className="w-4 h-4" /> Start Prototype
            </button>
            <button className="px-8 py-4 border border-neutral-700 text-white font-mono font-bold uppercase text-xs tracking-widest hover:border-emerald-500 transition-colors flex items-center gap-2">
              <Code2 className="w-4 h-4" /> View Docs
            </button>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1, delay: 0.2 }}
          className="relative aspect-video rounded-xl border border-neutral-800 bg-neutral-900 shadow-2xl overflow-hidden group"
        >
          <img 
            src="https://picsum.photos/seed/neo-game/1280/720?blur=1" 
            alt="Neon Rush Concept" 
            className="w-full h-full object-cover opacity-50 group-hover:scale-105 transition-transform duration-700"
            referrerPolicy="no-referrer"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-neutral-950 via-transparent to-transparent" />
          
          {/* Overlay UI elements */}
          <div className="absolute top-6 left-6 font-mono text-[10px] text-emerald-400 uppercase tracking-tighter space-y-1">
            <p>Module: RenderEngine_V2</p>
            <p>Status: Compiling Shaders...</p>
          </div>
          
          <div className="absolute bottom-6 right-6">
            <div className="w-32 h-1 bg-neutral-800 rounded-full overflow-hidden">
              <motion.div 
                className="h-full bg-emerald-500"
                animate={{ width: ["0%", "100%", "0%"] }}
                transition={{ duration: 3, repeat: Infinity, ease: "linear" }}
              />
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  );
}
