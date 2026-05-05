import { GameConfig } from '../types';
import { Sliders, Zap, Activity, Palette } from 'lucide-react';

interface EditorPanelProps {
  config: GameConfig;
  setConfig: (config: GameConfig) => void;
}

export default function EditorPanel({ config, setConfig }: EditorPanelProps) {
  const colors = [
    { name: 'Neon Green', value: '#00FF00' },
    { name: 'Electric Blue', value: '#00D2FF' },
    { name: 'Hot Pink', value: '#FF007F' },
    { name: 'Cyber Yellow', value: '#FFD700' },
  ];

  return (
    <div className="p-6 bg-neutral-950 border-l border-neutral-800 h-full overflow-y-auto space-y-8 font-mono">
      <div className="flex items-center gap-2 text-emerald-500 mb-6">
        <Sliders className="w-5 h-5" />
        <h2 className="text-sm font-bold uppercase tracking-tighter">Engine Parameters</h2>
      </div>

      <div className="space-y-6">
        {/* Speed */}
        <div className="space-y-3">
          <div className="flex justify-between items-center text-[10px] uppercase text-neutral-500">
            <span className="flex items-center gap-1"><Zap className="w-3 h-3" /> Velocity</span>
            <span>{config.speed}x</span>
          </div>
          <input
            type="range"
            min="2"
            max="15"
            step="0.5"
            value={config.speed}
            onChange={(e) => setConfig({ ...config, speed: parseFloat(e.target.value) })}
            className="w-full h-1 bg-neutral-800 rounded-lg appearance-none cursor-pointer accent-emerald-500"
          />
        </div>

        {/* Gravity */}
        <div className="space-y-3">
          <div className="flex justify-between items-center text-[10px] uppercase text-neutral-500">
            <span className="flex items-center gap-1"><Activity className="w-3 h-3" /> Core_Gravity</span>
            <span>{config.gravity}g</span>
          </div>
          <input
            type="range"
            min="0.1"
            max="1.5"
            step="0.05"
            value={config.gravity}
            onChange={(e) => setConfig({ ...config, gravity: parseFloat(e.target.value) })}
            className="w-full h-1 bg-neutral-800 rounded-lg appearance-none cursor-pointer accent-emerald-500"
          />
        </div>

        {/* Spawn Rate */}
        <div className="space-y-3">
          <div className="flex justify-between items-center text-[10px] uppercase text-neutral-500">
            <span>Threat_Level</span>
            <span>{config.spawnRate}%</span>
          </div>
          <input
            type="range"
            min="10"
            max="95"
            value={config.spawnRate}
            onChange={(e) => setConfig({ ...config, spawnRate: parseInt(e.target.value) })}
            className="w-full h-1 bg-neutral-800 rounded-lg appearance-none cursor-pointer accent-emerald-500"
          />
        </div>

        {/* Colors */}
        <div className="space-y-3">
          <div className="flex items-center gap-1 text-[10px] uppercase text-neutral-500">
            <Palette className="w-3 h-3" /> Chromatic_Shift
          </div>
          <div className="grid grid-cols-4 gap-2">
            {colors.map((c) => (
              <button
                key={c.name}
                onClick={() => setConfig({ ...config, primaryColor: c.value })}
                className={`h-8 rounded border transition-all ${
                  config.primaryColor === c.value
                    ? 'border-white scale-110'
                    : 'border-transparent opacity-60 hover:opacity-100'
                }`}
                style={{ backgroundColor: c.value }}
                title={c.name}
              />
            ))}
          </div>
        </div>
      </div>

      <div className="mt-12 pt-8 border-t border-neutral-900">
        <div className="text-[10px] text-neutral-600 leading-relaxed">
          [LOG] RiftEngine v0.8.2-alpha<br/>
          [LOG] Hot-reloading shader cache...<br/>
          [LOG] Physical constants normalized.<br/>
          [LOG] Waiting for user input...
        </div>
      </div>
    </div>
  );
}
