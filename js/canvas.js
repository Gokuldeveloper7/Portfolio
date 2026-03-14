/* ═══════════════════════════════════════════════════
   HERO CANVAS — Particle Network Animation
   ═══════════════════════════════════════════════════ */

   (function initCanvas() {
    const canvas = document.getElementById('heroCanvas');
    if (!canvas) return;
  
    const ctx = canvas.getContext('2d');
    let width, height, animId;
    let particles = [];
    let mouse = { x: null, y: null };
  
    const CONFIG = {
      particleCount:  80,
      particleRadius: 1.5,
      speed:          0.4,
      connectionDist: 130,
      mouseInfluence: 100,
      color:          '0, 229, 255',   // RGB for --accent-primary
      colorAlt:       '57, 255, 20',   // RGB for --accent-secondary
    };
  
    // ── Resize ──────────────────────────────────────
    function resize() {
      width = canvas.width  = canvas.offsetWidth;
      height = canvas.height = canvas.offsetHeight;
    }
  
    window.addEventListener('resize', () => {
      resize();
      initParticles();
    });
  
    // ── Mouse ───────────────────────────────────────
    canvas.addEventListener('mousemove', (e) => {
      const rect = canvas.getBoundingClientRect();
      mouse.x = e.clientX - rect.left;
      mouse.y = e.clientY - rect.top;
    });
    canvas.addEventListener('mouseleave', () => {
      mouse.x = null;
      mouse.y = null;
    });
  
    // ── Particle ────────────────────────────────────
    class Particle {
      constructor() {
        this.reset();
      }
  
      reset() {
        this.x = Math.random() * width;
        this.y = Math.random() * height;
        this.vx = (Math.random() - 0.5) * CONFIG.speed * 2;
        this.vy = (Math.random() - 0.5) * CONFIG.speed * 2;
        this.radius = Math.random() * CONFIG.particleRadius + 0.5;
        this.alpha  = Math.random() * 0.6 + 0.2;
        this.useAltColor = Math.random() < 0.1; // 10% green particles
      }
  
      update() {
        // Mouse repulsion
        if (mouse.x !== null) {
          const dx = this.x - mouse.x;
          const dy = this.y - mouse.y;
          const dist = Math.sqrt(dx * dx + dy * dy);
          if (dist < CONFIG.mouseInfluence) {
            const force = (CONFIG.mouseInfluence - dist) / CONFIG.mouseInfluence;
            this.vx += (dx / dist) * force * 0.5;
            this.vy += (dy / dist) * force * 0.5;
          }
        }
  
        // Dampen velocity
        this.vx *= 0.995;
        this.vy *= 0.995;
  
        // Clamp speed
        const speed = Math.sqrt(this.vx * this.vx + this.vy * this.vy);
        if (speed > CONFIG.speed * 3) {
          this.vx = (this.vx / speed) * CONFIG.speed * 3;
          this.vy = (this.vy / speed) * CONFIG.speed * 3;
        }
  
        this.x += this.vx;
        this.y += this.vy;
  
        // Wrap edges
        if (this.x < -10) this.x = width + 10;
        if (this.x > width + 10) this.x = -10;
        if (this.y < -10) this.y = height + 10;
        if (this.y > height + 10) this.y = -10;
      }
  
      draw() {
        const color = this.useAltColor ? CONFIG.colorAlt : CONFIG.color;
        ctx.beginPath();
        ctx.arc(this.x, this.y, this.radius, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(${color}, ${this.alpha})`;
        ctx.fill();
      }
    }
  
    // ── Init Particles ──────────────────────────────
    function initParticles() {
      particles = [];
      for (let i = 0; i < CONFIG.particleCount; i++) {
        particles.push(new Particle());
      }
    }
  
    // ── Draw Connections ────────────────────────────
    function drawConnections() {
      for (let i = 0; i < particles.length; i++) {
        for (let j = i + 1; j < particles.length; j++) {
          const dx = particles[i].x - particles[j].x;
          const dy = particles[i].y - particles[j].y;
          const dist = Math.sqrt(dx * dx + dy * dy);
  
          if (dist < CONFIG.connectionDist) {
            const alpha = (1 - dist / CONFIG.connectionDist) * 0.25;
            ctx.beginPath();
            ctx.moveTo(particles[i].x, particles[i].y);
            ctx.lineTo(particles[j].x, particles[j].y);
            ctx.strokeStyle = `rgba(${CONFIG.color}, ${alpha})`;
            ctx.lineWidth = 0.6;
            ctx.stroke();
          }
        }
  
        // Mouse connections
        if (mouse.x !== null) {
          const dx = particles[i].x - mouse.x;
          const dy = particles[i].y - mouse.y;
          const dist = Math.sqrt(dx * dx + dy * dy);
          if (dist < CONFIG.connectionDist * 1.5) {
            const alpha = (1 - dist / (CONFIG.connectionDist * 1.5)) * 0.5;
            ctx.beginPath();
            ctx.moveTo(particles[i].x, particles[i].y);
            ctx.lineTo(mouse.x, mouse.y);
            ctx.strokeStyle = `rgba(${CONFIG.color}, ${alpha})`;
            ctx.lineWidth = 0.8;
            ctx.stroke();
          }
        }
      }
    }
  
    // ── Render Loop ─────────────────────────────────
    function render() {
      ctx.clearRect(0, 0, width, height);
  
      // Soft vignette
      const gradient = ctx.createRadialGradient(
        width / 2, height / 2, 0,
        width / 2, height / 2, Math.max(width, height) * 0.7
      );
      gradient.addColorStop(0, 'transparent');
      gradient.addColorStop(1, 'rgba(8,11,16,0.4)');
      ctx.fillStyle = gradient;
      ctx.fillRect(0, 0, width, height);
  
      drawConnections();
      particles.forEach(p => { p.update(); p.draw(); });
  
      animId = requestAnimationFrame(render);
    }
  
    // ── Visibility API (pause when tab hidden) ──────
    document.addEventListener('visibilitychange', () => {
      if (document.hidden) {
        cancelAnimationFrame(animId);
      } else {
        render();
      }
    });
  
    // ── Start ───────────────────────────────────────
    resize();
    initParticles();
    render();
  })();
  