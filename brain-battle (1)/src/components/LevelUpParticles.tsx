import React, { useEffect, useRef } from 'react';

interface Particle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  size: number;
  color: string;
  alpha: number;
  life: number;
  maxLife: number;
  rotation: number;
  vRotation: number;
  shape: 'circle' | 'petal' | 'star' | 'spark';
}

interface LevelUpParticlesProps {
  trigger: boolean;
  level: number;
  onComplete?: () => void;
  className?: string;
}

export const LevelUpParticles: React.FC<LevelUpParticlesProps> = ({
  trigger,
  level,
  onComplete,
  className = ''
}) => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    if (!trigger) return;

    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    // Set canvas dimensions
    const updateSize = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };
    updateSize();

    const particles: Particle[] = [];
    const colors = [
      '#ec4899', // Pink-500
      '#f43f5e', // Rose-500
      '#f59e0b', // Amber-500
      '#eab308', // Yellow-500
      '#a855f7', // Purple-500
      '#38bdf8', // Sky-400
      '#ffffff'  // Pure Spark White
    ];

    const centerX = canvas.width / 2;
    const centerY = canvas.height * 0.45;

    // Generate 160 explosive particles
    const particleCount = 180;
    for (let i = 0; i < particleCount; i++) {
      const angle = (Math.PI * 2 * i) / particleCount + (Math.random() - 0.5) * 0.5;
      const speed = 4 + Math.random() * 14;
      const shapes: ('circle' | 'petal' | 'star' | 'spark')[] = ['circle', 'petal', 'star', 'spark'];
      const shape = shapes[Math.floor(Math.random() * shapes.length)];
      const maxLife = 60 + Math.random() * 50;

      particles.push({
        x: centerX + (Math.random() - 0.5) * 20,
        y: centerY + (Math.random() - 0.5) * 20,
        vx: Math.cos(angle) * speed,
        vy: Math.sin(angle) * speed - 3.5, // upward bias
        size: 4 + Math.random() * 9,
        color: colors[Math.floor(Math.random() * colors.length)],
        alpha: 1,
        life: 0,
        maxLife,
        rotation: Math.random() * Math.PI * 2,
        vRotation: (Math.random() - 0.5) * 0.25,
        shape
      });
    }

    // Shockwave expansion circles
    let shockwaveRadius1 = 0;
    let shockwaveRadius2 = 0;
    let shockwaveAlpha = 1;

    let animationFrameId: number;

    const render = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);

      // Render expanding shockwave glow rings
      if (shockwaveAlpha > 0.01) {
        shockwaveRadius1 += 12;
        shockwaveRadius2 += 18;
        shockwaveAlpha = Math.max(0, shockwaveAlpha - 0.025);

        ctx.save();
        ctx.beginPath();
        ctx.arc(centerX, centerY, shockwaveRadius1, 0, Math.PI * 2);
        ctx.strokeStyle = `rgba(244, 63, 94, ${shockwaveAlpha * 0.8})`;
        ctx.lineWidth = 4;
        ctx.stroke();

        ctx.beginPath();
        ctx.arc(centerX, centerY, shockwaveRadius2, 0, Math.PI * 2);
        ctx.strokeStyle = `rgba(245, 158, 11, ${shockwaveAlpha * 0.6})`;
        ctx.lineWidth = 2;
        ctx.stroke();
        ctx.restore();
      }

      let aliveCount = 0;

      for (let i = 0; i < particles.length; i++) {
        const p = particles[i];
        p.life++;

        if (p.life < p.maxLife) {
          aliveCount++;

          // Physics update
          p.x += p.vx;
          p.y += p.vy;
          p.vy += 0.22; // gravity
          p.vx *= 0.98; // air drag
          p.rotation += p.vRotation;

          // Alpha fade out near end of life
          p.alpha = 1 - (p.life / p.maxLife);

          ctx.save();
          ctx.translate(p.x, p.y);
          ctx.rotate(p.rotation);
          ctx.globalAlpha = Math.max(0, p.alpha);

          if (p.shape === 'petal') {
            // Sakura blossom petal shape
            ctx.fillStyle = p.color;
            ctx.beginPath();
            ctx.ellipse(0, 0, p.size * 1.5, p.size * 0.7, 0, 0, Math.PI * 2);
            ctx.fill();
          } else if (p.shape === 'star') {
            // 4-point radiant star
            ctx.fillStyle = p.color;
            ctx.beginPath();
            const s = p.size;
            ctx.moveTo(0, -s * 1.5);
            ctx.lineTo(s * 0.4, -s * 0.4);
            ctx.lineTo(s * 1.5, 0);
            ctx.lineTo(s * 0.4, s * 0.4);
            ctx.lineTo(0, s * 1.5);
            ctx.lineTo(-s * 0.4, s * 0.4);
            ctx.lineTo(-s * 1.5, 0);
            ctx.lineTo(-s * 0.4, -s * 0.4);
            ctx.closePath();
            ctx.fill();
          } else if (p.shape === 'spark') {
            // High glow diamond spark
            ctx.fillStyle = '#ffffff';
            ctx.shadowColor = p.color;
            ctx.shadowBlur = 10;
            ctx.beginPath();
            ctx.rect(-p.size / 2, -p.size / 2, p.size, p.size);
            ctx.fill();
          } else {
            // Classic circular glowing particle
            ctx.fillStyle = p.color;
            ctx.shadowColor = p.color;
            ctx.shadowBlur = 6;
            ctx.beginPath();
            ctx.arc(0, 0, p.size, 0, Math.PI * 2);
            ctx.fill();
          }

          ctx.restore();
        }
      }

      if (aliveCount > 0 || shockwaveAlpha > 0.01) {
        animationFrameId = requestAnimationFrame(render);
      } else {
        ctx.clearRect(0, 0, canvas.width, canvas.height);
        if (onComplete) onComplete();
      }
    };

    animationFrameId = requestAnimationFrame(render);

    return () => {
      cancelAnimationFrame(animationFrameId);
    };
  }, [trigger, onComplete]);

  if (!trigger) return null;

  return (
    <canvas
      ref={canvasRef}
      className={`fixed inset-0 pointer-events-none z-50 ${className}`}
    />
  );
};
