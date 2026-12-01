/**
 * MATCH POINT — Padel Court Interactive Physics & Telemetry Engine
 * Canvas-based physics simulation with realistic collisions, trails, and zone triggering.
 */

class CourtEngine {
  constructor(canvasId, onZoneSelect, playSoundCallback) {
    this.canvas = document.getElementById(canvasId);
    if (!this.canvas) return;
    this.ctx = this.canvas.getContext('2d');
    this.onZoneSelect = onZoneSelect;
    this.playSound = playSoundCallback || (() => {});

    this.width = this.canvas.width = this.canvas.offsetWidth;
    this.height = this.canvas.height = this.canvas.offsetHeight;

    // Ball physical properties - Start near service baseline for serve position
    this.balls = [{
      x: this.width * 0.5,
      y: this.height * 0.82,
      vx: 3.2,
      vy: -2.8,
      radius: 11,
      color: '#ccff00',
      glow: '#ccff00',
      isDragging: false
    }];

    this.trail = [];
    this.maxTrail = 18;
    this.zones = [];
    this.particles = [];
    this.activeZoneId = null;
    this.lastShockedZoneId = null;

    // Interaction flags
    this.isDragging = false;
    this.dragStart = { x: 0, y: 0 };
    this.mouse = { x: 0, y: 0 };
    this.keepyUppyClicks = 0;
    this.lastClickTime = 0;

    this.init();
  }

  init() {
    this.setupEvents();
    this.handleResize();
    this.animate();
  }

  setZones(zones) {
    this.zones = zones.map(z => ({
      ...z,
      pixelX: (z.coordenadas.x / 100) * this.width,
      pixelY: (z.coordenadas.y / 100) * this.height,
      radius: 34
    }));
  }

  resize() {
    if (!this.canvas) return;
    const newW = this.canvas.offsetWidth;
    const newH = this.canvas.offsetHeight;
    if (!newW || !newH) return;
    this.width = this.canvas.width = newW;
    this.height = this.canvas.height = newH;
    this.balls.forEach(b => {
      if (b.x <= b.radius || b.x >= this.width - b.radius) b.x = this.width * 0.5;
      if (b.y <= b.radius || b.y >= this.height - b.radius) b.y = this.height * 0.72;
    });
    if (this.zones.length > 0) {
      this.zones.forEach(z => {
        z.pixelX = (z.coordenadas.x / 100) * this.width;
        z.pixelY = (z.coordenadas.y / 100) * this.height;
      });
    }
  }

  handleResize() {
    window.addEventListener('resize', () => this.resize());
    if (typeof ResizeObserver !== 'undefined' && this.canvas) {
      new ResizeObserver(() => this.resize()).observe(this.canvas);
    }
  }

  setupEvents() {
    const getPos = (e) => {
      const rect = this.canvas.getBoundingClientRect();
      const clientX = e.touches ? e.touches[0].clientX : e.clientX;
      const clientY = e.touches ? e.touches[0].clientY : e.clientY;
      return {
        x: clientX - rect.left,
        y: clientY - rect.top
      };
    };

    const handleDown = (e) => {
      const pos = getPos(e);
      const ball = this.balls[0];
      const dist = Math.hypot(pos.x - ball.x, pos.y - ball.y);

      // Check click on ball
      if (dist < ball.radius * 2.8) {
        this.isDragging = true;
        ball.vx = 0;
        ball.vy = 0;
        this.dragStart = { x: pos.x, y: pos.y };

        // Keepy-Uppy easter egg counter
        const now = Date.now();
        if (now - this.lastClickTime < 600) {
          this.keepyUppyClicks++;
          if (this.keepyUppyClicks >= 4) {
            window.dispatchEvent(new CustomEvent('easter_egg_keepy_uppy'));
            this.keepyUppyClicks = 0;
          }
        } else {
          this.keepyUppyClicks = 1;
        }
        this.lastClickTime = now;
        this.playSound('hit');
      } else {
        // Direct click on court shoots ball to that position
        this.launchBallTo(pos.x, pos.y);
      }
    };

    const handleMove = (e) => {
      const pos = getPos(e);
      this.mouse = pos;
      if (this.isDragging) {
        const ball = this.balls[0];
        ball.x = Math.max(ball.radius, Math.min(this.width - ball.radius, pos.x));
        ball.y = Math.max(ball.radius, Math.min(this.height - ball.radius, pos.y));
      }
    };

    const handleUp = (e) => {
      if (this.isDragging) {
        this.isDragging = false;
        const ball = this.balls[0];
        const dx = this.mouse.x - this.dragStart.x;
        const dy = this.mouse.y - this.dragStart.y;
        ball.vx = Math.max(-12, Math.min(12, dx * 0.45 || (Math.random() * 6 - 3)));
        ball.vy = Math.max(-12, Math.min(12, dy * 0.45 || (Math.random() * 6 - 3)));
        if (Math.hypot(ball.vx, ball.vy) > 5) {
          this.isBallTargeting = true;
        }
        if (Math.abs(ball.vx) < 1 && Math.abs(ball.vy) < 1) {
          ball.vx = 4;
          ball.vy = 3;
        }
        this.playSound('hit');
      }
    };

    this.canvas.addEventListener('mousedown', handleDown);
    window.addEventListener('mousemove', handleMove);
    window.addEventListener('mouseup', handleUp);

    this.canvas.addEventListener('touchstart', handleDown, { passive: true });
    window.addEventListener('touchmove', handleMove, { passive: true });
    window.addEventListener('touchend', handleUp);
  }

