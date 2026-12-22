import React, { useEffect, useRef } from "react";

interface ElasticGridBackgroundProps {
  isDark?: boolean;
  className?: string;
  gridSpacing?: number;
}

interface GridNode {
  baseX: number;
  baseY: number;
  x: number;
  y: number;
  vx: number;
  vy: number;
}

interface BlastParticle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  size: number;
  opacity: number;
  maxOpacity: number;
  tailLength: number;
  life: number;
  maxLife: number;
  color: string;
}

interface StarlightParticle {
  x: number;
  y: number;
  size: number;
  baseOpacity: number;
  pulsePhase: number;
  pulseSpeed: number;
  speedY: number;
  speedX: number;
}

/**
 * Clean Minimal Blue-Toned Elastic Grid with Subtle Blast Particles
 * - Pure deep blue & cosmic midnight palette (ZERO red/yellow glare)
 * - Finer 24px reduced block pattern across the viewport
 * - Scroll-reactive spring-mass mesh with continuous vertical parallax
 * - Interactive cursor elasticity with Hooke's law physics
 * - Subtle micro-dot particles that occasionally blast across the screen with very low opacity
 */
export const ElasticGridBackground: React.FC<ElasticGridBackgroundProps> = ({
  isDark = true,
  className = "",
  gridSpacing = 24,
}) => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d", { alpha: true });
    if (!ctx) return;

    let animationFrameId: number;
    let width = 0;
    let height = 0;
    let dpr = 1;

    // Grid nodes 2D array
    let cols = 0;
    let rows = 0;
    let nodes: GridNode[][] = [];

    // Scroll tracking
    const scrollState = {
      currentY: window.scrollY,
      targetY: window.scrollY,
      velocity: 0,
      offsetY: 0,
    };

    // Pointer state for grid interaction
    const mouse = {
      x: -1000,
      y: -1000,
      targetX: -1000,
      targetY: -1000,
      vx: 0,
      vy: 0,
      isHovering: false,
    };

    // Physics parameters tuned for smaller grid block spacing
    const SPRING_K = 0.055; // Responsive spring return stiffness
    const DAMPING = 0.84; // Smooth velocity damping
    const INFLUENCE_RADIUS = 135; // Interaction reach
    const PUSH_STRENGTH = 34; // Balanced elastic displacement for tighter blocks

    // Subtle ambient starlight particles (very low opacity)
    const starlights: StarlightParticle[] = [];
    const STAR_COUNT = 26;

    // High-speed blasting dot particles (shoot across occasionally with very low opacity)
    const blastParticles: BlastParticle[] = [];
    let nextBlastTime = performance.now() + 900 + Math.random() * 1800;

    const blastColors = [
      "rgba(147, 197, 253, ", // Soft sky blue
      "rgba(56, 189, 248, ",  // Celestial cyan
      "rgba(199, 210, 254, ", // Indigo starlight
      "rgba(255, 255, 255, ", // Pure white starlight
    ];

    const spawnBlastParticle = () => {
      const fromLeft = Math.random() > 0.4;
      const startX = fromLeft ? -20 : Math.random() * width * 0.7;
      const startY = fromLeft ? Math.random() * height * 0.8 : -20;

      const speed = 10 + Math.random() * 9;
      const angle = (20 + Math.random() * 30) * (Math.PI / 180);

      const vx = Math.cos(angle) * speed;
      const vy = Math.sin(angle) * speed;

      // Keep opacity strictly low (0.12 - 0.28) for clean minimal look
      const maxOpacity = 0.12 + Math.random() * 0.16;

      blastParticles.push({
        x: startX,
        y: startY,
        vx,
        vy,
        size: 1.1 + Math.random() * 0.8,
        opacity: 0,
        maxOpacity,
        tailLength: 18 + Math.random() * 22,
        life: 0,
        maxLife: 45 + Math.random() * 35,
        color: blastColors[Math.floor(Math.random() * blastColors.length)],
      });
    };

    const initGrid = () => {
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = window.innerWidth;
      height = window.innerHeight;

      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;

      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      const spacing = gridSpacing;
      cols = Math.ceil(width / spacing) + 4;
      rows = Math.ceil(height / spacing) + 5;

      const offsetX = (width - (cols - 1) * spacing) / 2;
      const offsetY = -spacing;

      nodes = [];
      for (let r = 0; r < rows; r++) {
        const rowNodes: GridNode[] = [];
        const baseY = offsetY + r * spacing;
        for (let c = 0; c < cols; c++) {
          const baseX = offsetX + c * spacing;
          rowNodes.push({
            baseX,
            baseY,
            x: baseX,
            y: baseY,
            vx: 0,
            vy: 0,
          });
        }
        nodes.push(rowNodes);
      }

      starlights.length = 0;
      for (let i = 0; i < STAR_COUNT; i++) {
        starlights.push({
          x: Math.random() * width,
          y: Math.random() * height,
          size: 0.8 + Math.random() * 1.0,
          baseOpacity: 0.08 + Math.random() * 0.14,
          pulsePhase: Math.random() * Math.PI * 2,
          pulseSpeed: 0.8 + Math.random() * 1.2,
          speedY: 0.05 + Math.random() * 0.15,
          speedX: (Math.random() - 0.5) * 0.08,
        });
      }
    };

    const handlePointerMove = (e: MouseEvent | PointerEvent | TouchEvent) => {
      let clientX = 0;
      let clientY = 0;

      if ("touches" in e) {
        if (e.touches.length > 0) {
          clientX = e.touches[0].clientX;
          clientY = e.touches[0].clientY;
        } else {
          return;
        }
      } else {
        clientX = e.clientX;
        clientY = e.clientY;
      }

      if (!mouse.isHovering) {
        mouse.x = clientX;
        mouse.y = clientY;
      }

      mouse.vx = (clientX - mouse.targetX) * 0.35;
      mouse.vy = (clientY - mouse.targetY) * 0.35;
      mouse.targetX = clientX;
      mouse.targetY = clientY;
      mouse.isHovering = true;
    };

    const handlePointerLeave = () => {
      mouse.isHovering = false;
    };

    const handleScroll = () => {
      scrollState.targetY = window.scrollY;
    };

    window.addEventListener("pointermove", handlePointerMove, { passive: true });
    window.addEventListener("mousemove", handlePointerMove, { passive: true });
    window.addEventListener("touchstart", handlePointerMove, { passive: true });
    window.addEventListener("touchmove", handlePointerMove, { passive: true });
    document.addEventListener("mouseleave", handlePointerLeave);
    window.addEventListener("blur", handlePointerLeave);
    window.addEventListener("scroll", handleScroll, { passive: true });
    window.addEventListener("resize", initGrid);

    initGrid();

    let lastTime = performance.now();
    let timeElapsed = 0;

    const render = (now: number) => {
      const dt = Math.min((now - lastTime) / 1000, 0.05);
      lastTime = now;
      timeElapsed += dt;

      // Update scroll physics
      const scrollDiff = scrollState.targetY - scrollState.currentY;
      scrollState.velocity = scrollDiff * 0.12;
      scrollState.currentY += scrollState.velocity;

      const spacing = gridSpacing;
      scrollState.offsetY = (scrollState.currentY * 0.45) % spacing;

      // Smooth mouse coordinates for elastic grid interaction
      mouse.x += (mouse.targetX - mouse.x) * 0.28;
      mouse.y += (mouse.targetY - mouse.y) * 0.28;

      // Transparent canvas clear so it never covers content
      ctx.clearRect(0, 0, width, height);

      // 1. Occasional Subtle Blasting Dot Particles across the screen
      if (now > nextBlastTime) {
        const burstCount = Math.random() > 0.75 ? 3 : 1;
        for (let b = 0; b < burstCount; b++) {
          spawnBlastParticle();
        }
        nextBlastTime = now + 1800 + Math.random() * 2400;
      }

      for (let i = blastParticles.length - 1; i >= 0; i--) {
        const p = blastParticles[i];
        p.life++;
        p.x += p.vx;
        p.y += p.vy;

        const progress = p.life / p.maxLife;
        if (progress < 0.25) {
          p.opacity = (progress / 0.25) * p.maxOpacity;
        } else {
          p.opacity = (1 - (progress - 0.25) / 0.75) * p.maxOpacity;
        }

        if (p.opacity > 0.005) {
          ctx.save();
          const tailX = p.x - (p.vx / Math.hypot(p.vx, p.vy)) * p.tailLength;
          const tailY = p.y - (p.vy / Math.hypot(p.vx, p.vy)) * p.tailLength;

          const streakGrad = ctx.createLinearGradient(tailX, tailY, p.x, p.y);
          streakGrad.addColorStop(0, `${p.color}0)`);
          streakGrad.addColorStop(1, `${p.color}${p.opacity})`);

          ctx.beginPath();
          ctx.moveTo(tailX, tailY);
          ctx.lineTo(p.x, p.y);
          ctx.strokeStyle = streakGrad;
          ctx.lineWidth = p.size;
          ctx.lineCap = "round";
          ctx.stroke();

          ctx.beginPath();
          ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
          ctx.fillStyle = `${p.color}${p.opacity * 1.4})`;
          ctx.fill();

          ctx.restore();
        }

        if (p.life >= p.maxLife || p.x > width + 50 || p.y > height + 50) {
          blastParticles.splice(i, 1);
        }
      }

      // 2. Ambient Starlight Particles
      for (const star of starlights) {
        star.y -= star.speedY;
        star.x += Math.sin(star.pulsePhase + timeElapsed) * star.speedX;
        star.pulsePhase += dt * star.pulseSpeed;

        if (star.y < -10) {
          star.y = height + 10;
          star.x = Math.random() * width;
        }

        const opacity = star.baseOpacity * (0.8 + 0.3 * Math.sin(star.pulsePhase));
        ctx.beginPath();
        ctx.arc(star.x, star.y, star.size, 0, Math.PI * 2);
        ctx.fillStyle = isDark
          ? `rgba(186, 230, 253, ${opacity})`
          : `rgba(59, 130, 246, ${opacity * 0.85})`;
        ctx.fill();
      }

      // 3. Subtle cosmic blue glow under cursor (pure blue tones, zero red glare)
      if (mouse.isHovering && mouse.x > 0 && mouse.y > 0) {
        const glowRadius = 155;
        const radial = ctx.createRadialGradient(
          mouse.x,
          mouse.y,
          0,
          mouse.x,
          mouse.y,
          glowRadius
        );
        if (isDark) {
          radial.addColorStop(0, "rgba(56, 189, 248, 0.11)");
          radial.addColorStop(0.5, "rgba(59, 130, 246, 0.04)");
          radial.addColorStop(1, "rgba(0, 0, 0, 0)");
        } else {
          radial.addColorStop(0, "rgba(37, 99, 235, 0.08)");
          radial.addColorStop(1, "rgba(255, 255, 255, 0)");
        }
        ctx.fillStyle = radial;
        ctx.beginPath();
        ctx.arc(mouse.x, mouse.y, glowRadius, 0, Math.PI * 2);
        ctx.fill();
      }

      // 4. Update Spring Physics for Grid Nodes (with Scroll Reaction & Hover Repulsion)
      const maxRadiusSq = INFLUENCE_RADIUS * INFLUENCE_RADIUS;
      const scrollInertia = scrollState.velocity * 0.05;

      for (let r = 0; r < rows; r++) {
        for (let c = 0; c < cols; c++) {
          const node = nodes[r][c];
          const targetBaseY = node.baseY - scrollState.offsetY;

          if (mouse.isHovering) {
            const dx = node.x - mouse.x;
            const dy = node.y - mouse.y;
            const distSq = dx * dx + dy * dy;

            if (distSq < maxRadiusSq && distSq > 0.001) {
              const dist = Math.sqrt(distSq);
              const force = (1 - dist / INFLUENCE_RADIUS) ** 2;
              const angle = Math.atan2(dy, dx);

              const push = force * PUSH_STRENGTH;
              node.vx += Math.cos(angle) * push * 0.14;
              node.vy += Math.sin(angle) * push * 0.14;
            }
          }

          if (Math.abs(scrollInertia) > 0.05) {
            const colWave = Math.sin(c * 0.45 + timeElapsed * 2) * scrollInertia * 0.25;
            node.vy -= scrollInertia + colWave;
          }

          const springDx = node.baseX - node.x;
          const springDy = targetBaseY - node.y;

          node.vx += springDx * SPRING_K;
          node.vy += springDy * SPRING_K;

          node.vx *= DAMPING;
          node.vy *= DAMPING;

          node.x += node.vx;
          node.y += node.vy;
        }
      }

      // Base grid colors: reduced 50% for subtle ultra-clean backdrop
      const baseLineColor = isDark
        ? "rgba(96, 165, 250, 0.032)"
        : "rgba(37, 99, 235, 0.028)";
      const dotBaseColor = isDark
        ? "rgba(186, 230, 253, 0.055)"
        : "rgba(37, 99, 235, 0.055)";

      // 5. Draw Horizontal Grid Lines with Curvature
      ctx.lineWidth = 0.9;
      for (let r = 0; r < rows; r++) {
        ctx.beginPath();
        ctx.strokeStyle = baseLineColor;

        for (let c = 0; c < cols; c++) {
          const node = nodes[r][c];
          if (c === 0) {
            ctx.moveTo(node.x, node.y);
          } else {
            const prev = nodes[r][c - 1];
            const midX = (prev.x + node.x) / 2;
            const midY = (prev.y + node.y) / 2;
            ctx.quadraticCurveTo(prev.x, prev.y, midX, midY);
          }
        }
        const lastNode = nodes[r][cols - 1];
        ctx.lineTo(lastNode.x, lastNode.y);
        ctx.stroke();
      }

      // 6. Draw Vertical Grid Lines with Curvature
      for (let c = 0; c < cols; c++) {
        ctx.beginPath();
        ctx.strokeStyle = baseLineColor;

        for (let r = 0; r < rows; r++) {
          const node = nodes[r][c];
          if (r === 0) {
            ctx.moveTo(node.x, node.y);
          } else {
            const prev = nodes[r - 1][c];
            const midX = (prev.x + node.x) / 2;
            const midY = (prev.y + node.y) / 2;
            ctx.quadraticCurveTo(prev.x, prev.y, midX, midY);
          }
        }
        const lastNode = nodes[rows - 1][c];
        ctx.lineTo(lastNode.x, lastNode.y);
        ctx.stroke();
      }

      // 7. Draw Electric Blue Highlight Lines near Cursor
      if (mouse.isHovering && mouse.x > 0 && mouse.y > 0) {
        for (let r = 0; r < rows; r++) {
          for (let c = 0; c < cols; c++) {
            const node = nodes[r][c];
            const dx = node.x - mouse.x;
            const dy = node.y - mouse.y;
            const dist = Math.sqrt(dx * dx + dy * dy);

            if (dist < INFLUENCE_RADIUS) {
              const alpha = (1 - dist / INFLUENCE_RADIUS) ** 1.25;

              if (c < cols - 1) {
                const nextC = nodes[r][c + 1];
                ctx.beginPath();
                ctx.strokeStyle = isDark
                  ? `rgba(56, 189, 248, ${alpha * 0.11})`
                  : `rgba(37, 99, 235, ${alpha * 0.09})`;
                ctx.lineWidth = 1.15;
                ctx.moveTo(node.x, node.y);
                ctx.lineTo(nextC.x, nextC.y);
                ctx.stroke();
              }

              if (r < rows - 1) {
                const nextR = nodes[r + 1][c];
                ctx.beginPath();
                ctx.strokeStyle = isDark
                  ? `rgba(56, 189, 248, ${alpha * 0.11})`
                  : `rgba(37, 99, 235, ${alpha * 0.09})`;
                ctx.lineWidth = 1.15;
                ctx.moveTo(node.x, node.y);
                ctx.lineTo(nextR.x, nextR.y);
                ctx.stroke();
              }
            }
          }
        }
      }

      // 8. Draw Intersection Micro-Dots
      for (let r = 0; r < rows; r += 1) {
        for (let c = 0; c < cols; c += 1) {
          const node = nodes[r][c];
          const dx = node.x - mouse.x;
          const dy = node.y - mouse.y;
          const dist = Math.sqrt(dx * dx + dy * dy);

          const isNearMouse = mouse.isHovering && dist < INFLUENCE_RADIUS;

          ctx.beginPath();
          if (isNearMouse) {
            const hotFactor = 1 - dist / INFLUENCE_RADIUS;
            ctx.arc(node.x, node.y, 1.3 + hotFactor * 0.85, 0, Math.PI * 2);
            ctx.fillStyle = isDark
              ? `rgba(186, 230, 253, ${0.16 + 0.08 * hotFactor})`
              : "rgba(37, 99, 235, 0.19)";
          } else {
            ctx.arc(node.x, node.y, 0.75, 0, Math.PI * 2);
            ctx.fillStyle = dotBaseColor;
          }
          ctx.fill();
        }
      }

      animationFrameId = requestAnimationFrame(render);
    };

    animationFrameId = requestAnimationFrame(render);

    return () => {
      cancelAnimationFrame(animationFrameId);
      window.removeEventListener("pointermove", handlePointerMove);
      window.removeEventListener("mousemove", handlePointerMove);
      window.removeEventListener("touchstart", handlePointerMove);
      window.removeEventListener("touchmove", handlePointerMove);
      document.removeEventListener("mouseleave", handlePointerLeave);
      window.removeEventListener("blur", handlePointerLeave);
      window.removeEventListener("scroll", handleScroll);
      window.removeEventListener("resize", initGrid);
    };
  }, [isDark, gridSpacing]);

  return (
    <div
      aria-hidden="true"
      className={`pointer-events-none fixed inset-0 z-0 select-none overflow-hidden ${className}`}
    >
      <canvas ref={canvasRef} className="w-full h-full block" />
      {/* Subtle radial edge vignette */}
      <div
        className={`pointer-events-none absolute inset-0 ${
          isDark
            ? "bg-[radial-gradient(ellipse_at_center,transparent_50%,rgba(3,6,18,0.55)_100%)]"
            : "bg-[radial-gradient(ellipse_at_center,transparent_50%,rgba(241,245,249,0.55)_100%)]"
        }`}
      />
    </div>
  );
};

export default ElasticGridBackground;
