import { useEffect, useRef, useState } from 'react';
import { GameConfig, GameObject, Player } from '../types';

interface GameCanvasProps {
  config: GameConfig;
  onGameOver: (score: number) => void;
  isPaused: boolean;
}

export default function GameCanvas({ config, onGameOver, isPaused }: GameCanvasProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [score, setScore] = useState(0);
  const requestRef = useRef<number>(null);
  
  // Game state refs (to avoid closure staleness in loop)
  const playerRef = useRef<Player>({
    x: 50,
    y: 200,
    vy: 0,
    width: 30,
    height: 30
  });
  
  const obstaclesRef = useRef<GameObject[]>([]);
  const frameCountRef = useRef(0);
  const scoreRef = useRef(0);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const handleResize = () => {
      const container = canvas.parentElement;
      if (container) {
        canvas.width = container.clientWidth;
        canvas.height = container.clientHeight;
      }
    };

    window.addEventListener('resize', handleResize);
    handleResize();

    const update = () => {
      if (isPaused) {
        requestRef.current = requestAnimationFrame(update);
        return;
      }

      frameCountRef.current++;
      
      // Update score
      scoreRef.current += 1;
      setScore(Math.floor(scoreRef.current / 10));

      // Player physics
      const player = playerRef.current;
      player.vy += config.gravity;
      player.y += player.vy;

      // Boundaries
      if (player.y < 0) {
        player.y = 0;
        player.vy = 0;
      }
      if (player.y + player.height > canvas.height) {
        player.y = canvas.height - player.height;
        player.vy = 0;
      }

      // Obstacles
      if (frameCountRef.current % Math.max(10, 100 - config.spawnRate) === 0) {
        const h = 50 + Math.random() * 150;
        obstaclesRef.current.push({
          id: Math.random().toString(),
          x: canvas.width,
          y: Math.random() < 0.5 ? 0 : canvas.height - h,
          width: 40,
          height: h,
          color: config.primaryColor
        });
      }

      obstaclesRef.current.forEach(obs => {
        obs.x -= config.speed;
        
        // Collision
        if (
          player.x < obs.x + obs.width &&
          player.x + player.width > obs.x &&
          player.y < obs.y + obs.height &&
          player.y + player.height > obs.y
        ) {
          onGameOver(Math.floor(scoreRef.current / 10));
          obstaclesRef.current = [];
          scoreRef.current = 0;
          player.y = canvas.height / 2;
          player.vy = 0;
        }
      });

      obstaclesRef.current = obstaclesRef.current.filter(obs => obs.x + obs.width > 0);

      // Draw
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      
      // Draw Grid (Background)
      ctx.strokeStyle = 'rgba(0, 255, 0, 0.05)';
      ctx.lineWidth = 1;
      for (let i = 0; i < canvas.width; i += 40) {
        ctx.beginPath();
        ctx.moveTo(i, 0);
        ctx.lineTo(i, canvas.height);
        ctx.stroke();
      }
      for (let i = 0; i < canvas.height; i += 40) {
        ctx.beginPath();
        ctx.moveTo(0, i);
        ctx.lineTo(canvas.width, i);
        ctx.stroke();
      }

      // Draw Player
      ctx.fillStyle = '#FFFFFF';
      ctx.shadowBlur = 20;
      ctx.shadowColor = '#00D2FF';
      ctx.beginPath();
      ctx.moveTo(player.x, player.y + player.height / 2);
      ctx.lineTo(player.x + player.width, player.y);
      ctx.lineTo(player.x + player.width, player.y + player.height);
      ctx.closePath();
      ctx.fill();
      ctx.shadowBlur = 0;

      // Draw Obstacles
      obstaclesRef.current.forEach(obs => {
        ctx.fillStyle = obs.color;
        ctx.shadowBlur = 15;
        ctx.shadowColor = obs.color;
        ctx.fillRect(obs.x, obs.y, obs.width, obs.height);
        ctx.shadowBlur = 0;
      });

      requestRef.current = requestAnimationFrame(update);
    };

    requestRef.current = requestAnimationFrame(update);

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.code === 'Space' || e.code === 'ArrowUp') {
        playerRef.current.vy = -8;
      }
    };

    window.addEventListener('keydown', handleKeyDown);

    return () => {
      if (requestRef.current) cancelAnimationFrame(requestRef.current);
      window.removeEventListener('resize', handleResize);
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [config, isPaused, onGameOver]);

  return (
    <div className="relative w-full h-full bg-neutral-900 overflow-hidden border border-neutral-800 rounded-lg shadow-2xl">
      <canvas ref={canvasRef} className="block w-full h-full" />
      <div className="absolute top-4 left-4 font-mono text-emerald-500 text-sm tracking-widest uppercase">
        System_Score: {score.toString().padStart(6, '0')}
      </div>
      <div className="absolute top-4 right-4 font-mono text-emerald-500/50 text-[10px] uppercase">
        Buffer: Stable // 60fps
      </div>
    </div>
  );
}
