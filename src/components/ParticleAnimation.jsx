import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

// --- Helper Classes (Can be in the same file or a separate utility file) ---

class Vector {
  constructor(x, y) {
    this.x = x;
    this.y = y;
  }
  distanceTo(v) {
    const dx = this.x - v.x;
    const dy = this.y - v.y;
    return Math.sqrt(dx * dx + dy * dy);
  }
  clone() {
    return new Vector(this.x, this.y);
  }
}

class Particle {
  constructor(target, origin, color, size) {
    this.target = target;
    this.origin = origin;
    this.current = origin.clone();
    this.color = color;
    this.size = size;
    this.delay = Math.random() * 300;
    this.startTime = Date.now();
    this.velocity = new Vector(0, 0);
  }

  update(mousePosition, repulsionForce) {
    if (Date.now() - this.startTime < this.delay) {
      return;
    }
    const dx = this.target.x - this.current.x;
    const dy = this.target.y - this.current.y;
    this.velocity.x += dx * 0.01;
    this.velocity.y += dy * 0.01;

    if (mousePosition) {
      const mouseDistance = this.current.distanceTo(mousePosition);
      if (mouseDistance < repulsionForce) {
        const angle = Math.atan2(this.current.y - mousePosition.y, this.current.x - mousePosition.x);
        const force = (repulsionForce - mouseDistance) * 0.05;
        this.velocity.x += Math.cos(angle) * force;
        this.velocity.y += Math.sin(angle) * force;
      }
    }

    this.velocity.x *= 0.95;
    this.velocity.y *= 0.95;
    this.current.x += this.velocity.x;
    this.current.y += this.velocity.y;
  }

  draw(ctx) {
    ctx.fillStyle = this.color;
    ctx.beginPath();
    ctx.arc(this.current.x, this.current.y, this.size, 0, Math.PI * 2);
    ctx.fill();
  }
}

// --- Reusable Animation Component ---
// File: components/ParticleAnimation.js

export default function ParticleAnimation({ text, onAnimationComplete }) {
  const canvasRef = useRef(null);
  const [isExiting, setIsExiting] = useState(false);
  const animationFrameId = useRef();

  useEffect(() => {
    if (!canvasRef.current) return;

    const canvas = canvasRef.current;
    const ctx = canvas.getContext('2d');
    let particles = [];
    let mouse = null;

    const resizeCanvas = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };

    const init = () => {
      resizeCanvas();
      const FONT_SIZE = Math.min(canvas.width * 0.2, 180);
      ctx.font = `bold ${FONT_SIZE}px 'Helvetica', sans-serif`;
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillStyle = '#fff';
      ctx.fillText(text, canvas.width / 2, canvas.height / 2);

      const imageData = ctx.getImageData(0, 0, canvas.width, canvas.height);
      particles = [];
      const DENSITY = 4;

      for (let y = 0; y < imageData.height; y += DENSITY) {
        for (let x = 0; x < imageData.width; x += DENSITY) {
          const index = (y * imageData.width + x) * 4;
          if (imageData.data[index + 3] > 128) {
            const target = new Vector(x, y);
            const origin = new Vector(
              canvas.width / 2 + (Math.random() - 0.5) * canvas.width,
              canvas.height / 2 + (Math.random() - 0.5) * canvas.height
            );
            const color = `rgba(255, 255, 255, ${Math.random() * 0.5 + 0.5})`;
            const size = Math.random() * 1.5 + 0.5;
            particles.push(new Particle(target, origin, color, size));
          }
        }
      }
      ctx.clearRect(0, 0, canvas.width, canvas.height);
    };

    const animate = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      particles.forEach(p => {
        p.update(mouse, 100);
        p.draw(ctx);
      });
      animationFrameId.current = requestAnimationFrame(animate);
    };

    const handleMouseMove = (e) => {
      if (!mouse) mouse = new Vector(0, 0);
      mouse.x = e.clientX;
      mouse.y = e.clientY;
    };

    init();
    animate();

    const exitTimeout = setTimeout(() => setIsExiting(true), 6000);
    window.addEventListener('resize', init);
    window.addEventListener('mousemove', handleMouseMove);

    return () => {
      window.removeEventListener('resize', init);
      window.removeEventListener('mousemove', handleMouseMove);
      cancelAnimationFrame(animationFrameId.current);
      clearTimeout(exitTimeout);
    };
  }, [text]);

  return (
    <AnimatePresence onExitComplete={onAnimationComplete}>
      {!isExiting && (
        <motion.div
          className="fixed inset-0 z-50 bg-gray-900"
          exit={{ opacity: 0, transition: { duration: 1.4, ease: 'easeInOut' } }}
        >
          <canvas ref={canvasRef} />
        </motion.div>
      )}
    </AnimatePresence>
  );
};