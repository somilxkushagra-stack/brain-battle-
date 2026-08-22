import React, { useEffect, useRef } from 'react';

export const CyberBackground: React.FC = () => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animationFrameId: number;
    let width = (canvas.width = window.innerWidth);
    let height = (canvas.height = window.innerHeight);

    const handleResize = () => {
      if (!canvas) return;
      width = canvas.width = window.innerWidth;
      height = canvas.height = window.innerHeight;
    };

    window.addEventListener('resize', handleResize);

    // Floating cherry blossom petals & neural constellation nodes
    interface Petal {
      x: number;
      y: number;
      size: number;
      speedX: number;
      speedY: number;
      rotation: number;
      rotSpeed: number;
      opacity: number;
      color: string;
    }

    interface Node {
      x: number;
      y: number;
      vx: number;
      vy: number;
      radius: number;
      color: string;
    }

    const petalCount = Math.min(30, Math.floor((width * height) / 32000));
    const petals: Petal[] = [];
    const petalColors = [
      'rgba(251, 113, 133, 0.45)', // rose-400
      'rgba(244, 114, 182, 0.5)',  // pink-400
      'rgba(249, 168, 212, 0.55)', // pink-300
      'rgba(253, 224, 71, 0.3)',   // golden pollen
      'rgba(255, 228, 230, 0.6)'   // soft blossom white-pink
    ];

    for (let i = 0; i < petalCount; i++) {
      petals.push({
        x: Math.random() * width,
        y: Math.random() * height,
        size: Math.random() * 8 + 6,
        speedX: Math.sin(Math.random() * Math.PI) * 0.8 + 0.3,
        speedY: Math.random() * 0.7 + 0.4,
        rotation: Math.random() * 360,
        rotSpeed: (Math.random() - 0.5) * 1.5,
        opacity: Math.random() * 0.4 + 0.3,
        color: petalColors[Math.floor(Math.random() * petalColors.length)]
      });
    }

    const nodeCount = Math.min(25, Math.floor((width * height) / 38000));
    const nodes: Node[] = [];
    const nodeColors = [
      'rgba(244, 114, 182, 0.4)',
      'rgba(251, 113, 133, 0.35)',
      'rgba(217, 119, 6, 0.25)',
      'rgba(147, 51, 234, 0.2)'
    ];

    for (let i = 0; i < nodeCount; i++) {
      nodes.push({
        x: Math.random() * width,
        y: Math.random() * height,
        vx: (Math.random() - 0.5) * 0.3,
        vy: (Math.random() - 0.5) * 0.3,
        radius: Math.random() * 2 + 1.2,
        color: nodeColors[Math.floor(Math.random() * nodeColors.length)]
      });
    }

    const render = () => {
      ctx.clearRect(0, 0, width, height);

      // Draw and connect subtle neural nodes
      for (let i = 0; i < nodes.length; i++) {
        const n1 = nodes[i];
        n1.x += n1.vx;
        n1.y += n1.vy;

        if (n1.x < 0 || n1.x > width) n1.vx *= -1;
        if (n1.y < 0 || n1.y > height) n1.vy *= -1;

        ctx.beginPath();
        ctx.arc(n1.x, n1.y, n1.radius, 0, Math.PI * 2);
        ctx.fillStyle = n1.color;
        ctx.fill();

        for (let j = i + 1; j < nodes.length; j++) {
          const n2 = nodes[j];
          const dx = n1.x - n2.x;
          const dy = n1.y - n2.y;
          const dist = Math.sqrt(dx * dx + dy * dy);

          if (dist < 120) {
            ctx.beginPath();
            ctx.moveTo(n1.x, n1.y);
            ctx.lineTo(n2.x, n2.y);
            const alpha = (1 - dist / 120) * 0.12;
            ctx.strokeStyle = `rgba(244, 114, 182, ${alpha})`;
            ctx.lineWidth = 0.8;
            ctx.stroke();
          }
        }
      }

      // Draw drifting cherry blossom petals
      for (let i = 0; i < petals.length; i++) {
        const p = petals[i];
        p.x += p.speedX;
        p.y += p.speedY;
        p.rotation += p.rotSpeed;

        if (p.y > height + 20) {
          p.y = -20;
          p.x = Math.random() * width;
        }
        if (p.x > width + 20) {
          p.x = -20;
        }

        ctx.save();
        ctx.translate(p.x, p.y);
        ctx.rotate((p.rotation * Math.PI) / 180);

        ctx.beginPath();
        // Petal curved shape
        ctx.ellipse(0, 0, p.size, p.size * 0.6, 0, 0, Math.PI * 2);
        ctx.fillStyle = p.color;
        ctx.fill();
        ctx.restore();
      }

      animationFrameId = requestAnimationFrame(render);
    };

    render();

    return () => {
      window.removeEventListener('resize', handleResize);
      cancelAnimationFrame(animationFrameId);
    };
  }, []);

  return (
    <div className="fixed inset-0 pointer-events-none z-0 overflow-hidden">
      {/* Soft Linen background gradient with warm cherry blossom radiant glow */}
      <div className="absolute inset-0 bg-gradient-to-br from-[#faf4ee] via-[#fdf2f4] to-[#f8ede6]" />

      {/* Radiant ambient blossom light blooms */}
      <div className="absolute -top-32 -left-32 w-[600px] h-[600px] bg-rose-200/40 rounded-full blur-3xl" />
      <div className="absolute top-1/3 -right-40 w-[550px] h-[550px] bg-pink-200/45 rounded-full blur-3xl" />
      <div className="absolute -bottom-32 left-1/4 w-[650px] h-[650px] bg-amber-100/60 rounded-full blur-3xl" />
      
      {/* Soft Linen Grid */}
      <div className="absolute inset-0 cyber-grid opacity-60" />
      
      {/* Canvas for floating petals & synaptic links */}
      <canvas ref={canvasRef} className="absolute inset-0 w-full h-full" />
    </div>
  );
};