  launchBallTo(targetX, targetY) {
    this.isBallTargeting = true;
    const ball = this.balls[0];
    const dx = targetX - ball.x;
    const dy = targetY - ball.y;
    const dist = Math.hypot(dx, dy) || 1;
    const speed = 14;
    ball.vx = (dx / dist) * speed;
    ball.vy = (dy / dist) * speed;
    this.createShockwave(ball.x, ball.y, '#ccff00');
    this.playSound('smash');
  }

  sendBallToZone(zoneId) {
    this.isBallTargeting = true;
    const zone = this.zones.find(z => z.id === zoneId);
    if (!zone) return;
    this.launchBallTo(zone.pixelX, zone.pixelY);
    this.activeZoneId = zoneId;
  }

  activateSuperSmash() {
    // Spawns 3 high-speed bouncing balls for the Konami code easter egg
    this.balls = [
      { x: this.width * 0.3, y: this.height * 0.5, vx: 9, vy: 7, radius: 10, color: '#ccff00', glow: '#ccff00' },
      { x: this.width * 0.5, y: this.height * 0.3, vx: -8, vy: 9, radius: 10, color: '#00d2ff', glow: '#00d2ff' },
      { x: this.width * 0.7, y: this.height * 0.7, vx: 10, vy: -8, radius: 10, color: '#ff0077', glow: '#ff0077' }
    ];
    this.createShockwave(this.width / 2, this.height / 2, '#ccff00');
    this.createShockwave(this.width / 2, this.height / 2, '#00d2ff');
    this.playSound('smash');
  }

  createShockwave(x, y, color = '#ccff00') {
    for (let i = 0; i < 14; i++) {
      const angle = (Math.PI * 2 * i) / 14;
      const speed = 2 + Math.random() * 4;
      this.particles.push({
        x,
        y,
        vx: Math.cos(angle) * speed,
        vy: Math.sin(angle) * speed,
        life: 1.0,
        decay: 0.04 + Math.random() * 0.03,
        color
      });
    }
  }

  drawCourtLines() {
    const ctx = this.ctx;
    const w = this.width;
    const h = this.height;

    ctx.save();
    ctx.lineWidth = 2;
    ctx.strokeStyle = 'rgba(255, 255, 255, 0.45)';

    // Padel Net (Vertical center line)
    ctx.beginPath();
    ctx.setLineDash([4, 4]);
    ctx.moveTo(w * 0.5, 0);
    ctx.lineTo(w * 0.5, h);
    ctx.strokeStyle = 'rgba(0, 210, 255, 0.6)';
    ctx.lineWidth = 3;
    ctx.stroke();
    ctx.setLineDash([]);

    // Net post indicators
    ctx.fillStyle = '#00d2ff';
    ctx.beginPath();
    ctx.arc(w * 0.5, 4, 4, 0, Math.PI * 2);
    ctx.arc(w * 0.5, h - 4, 4, 0, Math.PI * 2);
    ctx.fill();

    // Service lines (Lines 3m from back wall)
    ctx.strokeStyle = 'rgba(255, 255, 255, 0.35)';
    ctx.lineWidth = 1.5;
    // Left service line
    ctx.beginPath();
    ctx.moveTo(w * 0.22, h * 0.1);
    ctx.lineTo(w * 0.22, h * 0.9);
    ctx.stroke();

    // Right service line
    ctx.beginPath();
    ctx.moveTo(w * 0.78, h * 0.1);
    ctx.lineTo(w * 0.78, h * 0.9);
    ctx.stroke();

    // Center service line (between service line and net)
    ctx.beginPath();
    ctx.moveTo(w * 0.22, h * 0.5);
    ctx.lineTo(w * 0.78, h * 0.5);
    ctx.stroke();

    // Outer boundary box
    ctx.strokeRect(w * 0.03, h * 0.04, w * 0.94, h * 0.92);

    ctx.restore();
  }

