import { useState } from 'react';
import Hero from './components/Hero';
import GameCanvas from './components/GameCanvas';
import EditorPanel from './components/EditorPanel';
import { GameConfig } from './types';
import { Play, RotateCcw, AlertTriangle, Monitor } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

export default function App() {
  const [config, setConfig] = useState<GameConfig>({
    speed: 5,
    gravity: 0.4,
    spawnRate: 40,
    primaryColor: '#00FF00'
  });

  const [gameState, setGameState] = useState<'idle' | 'playing' | 'gameOver'>('idle');
  const [lastScore, setLastScore] = useState(0);

  const handleGameOver = (score: number) => {
    setLastScore(score);
    setGameState('gameOver');
  };

  return (
    <div className="min-h-screen bg-neutral-950 text-white font-sans selection:bg-emerald-500 selection:text-black">
      {/* Navigation */}
      <nav className="fixed top-0 left-0 w-full z-50 px-6 py-6 border-b border-neutral-900 bg-neutral-950/80 backdrop-blur-md">
        <div className="max-w-7xl mx-auto flex justify-between items-center">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 bg-emerald-500 flex items-center justify-center font-black text-black">R</div>
            <span className="font-mono text-sm font-bold tracking-tight">RiftEngine_Studio</span>
          </div>
          <div className="flex items-center gap-8 text-[10px] uppercase font-mono tracking-widest text-neutral-500">
            <a href="#" className="hover:text-emerald-400 transition-colors">Documentation</a>
            <a href="#" className="hover:text-emerald-400 transition-colors">Assets</a>
            <button className="px-4 py-2 border border-emerald-500/50 text-emerald-400 hover:bg-emerald-500 hover:text-black transition-all rounded">
              Launch Console
            </button>
          </div>
        </div>
      </nav>

      <main className="pt-24 pb-20">
        {/* Landing Section */}
        <section id="demo" className="scroll-mt-24">
          <Hero />
        </section>

        {/* Main Interface Section */}
        <section className="max-w-7xl mx-auto px-6 mt-12">
          <div className="grid lg:grid-cols-[1fr_320px] gap-px bg-neutral-800 rounded-2xl overflow-hidden border border-neutral-800 shadow-2xl">
            {/* Game Side */}
            <div className="relative bg-neutral-900 aspect-video lg:aspect-auto h-[600px] flex flex-col group">
              <div className="p-4 border-b border-neutral-800 flex items-center justify-between font-mono bg-neutral-950">
                <div className="flex items-center gap-2 text-neutral-500 text-[10px] uppercase">
                  <Monitor className="w-3 h-3" /> Runtime: Visual_Preview
                </div>
                <div className="flex items-center gap-4">
                   <span className="text-[10px] text-emerald-500 animate-pulse">● LIVE_MODE</span>
                </div>
              </div>

              <div className="flex-1 relative">
                <GameCanvas 
                  config={config} 
                  onGameOver={handleGameOver}
                  isPaused={gameState !== 'playing'}
                />

                {/* Overlays */}
                <AnimatePresence>
                  {gameState === 'idle' && (
                    <motion.div 
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      exit={{ opacity: 0 }}
                      className="absolute inset-0 bg-black/60 backdrop-blur-sm flex flex-col items-center justify-center space-y-6"
                    >
                      <div className="text-center space-y-2">
                        <h3 className="text-2xl font-black uppercase tracking-tighter italic">Compile & Run</h3>
                        <p className="text-neutral-400 font-mono text-xs">Press Space to jump, Avoid Red Lines</p>
                      </div>
                      <button 
                        onClick={() => setGameState('playing')}
                        className="group relative flex items-center justify-center p-8 bg-emerald-500 text-black rounded-full hover:scale-110 transition-transform active:scale-95"
                      >
                        <Play className="w-8 h-8 fill-current translate-x-1" />
                        <div className="absolute inset-0 rounded-full border border-emerald-500 animate-[ping_2s_infinite] opacity-50" />
                      </button>
                    </motion.div>
                  )}

                  {gameState === 'gameOver' && (
                    <motion.div 
                      initial={{ opacity: 0, scale: 0.95 }}
                      animate={{ opacity: 1, scale: 1 }}
                      exit={{ opacity: 0 }}
                      className="absolute inset-0 bg-red-950/80 backdrop-blur-md flex flex-col items-center justify-center space-y-6"
                    >
                      <div className="text-center space-y-2">
                        <AlertTriangle className="w-12 h-12 text-red-500 mx-auto" />
                        <h3 className="text-4xl font-black uppercase tracking-tighter">System Error</h3>
                        <p className="text-red-400 font-mono text-sm">Integrity check failed at index: {lastScore}</p>
                      </div>
                      <button 
                        onClick={() => setGameState('playing')}
                        className="px-8 py-3 bg-red-500 text-white font-mono font-bold uppercase text-xs tracking-widest hover:bg-red-400 flex items-center gap-2 rounded shadow-lg shadow-red-500/20"
                      >
                        <RotateCcw className="w-4 h-4" /> Restart_Session
                      </button>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            </div>

            {/* Controls Side */}
            <EditorPanel config={config} setConfig={setConfig} />
          </div>
        </section>

        {/* Footer Features */}
        <section className="max-w-7xl mx-auto px-6 mt-24 grid md:grid-cols-3 gap-8">
           {[
             { title: "Dynamic Physics", desc: "Our engine supports 60FPS consistent multi-body integration with real-time parameter injection." },
             { title: "Shader Synthesis", desc: "Automated neon shader generation for high-contrast visibility in digital environments." },
             { title: "Zero Latency", desc: "Optimized runtime execution ensures player input is reflected within a single frame interval." }
           ].map((feature, i) => (
             <div key={i} className="p-8 border border-neutral-900 bg-neutral-950/50 rounded-xl space-y-4 hover:border-emerald-500/50 transition-colors group">
               <div className="text-[10px] text-emerald-500 font-mono">FEATURE_0{i+1}</div>
               <h4 className="text-lg font-bold uppercase tracking-tight group-hover:text-emerald-400 transition-colors">{feature.title}</h4>
               <p className="text-neutral-500 text-xs font-mono leading-relaxed">{feature.desc}</p>
             </div>
           ))}
        </section>
      </main>

      <footer className="py-12 border-t border-neutral-900 bg-neutral-950 text-center text-neutral-600 font-mono text-[10px] uppercase tracking-[0.3em]">
        &copy; 2026 RiftEngine_Technologies // All Rights Reserved
      </footer>
    </div>
  );
}
