import React, { useEffect, useRef } from 'react';
import { useTheme } from '../context/ThemeContext';

const SpaceBackground = () => {
  const canvasRef = useRef(null);
  const { isDark } = useTheme();

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animationFrameId = null;
    let isPaused = document.hidden;

    const mediaQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
    let prefersReducedMotion = mediaQuery.matches;

    const handleMotionPreferenceChange = (e) => {
      prefersReducedMotion = e.matches;
      if (prefersReducedMotion) {
        if (animationFrameId) {
          cancelAnimationFrame(animationFrameId);
          animationFrameId = null;
        }
        drawFrame(performance.now());
      } else if (!isPaused) {
        animationFrameId = requestAnimationFrame(renderLoop);
      }
    };
    mediaQuery.addEventListener('change', handleMotionPreferenceChange);

    let width = 0;
    let height = 0;

    // Star data
    let stars = [];
    const numStars = 120;

    // 2 slow-drifting planets
    const planet1 = {
      xRatio: 0.18,
      yRatio: 0.28,
      radius: 36,
      vx: 0.00003, // slow drift ratio per ms
      vy: 0.000015,
      type: 'moon',
    };

    const planet2 = {
      xRatio: 0.82,
      yRatio: 0.68,
      radius: 54,
      vx: -0.00002,
      vy: -0.000025,
      type: 'ringed',
    };

    const initStars = (w, h) => {
      stars = [];
      for (let i = 0; i < numStars; i++) {
        stars.push({
          x: Math.random() * w,
          y: Math.random() * h,
          radius: Math.random() * 1.5 + 0.5,
          baseOpacity: Math.random() * 0.5 + 0.3,
          twinkleSpeed: Math.random() * 0.002 + 0.0008,
          phase: Math.random() * Math.PI * 2,
        });
      }
    };

    const resize = () => {
      const dpr = window.devicePixelRatio || 1;
      width = window.innerWidth;
      height = window.innerHeight;
      canvas.width = width * dpr;
      canvas.height = height * dpr;
      ctx.setTransform(1, 0, 0, 1, 0, 0);
      ctx.scale(dpr, dpr);
      initStars(width, height);
    };

    resize();
    window.addEventListener('resize', resize);

    // Render helper for static frame or animated frame
    const drawFrame = (time) => {
      ctx.clearRect(0, 0, width, height);

      // Colors palette according to dark or light mode
      const bgGradient = ctx.createLinearGradient(0, 0, 0, height);
      if (isDark) {
        bgGradient.addColorStop(0, '#030712');
        bgGradient.addColorStop(0.5, '#090d1a');
        bgGradient.addColorStop(1, '#050816');
      } else {
        bgGradient.addColorStop(0, '#f8fafc');
        bgGradient.addColorStop(0.5, '#f1f5f9');
        bgGradient.addColorStop(1, '#e2e8f0');
      }
      ctx.fillStyle = bgGradient;
      ctx.fillRect(0, 0, width, height);

      // Draw Stars
      stars.forEach((star) => {
        const twinkle = prefersReducedMotion
          ? 0.7
          : 0.5 + 0.5 * Math.sin(time * star.twinkleSpeed + star.phase);
        const opacity = Math.min(1, Math.max(0.1, star.baseOpacity * twinkle));

        ctx.beginPath();
        ctx.arc(star.x, star.y, star.radius, 0, Math.PI * 2);
        if (isDark) {
          ctx.fillStyle = `rgba(224, 242, 254, ${opacity})`;
        } else {
          ctx.fillStyle = `rgba(51, 65, 85, ${opacity * 0.7})`;
        }
        ctx.fill();
      });

      // Update and draw Planet 1 (Crater/Atmosphere orb)
      if (!prefersReducedMotion) {
        planet1.xRatio = (planet1.xRatio + planet1.vx * 16) % 1;
        if (planet1.xRatio < 0) planet1.xRatio += 1;
        planet1.yRatio = (planet1.yRatio + planet1.vy * 16) % 1;
        if (planet1.yRatio < 0) planet1.yRatio += 1;
      }
      const p1X = planet1.xRatio * width;
      const p1Y = planet1.yRatio * height;

      // Planet 1 Glow
      const p1Glow = ctx.createRadialGradient(
        p1X,
        p1Y,
        planet1.radius * 0.8,
        p1X,
        p1Y,
        planet1.radius * 1.8
      );
      if (isDark) {
        p1Glow.addColorStop(0, 'rgba(59, 130, 246, 0.25)');
        p1Glow.addColorStop(1, 'rgba(59, 130, 246, 0)');
      } else {
        p1Glow.addColorStop(0, 'rgba(96, 165, 250, 0.25)');
        p1Glow.addColorStop(1, 'rgba(96, 165, 250, 0)');
      }
      ctx.fillStyle = p1Glow;
      ctx.beginPath();
      ctx.arc(p1X, p1Y, planet1.radius * 1.8, 0, Math.PI * 2);
      ctx.fill();

      // Planet 1 Body
      const p1Body = ctx.createRadialGradient(
        p1X - planet1.radius * 0.35,
        p1Y - planet1.radius * 0.35,
        planet1.radius * 0.1,
        p1X,
        p1Y,
        planet1.radius
      );
      if (isDark) {
        p1Body.addColorStop(0, '#93c5fd');
        p1Body.addColorStop(0.5, '#3b82f6');
        p1Body.addColorStop(1, '#1e3a8a');
      } else {
        p1Body.addColorStop(0, '#bfdbfe');
        p1Body.addColorStop(0.6, '#60a5fa');
        p1Body.addColorStop(1, '#2563eb');
      }
      ctx.fillStyle = p1Body;
      ctx.beginPath();
      ctx.arc(p1X, p1Y, planet1.radius, 0, Math.PI * 2);
      ctx.fill();

      // Update and draw Planet 2 (Ringed planet)
      if (!prefersReducedMotion) {
        planet2.xRatio = (planet2.xRatio + planet2.vx * 16) % 1;
        if (planet2.xRatio < 0) planet2.xRatio += 1;
        planet2.yRatio = (planet2.yRatio + planet2.vy * 16) % 1;
        if (planet2.yRatio < 0) planet2.yRatio += 1;
      }
      const p2X = planet2.xRatio * width;
      const p2Y = planet2.yRatio * height;

      // Planet 2 Back Ring Arc
      ctx.save();
      ctx.translate(p2X, p2Y);
      ctx.rotate(-0.35); // tilt angle
      ctx.beginPath();
      ctx.ellipse(0, 0, planet2.radius * 2.1, planet2.radius * 0.55, 0, Math.PI, Math.PI * 2);
      ctx.strokeStyle = isDark ? 'rgba(196, 181, 253, 0.4)' : 'rgba(139, 92, 246, 0.4)';
      ctx.lineWidth = 6;
      ctx.stroke();
      ctx.restore();

      // Planet 2 Body
      const p2Body = ctx.createRadialGradient(
        p2X - planet2.radius * 0.3,
        p2Y - planet2.radius * 0.3,
        planet2.radius * 0.1,
        p2X,
        p2Y,
        planet2.radius
      );
      if (isDark) {
        p2Body.addColorStop(0, '#fbcfe8');
        p2Body.addColorStop(0.5, '#ec4899');
        p2Body.addColorStop(1, '#831843');
      } else {
        p2Body.addColorStop(0, '#fce7f3');
        p2Body.addColorStop(0.6, '#f472b6');
        p2Body.addColorStop(1, '#db2777');
      }
      ctx.fillStyle = p2Body;
      ctx.beginPath();
      ctx.arc(p2X, p2Y, planet2.radius, 0, Math.PI * 2);
      ctx.fill();

      // Planet 2 Front Ring Arc
      ctx.save();
      ctx.translate(p2X, p2Y);
      ctx.rotate(-0.35);
      ctx.beginPath();
      ctx.ellipse(0, 0, planet2.radius * 2.1, planet2.radius * 0.55, 0, 0, Math.PI);
      ctx.strokeStyle = isDark ? 'rgba(236, 72, 153, 0.6)' : 'rgba(219, 39, 119, 0.6)';
      ctx.lineWidth = 6;
      ctx.stroke();
      ctx.restore();
    };

    const renderLoop = (time) => {
      drawFrame(time);
      if (!isPaused && !prefersReducedMotion) {
        animationFrameId = requestAnimationFrame(renderLoop);
      }
    };

    if (prefersReducedMotion) {
      drawFrame(0);
    } else {
      animationFrameId = requestAnimationFrame(renderLoop);
    }

    const handleVisibilityChange = () => {
      if (document.hidden) {
        isPaused = true;
        if (animationFrameId) {
          cancelAnimationFrame(animationFrameId);
          animationFrameId = null;
        }
      } else {
        isPaused = false;
        if (!prefersReducedMotion && !animationFrameId) {
          animationFrameId = requestAnimationFrame(renderLoop);
        }
      }
    };

    document.addEventListener('visibilitychange', handleVisibilityChange);

    return () => {
      document.removeEventListener('visibilitychange', handleVisibilityChange);
      mediaQuery.removeEventListener('change', handleMotionPreferenceChange);
      window.removeEventListener('resize', resize);
      if (animationFrameId) {
        cancelAnimationFrame(animationFrameId);
      }
    };
  }, [isDark]);

  return (
    <canvas
      ref={canvasRef}
      className="fixed inset-0 pointer-events-none z-0"
      aria-hidden="true"
    />
  );
};

export default SpaceBackground;
