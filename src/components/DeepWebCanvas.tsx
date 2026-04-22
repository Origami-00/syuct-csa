import { useRef, useEffect } from 'react';

export default function DeepWebCanvas() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let width = 0;
    let height = 0;
    let dpr = 1;
    let spacing = 20;
    let cols = 0;
    let rows = 0;
    let cellSize = 20;
    let time = 0;
    let resizePending = true;
    const mouse = { x: -1, y: -1 };
    let baseRadius = 120;
    let pulseScale = 1;

    const asciiGradient = ' .:-=+*#%@'.split('');

    function resize() {
      resizePending = false;
      width = window.innerWidth;
      height = window.innerHeight;
      dpr = window.devicePixelRatio || 1;
      canvas!.width = width * dpr;
      canvas!.height = height * dpr;
      ctx!.scale(dpr, dpr);
      const base = Math.max(width, height);
      spacing = Math.max(20, Math.floor(base / 40));
      cols = Math.ceil(width / spacing) + 1;
      rows = Math.ceil(height / spacing) + 1;
      cellSize = spacing;
      baseRadius = Math.min(width, height) * 0.12;
    }

    function drawGrid(t: number, frequency: number, amplitude: number) {
      ctx!.save();
      for (let i = 0; i < rows; i++) {
        const y = i * spacing;
        let lineWidth: number;
        let alpha: number;
        let color: string;
        if (i % 5 === 0) {
          lineWidth = 1;
          alpha = 0.3 + Math.sin(t * 0.002 + i) * 0.15;
          color = `rgba(0, 229, 255, ${alpha})`;
        } else {
          lineWidth = 0.5;
          alpha = 0.15 + Math.sin(t * 0.003 + i) * 0.1;
          color = `rgba(245, 166, 35, ${alpha})`;
        }
        ctx!.lineWidth = lineWidth;
        ctx!.strokeStyle = color;
        ctx!.beginPath();
        const segments = cols;
        const pointsPerSegment = 5;
        const totalPoints = segments * pointsPerSegment;
        for (let p = 0; p <= totalPoints; p++) {
          const tt = p / totalPoints;
          const x = tt * width;
          const wave1 = Math.sin(tt * Math.PI * 2 * 2 + t * 0.001) * amplitude;
          const wave2 = Math.sin(x * frequency + t * 0.002) * amplitude * 0.5;
          const yOffset = y + wave1 + wave2;
          if (p === 0) {
            ctx!.moveTo(x, yOffset);
          } else {
            ctx!.lineTo(x, yOffset);
          }
        }
        ctx!.stroke();
        ctx!.beginPath();
      }
      ctx!.restore();
    }

    function drawAscii(t: number) {
      ctx!.font = `${cellSize * 0.6}px "JetBrains Mono", monospace`;
      for (let row = 0; row < rows; row++) {
        for (let col = 0; col < cols; col++) {
          const x = col * cellSize + cellSize / 2;
          const y = row * cellSize + cellSize / 2;
          const noise1 = Math.sin(x * 0.01 + t * 0.001) * Math.cos(y * 0.01 + t * 0.0015);
          const noise2 = Math.sin(x * 0.02 - t * 0.002) * Math.cos(y * 0.015 + t * 0.001);
          const noise = noise1 * 0.6 + noise2 * 0.4;
          const charIndex = Math.floor((noise + 1) * 0.5 * asciiGradient.length) % asciiGradient.length;
          const brightness = (noise + 1) * 0.5;
          const char = asciiGradient[charIndex];

          ctx!.textAlign = 'center';
          ctx!.textBaseline = 'middle';
          ctx!.fillStyle = `rgba(255, 255, 255, ${0.15 + brightness * 0.5})`;

          if (brightness > 0.5) {
            ctx!.fillStyle = `rgba(0, 229, 255, ${0.4 + brightness * 0.6})`;
            ctx!.shadowBlur = 8;
            ctx!.shadowColor = 'rgba(0, 229, 255, 0.5)';
          }

          ctx!.fillText(char, x, y);
          ctx!.shadowBlur = 0;
        }
      }
    }

    function drawMouseHighlight() {
      if (mouse.x < 0 || mouse.y < 0) return;
      const radius = baseRadius * pulseScale;

      const glassGradient = ctx!.createRadialGradient(
        mouse.x, mouse.y, 0,
        mouse.x, mouse.y, radius * 0.8
      );
      glassGradient.addColorStop(0, 'rgba(255, 255, 255, 0.1)');
      glassGradient.addColorStop(0.3, 'rgba(200, 240, 255, 0.05)');
      glassGradient.addColorStop(0.7, 'rgba(0, 229, 255, 0.15)');
      glassGradient.addColorStop(1, 'rgba(0, 229, 255, 0)');

      ctx!.save();
      ctx!.beginPath();
      ctx!.arc(mouse.x, mouse.y, radius, 0, Math.PI * 2);
      ctx!.clip();
      ctx!.fillStyle = glassGradient;
      ctx!.fill();

      const edgeGradient = ctx!.createRadialGradient(
        mouse.x, mouse.y, radius * 0.7,
        mouse.x, mouse.y, radius
      );
      edgeGradient.addColorStop(0, 'rgba(0, 229, 255, 0)');
      edgeGradient.addColorStop(0.8, 'rgba(0, 229, 255, 0.4)');
      edgeGradient.addColorStop(1, 'rgba(0, 229, 255, 0.8)');
      ctx!.strokeStyle = edgeGradient;
      ctx!.lineWidth = 3;
      ctx!.beginPath();
      ctx!.arc(mouse.x, mouse.y, radius, 0, Math.PI * 2);
      ctx!.stroke();
      ctx!.restore();
    }

    function animate() {
      if (resizePending) resize();

      const frequency = 0.0005 + Math.sin(time * 0.001) * 0.0001;
      const amplitude = height * (0.05 + Math.sin(time * 0.002) * 0.005);

      pulseScale = 1 + Math.sin(time * 0.005) * 0.05;

      ctx!.clearRect(0, 0, width, height);
      drawGrid(time, frequency, amplitude);
      drawAscii(time);
      drawMouseHighlight();

      time += 16;
      requestAnimationFrame(animate);
    }

    function onResize() {
      resizePending = true;
    }

    function onMouseMove(e: MouseEvent) {
      mouse.x = e.clientX;
      mouse.y = e.clientY;
    }

    window.addEventListener('resize', onResize);
    window.addEventListener('mousemove', onMouseMove, { passive: true });

    resize();
    requestAnimationFrame(animate);

    return () => {
      window.removeEventListener('resize', onResize);
      window.removeEventListener('mousemove', onMouseMove);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      style={{
        position: 'fixed',
        top: 0,
        left: 0,
        width: '100%',
        height: '100%',
        zIndex: 1,
        pointerEvents: 'none',
      }}
    />
  );
}