  updatePhysics() {
    const w = this.width;
    const h = this.height;

    this.balls.forEach((ball, idx) => {
      if (this.isDragging && idx === 0) return;

      ball.x += ball.vx;
      ball.y += ball.vy;

      // Friction / Air resistance
      ball.vx *= 0.994;
      ball.vy *= 0.994;

      // Ensure minimum gentle motion if not dragging
      if (Math.abs(ball.vx) < 0.6 && Math.abs(ball.vy) < 0.6) {
        ball.vx = (Math.random() > 0.5 ? 1 : -1) * 2;
        ball.vy = (Math.random() > 0.5 ? 1 : -1) * 1.5;
      }

      // Wall bounce: Left and Right (Cristal de Fondo)
      if (ball.x - ball.radius <= 4) {
        ball.x = ball.radius + 4;
        ball.vx = -ball.vx * 0.92;
        this.createShockwave(ball.x, ball.y, ball.color);
        this.playSound('bounce');
      } else if (ball.x + ball.radius >= w - 4) {
        ball.x = w - ball.radius - 4;
        ball.vx = -ball.vx * 0.92;
        this.createShockwave(ball.x, ball.y, ball.color);
        this.playSound('bounce');
      }

      // Wall bounce: Top and Bottom (Cristal Lateral)
      if (ball.y - ball.radius <= 4) {
        ball.y = ball.radius + 4;
        ball.vy = -ball.vy * 0.92;
        this.createShockwave(ball.x, ball.y, ball.color);
        this.playSound('bounce');
      } else if (ball.y + ball.radius >= h - 4) {
        ball.y = h - ball.radius - 4;
        ball.vy = -ball.vy * 0.92;
        this.createShockwave(ball.x, ball.y, ball.color);
        this.playSound('bounce');
      }

      // Save trail for primary ball
      if (idx === 0) {
        this.trail.push({ x: ball.x, y: ball.y, alpha: 1.0 });
        if (this.trail.length > this.maxTrail) {
          this.trail.shift();
        }
      }

      // Zone Collision Shockwave Effect
      this.zones.forEach(zone => {
        const dist = Math.hypot(ball.x - zone.pixelX, ball.y - zone.pixelY);
        if (dist < zone.radius && this.lastShockedZoneId !== zone.id) {
          this.lastShockedZoneId = zone.id;
          this.createShockwave(zone.pixelX, zone.pixelY, '#ccff00');
          this.playSound('bounce');
          setTimeout(() => { this.lastShockedZoneId = null; }, 500);
        }
      });
    });

    // Update Particles
    for (let i = this.particles.length - 1; i >= 0; i--) {
      const p = this.particles[i];
      p.x += p.vx;
      p.y += p.vy;
      p.life -= p.decay;
      if (p.life <= 0) {
        this.particles.splice(i, 1);
      }
    }
  }

  draw() {
    const ctx = this.ctx;
    ctx.clearRect(0, 0, this.width, this.height);

    // Draw court markings
    this.drawCourtLines();

    // Draw Trail for primary ball
    ctx.save();
    for (let i = 0; i < this.trail.length; i++) {
      const t = this.trail[i];
      const factor = i / this.trail.length;
      ctx.beginPath();
      ctx.arc(t.x, t.y, 6 * factor, 0, Math.PI * 2);
      ctx.fillStyle = `rgba(204, 255, 0, ${0.25 * factor})`;
      ctx.fill();
    }
    ctx.restore();

    // Draw Drag Aim Vector
    if (this.isDragging) {
      const ball = this.balls[0];
      ctx.save();
      ctx.beginPath();
      ctx.moveTo(ball.x, ball.y);
      ctx.lineTo(this.mouse.x, this.mouse.y);
      ctx.strokeStyle = '#ccff00';
      ctx.lineWidth = 2;
      ctx.setLineDash([5, 5]);
      ctx.stroke();
      ctx.restore();
    }

    // Draw Particles
    ctx.save();
    this.particles.forEach(p => {
      ctx.beginPath();
      ctx.arc(p.x, p.y, 3 * p.life, 0, Math.PI * 2);
      ctx.fillStyle = p.color;
      ctx.globalAlpha = p.life;
      ctx.fill();
    });
    ctx.restore();

    // Draw Balls
    this.balls.forEach(ball => {
      ctx.save();
      ctx.beginPath();
      ctx.arc(ball.x, ball.y, ball.radius, 0, Math.PI * 2);
      ctx.fillStyle = ball.color;
      ctx.shadowColor = ball.glow;
      ctx.shadowBlur = 18;
      ctx.fill();

      // Padel ball curve line
      ctx.beginPath();
      ctx.arc(ball.x, ball.y, ball.radius * 0.75, 0.4, 1.8);
      ctx.strokeStyle = 'rgba(0, 0, 0, 0.4)';
      ctx.lineWidth = 1.5;
      ctx.stroke();
      ctx.restore();
    });
  }

  animate() {
    this.updatePhysics();
    this.draw();
    requestAnimationFrame(() => this.animate());
  }
}

window.CourtEngine = CourtEngine;
