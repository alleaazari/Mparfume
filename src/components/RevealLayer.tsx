import React, { useRef, useEffect, useCallback } from 'react';
import revealImage from '../assets/perfume_8.png';

interface RevealLayerProps {
  mouseX: number;
  mouseY: number;
  active: boolean;
}

const RADIUS = 260;

const RevealLayer: React.FC<RevealLayerProps> = ({ mouseX, mouseY, active }) => {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);
  const maskRef = useRef<string>('');
  const rafRef = useRef<number>(0);

  const drawMask = useCallback(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    ctx.clearRect(0, 0, canvas.width, canvas.height);

    const gradient = ctx.createRadialGradient(
      mouseX, mouseY, 0,
      mouseX, mouseY, RADIUS
    );
    gradient.addColorStop(0, 'rgba(255,255,255,1)');
    gradient.addColorStop(0.6, 'rgba(255,255,255,0.85)');
    gradient.addColorStop(1, 'rgba(255,255,255,0)');

    ctx.fillStyle = gradient;
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    const dataURL = canvas.toDataURL('image/png');
    maskRef.current = dataURL;

    const container = containerRef.current;
    if (container) {
      container.style.webkitMaskImage = `url(${dataURL})`;
      container.style.maskImage = `url(${dataURL})`;
    }
  }, [mouseX, mouseY]);

  useEffect(() => {
    const container = containerRef.current;
    if (!active) {
      if (container) {
        container.style.webkitMaskImage = 'radial-gradient(circle, rgba(0,0,0,0) 0%, rgba(0,0,0,0) 100%)';
        container.style.maskImage = 'radial-gradient(circle, rgba(0,0,0,0) 0%, rgba(0,0,0,0) 100%)';
      }
      return;
    }
    rafRef.current = requestAnimationFrame(drawMask);
    return () => cancelAnimationFrame(rafRef.current);
  }, [drawMask, active]);

  const handleResize = useCallback(() => {
    const canvas = canvasRef.current;
    if (!canvas || !canvas.parentElement) return;
    canvas.width = canvas.parentElement.offsetWidth;
    canvas.height = canvas.parentElement.offsetHeight;
  }, []);

  useEffect(() => {
    handleResize();
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, [handleResize]);

  return (
    <>
      <canvas
        ref={canvasRef}
        className="absolute inset-0 w-full h-full pointer-events-none"
        style={{ display: 'none' }}
      />
      <div
        ref={containerRef}
        className="absolute inset-0 z-30"
        style={{
          maskRepeat: 'no-repeat',
          WebkitMaskRepeat: 'no-repeat',
          maskSize: '100% 100%',
          WebkitMaskSize: '100% 100%',
          opacity: 1,
          transition: active ? 'none' : 'mask-image 0.5s ease, -webkit-mask-image 0.5s ease',
        }}
      >
        <img
          src={revealImage}
          alt="Spotlight reveal"
          className="absolute inset-0 w-full h-full object-cover"
          draggable={false}
        />
      </div>
    </>
  );
};

export default RevealLayer;
