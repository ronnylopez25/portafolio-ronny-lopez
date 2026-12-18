import { useEffect, useRef } from 'react';

interface Point3D {
  x: number;
  y: number;
  z: number;
}

export function HeroCanvas3D() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animationId = 0;
    let width = (canvas.width = canvas.offsetWidth);
    let height = (canvas.height = canvas.offsetHeight);

    const mouse = { x: 0, y: 0, targetX: 0, targetY: 0 };

    // Icosahedron vertices for a crisp 3D tech core
    const phi = (1 + Math.sqrt(5)) / 2;
    const rawVertices: Point3D[] = [
      { x: -1, y: phi, z: 0 },
      { x: 1, y: phi, z: 0 },
      { x: -1, y: -phi, z: 0 },
      { x: 1, y: -phi, z: 0 },
      { x: 0, y: -1, z: phi },
      { x: 0, y: 1, z: phi },
      { x: 0, y: -1, z: -phi },
      { x: 0, y: 1, z: -phi },
      { x: phi, y: 0, z: -1 },
      { x: phi, y: 0, z: 1 },
      { x: -phi, y: 0, z: -1 },
      { x: -phi, y: 0, z: 1 },
    ];

    const edges: [number, number][] = [];
    for (let i = 0; i < rawVertices.length; i++) {
      for (let j = i + 1; j < rawVertices.length; j++) {
        const dx = rawVertices[i].x - rawVertices[j].x;
        const dy = rawVertices[i].y - rawVertices[j].y;
        const dz = rawVertices[i].z - rawVertices[j].z;
        const dist = Math.sqrt(dx * dx + dy * dy + dz * dz);
        if (dist < 2.1) {
          edges.push([i, j]);
        }
      }
    }

    // Orbiting particles in 3D space
    const particles = Array.from({ length: 58 }, (_, i) => {
      const theta = (i / 58) * Math.PI * 2 * 3;
      const radius = 2.1 + (i % 5) * 0.45;
      return {
        x: Math.cos(theta) * radius,
        y: ((i % 11) - 5) * 0.35,
        z: Math.sin(theta) * radius,
        size: 1.4 + (i % 3) * 0.7,
      };
    });

    const handleResize = () => {
      if (!canvas) return;
      width = canvas.width = canvas.offsetWidth;
      height = canvas.height = canvas.offsetHeight;
    };

    const handleMouseMove = (e: MouseEvent) => {
      const rect = canvas.getBoundingClientRect();
      mouse.targetX = ((e.clientX - rect.left) / Math.max(rect.width, 1) - 0.5) * 1.1;
      mouse.targetY = ((e.clientY - rect.top) / Math.max(rect.height, 1) - 0.5) * 1.1;
    };

    window.addEventListener('resize', handleResize);
    window.addEventListener('mousemove', handleMouseMove);

    let angleY = 0;
    let angleX = 0.25;

    const rotate = (p: Point3D, ax: number, ay: number): Point3D => {
      const cosY = Math.cos(ay);
      const sinY = Math.sin(ay);
      const x1 = p.x * cosY - p.z * sinY;
      const z1 = p.z * cosY + p.x * sinY;

      const cosX = Math.cos(ax);
      const sinX = Math.sin(ax);
      const y2 = p.y * cosX - z1 * sinX;
      const z2 = z1 * cosX + p.y * sinX;

      return { x: x1, y: y2, z: z2 };
    };

    const render = () => {
      ctx.clearRect(0, 0, width, height);

      mouse.x += (mouse.targetX - mouse.x) * 0.05;
      mouse.y += (mouse.targetY - mouse.y) * 0.05;

      angleY += 0.0045;
      angleX = 0.25 + mouse.y * 0.65;
      const effectiveY = angleY + mouse.x * 0.85;

      const centerX = width > 900 ? width * 0.73 : width * 0.5;
      const centerY = height * 0.48;
      const scale = Math.min(width, height) * (width > 900 ? 0.16 : 0.13);
      const fov = 5.5;

      // Ambient radial glow behind 3D polyhedron
      const grad = ctx.createRadialGradient(centerX, centerY, 10, centerX, centerY, scale * 2.5);
      grad.addColorStop(0, 'rgba(6, 182, 212, 0.16)');
      grad.addColorStop(0.5, 'rgba(16, 185, 129, 0.06)');
      grad.addColorStop(1, 'rgba(5, 8, 17, 0)');
      ctx.fillStyle = grad;
      ctx.fillRect(0, 0, width, height);

      // Project polyhedron vertices
      const projected = rawVertices.map((v) => {
        const r = rotate(v, angleX, effectiveY);
        const factor = fov / (fov + r.z);
        return {
          px: centerX + r.x * scale * factor,
          py: centerY + r.y * scale * factor,
          z: r.z,
          factor,
        };
      });

      // Draw edges
      for (const [a, b] of edges) {
        const pa = projected[a];
        const pb = projected[b];
        const depthAlpha = Math.max(0.14, Math.min(0.75, (pa.factor + pb.factor) * 0.42));
        ctx.beginPath();
        ctx.moveTo(pa.px, pa.py);
        ctx.lineTo(pb.px, pb.py);
        ctx.strokeStyle = `rgba(34, 211, 238, ${depthAlpha.toFixed(3)})`;
        ctx.lineWidth = 1.25;
        ctx.stroke();
      }

      // Draw vertex nodes
      for (const p of projected) {
        ctx.beginPath();
        ctx.arc(p.px, p.py, 2.8 * p.factor, 0, Math.PI * 2);
        ctx.fillStyle = 'rgba(16, 185, 129, 0.9)';
        ctx.fill();
      }

      // Draw orbiting 3D particles
      for (const pt of particles) {
        const r = rotate(pt, angleX * 0.7, -effectiveY * 0.65);
        const factor = fov / (fov + r.z);
        const px = centerX + r.x * scale * factor;
        const py = centerY + r.y * scale * factor;
        const alpha = Math.max(0.12, Math.min(0.65, factor * 0.5));
        ctx.beginPath();
        ctx.arc(px, py, pt.size * factor, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(125, 211, 252, ${alpha.toFixed(3)})`;
        ctx.fill();
      }

      animationId = requestAnimationFrame(render);
    };

    render();

    return () => {
      cancelAnimationFrame(animationId);
      window.removeEventListener('resize', handleResize);
      window.removeEventListener('mousemove', handleMouseMove);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 h-full w-full opacity-85"
    />
  );
}
