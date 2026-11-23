/**
 * MATCH POINT — Main Application Logic
 * Loads cv.json, manages state, renders views, handles Web Audio API, and easter eggs.
 */

// Sound Synthesizer (Web Audio API - Zero external assets, no broken audio)
class SoundFx {
  constructor() {
    this.ctx = null;
    this.muted = true; // Disabled by default per requirements
  }

  init() {
    if (!this.ctx && typeof window.AudioContext !== 'undefined') {
      const AudioCtx = window.AudioContext || window.webkitAudioContext;
      this.ctx = new AudioCtx();
    }
    if (this.ctx && this.ctx.state === 'suspended') {
      this.ctx.resume();
    }
  }

  toggle() {
    this.init();
    this.muted = !this.muted;
    return !this.muted;
  }

  play(type) {
    if (this.muted) return;
    this.init();
    if (!this.ctx) return;

    const t = this.ctx.currentTime;
    const osc = this.ctx.createOscillator();
    const gain = this.ctx.createGain();

    osc.connect(gain);
    gain.connect(this.ctx.destination);

    if (type === 'bounce') {
      // Hollow pop of padel ball
      osc.type = 'triangle';
      osc.frequency.setValueAtTime(320, t);
      osc.frequency.exponentialRampToValueAtTime(140, t + 0.08);
      gain.gain.setValueAtTime(0.18, t);
      gain.gain.exponentialRampToValueAtTime(0.001, t + 0.08);
      osc.start(t);
      osc.stop(t + 0.08);
    } else if (type === 'hit' || type === 'smash') {
      // Crisp racket impact
      osc.type = 'square';
      osc.frequency.setValueAtTime(480, t);
      osc.frequency.exponentialRampToValueAtTime(90, t + 0.12);
      gain.gain.setValueAtTime(0.22, t);
      gain.gain.exponentialRampToValueAtTime(0.001, t + 0.12);
      osc.start(t);
      osc.stop(t + 0.12);
    } else if (type === 'zone') {
      // Subtle elegant chime for zone discovery
      osc.type = 'sine';
      osc.frequency.setValueAtTime(587.33, t); // D5
      osc.frequency.setValueAtTime(880, t + 0.06); // A5
      gain.gain.setValueAtTime(0.12, t);
      gain.gain.exponentialRampToValueAtTime(0.001, t + 0.35);
      osc.start(t);
      osc.stop(t + 0.35);
    } else if (type === 'click') {
      osc.type = 'sine';
      osc.frequency.setValueAtTime(800, t);
      gain.gain.setValueAtTime(0.08, t);
      gain.gain.exponentialRampToValueAtTime(0.001, t + 0.04);
      osc.start(t);
      osc.stop(t + 0.04);
    }
  }
}

// Global Application Controller
class App {
  constructor() {
    this.currentLang = 'es';
    this.activeMode = 'interactive'; // 'interactive' or 'recruiter'
    this.cvData = null;
    this.court = null;
    this.sound = new SoundFx();
    this.activeZoneId = null;

    // Konami Code Sequence: Up, Up, Down, Down, Left, Right, Left, Right, B, A
    this.konamiSequence = ['ArrowUp', 'ArrowUp', 'ArrowDown', 'ArrowDown', 'ArrowLeft', 'ArrowRight', 'ArrowLeft', 'ArrowRight', 'b', 'a'];
    this.konamiIndex = 0;

    this.init();
  }

  async init() {
    await this.loadData();
    this.setupCourtEngine();
    this.setupUI();
    this.setupEasterEggs();
    this.setupKeyboardNav();
    this.render();
    this.setupDevToolsEasterEgg();

    // Remove intro after 4s or immediately on button click
    const introOverlay = document.getElementById('introOverlay');
    const skipBtn = document.getElementById('introSkipBtn');
    if (skipBtn && introOverlay) {
      skipBtn.addEventListener('click', () => {
        introOverlay.classList.add('hidden');
        this.sound.play('click');
      });
      setTimeout(() => {
        introOverlay.classList.add('hidden');
      }, 4200);
    }
  }

  async loadData() {
    try {
      const res = await fetch('data/cv.json');
      if (!res.ok) throw new Error('Error al cargar data/cv.json');
      this.cvData = await res.json();
    } catch (err) {
      console.error('No se pudo cargar cv.json, usando copia local de respaldo', err);
    }
  }

  get data() {
    return this.cvData ? this.cvData[this.currentLang] : null;
  }

  setupCourtEngine() {
    if (!window.CourtEngine) return;
    this.court = new window.CourtEngine('courtCanvas', (zoneId) => {
      this.openProofDrawer(zoneId);
    }, (soundType) => {
      this.sound.play(soundType);
    });

    if (this.data && this.data.capacidades) {
      this.court.setZones(this.data.capacidades);
    }
  }

  setupUI() {
    // Recruiter Mode Toggle Button
    const recruiterBtn = document.getElementById('recruiterModeBtn');
    if (recruiterBtn) {
      recruiterBtn.addEventListener('click', () => {
        this.toggleMode();
      });
    }

    // Audio Mute/Unmute Toggle
    const soundToggleBtn = document.getElementById('soundToggleBtn');
    if (soundToggleBtn) {
      soundToggleBtn.addEventListener('click', () => {
        const isUnmuted = this.sound.toggle();
        soundToggleBtn.classList.toggle('active', isUnmuted);
        soundToggleBtn.setAttribute('aria-label', isUnmuted ? 'Silenciar sonido' : 'Activar sonido');
        soundToggleBtn.title = isUnmuted ? 'Sonido activado' : 'Sonido desactivado';
        if (isUnmuted) this.sound.play('bounce');
      });
    }

    // Language Toggle Button (ES / EN)
    const langToggleBtn = document.getElementById('langToggleBtn');
    if (langToggleBtn) {
      langToggleBtn.addEventListener('click', () => {
        this.currentLang = this.currentLang === 'es' ? 'en' : 'es';
        langToggleBtn.textContent = this.currentLang.toUpperCase();
        this.render();
        this.sound.play('click');
      });
    }

    // Drawer Close Buttons
    const drawerCloseBtn = document.getElementById('drawerCloseBtn');
    const drawerBackdrop = document.getElementById('drawerBackdrop');
    if (drawerCloseBtn) {
      drawerCloseBtn.addEventListener('click', () => this.closeProofDrawer());
    }
    if (drawerBackdrop) {
      drawerBackdrop.addEventListener('click', () => this.closeProofDrawer());
    }

    // Contact Modal Toggle
    const openContactBtns = document.querySelectorAll('.open-contact-btn');
    const contactModalBackdrop = document.getElementById('contactModalBackdrop');
    const contactCloseBtn = document.getElementById('contactCloseBtn');

    openContactBtns.forEach(btn => {
      btn.addEventListener('click', (e) => {
        e.preventDefault();
        this.openContactModal();
      });
    });

    if (contactCloseBtn) {
      contactCloseBtn.addEventListener('click', () => this.closeContactModal());
    }
    if (contactModalBackdrop) {
      contactModalBackdrop.addEventListener('click', (e) => {
        if (e.target === contactModalBackdrop) this.closeContactModal();
      });
    }

    // Print CV Button (PDF download)
    const printCvBtn = document.getElementById('printCvBtn');
    if (printCvBtn) {
      printCvBtn.addEventListener('click', () => {
        window.print();
      });
    }

    // Quick need filter chips
    const quickFiltersWrap = document.getElementById('quickFilters');
    if (quickFiltersWrap) {
      quickFiltersWrap.addEventListener('click', (e) => {
        const chip = e.target.closest('.filter-chip');
        if (!chip) return;
        const zoneId = chip.dataset.zoneId;

        document.querySelectorAll('.filter-chip').forEach(c => c.classList.remove('active'));
        chip.classList.add('active');

        if (zoneId === 'all') {
          this.closeProofDrawer();
        } else {
          this.court.sendBallToZone(zoneId);
          this.openProofDrawer(zoneId);
        }
      });
    }

    // Avatar click -> Easter egg
    const brandAvatar = document.querySelector('.brand-avatar');
    if (brandAvatar) {
      let avatarClicks = 0;
      brandAvatar.addEventListener('click', () => {
        avatarClicks++;
        this.sound.play('hit');
        if (avatarClicks >= 3) {
          this.showEasterEgg(
            '🎾 ¡PÁDEL POWER ACTIVADO!',
            'Como en la pista de pádel: visión táctica, lectura de rebotes y reflejos para sacar adelante cualquier proyecto con poco tiempo.'
          );
          avatarClicks = 0;
        }
      });
    }
  }

  setupEasterEggs() {
    // 1. Konami Code Listener
    window.addEventListener('keydown', (e) => {
      if (e.key === this.konamiSequence[this.konamiIndex]) {
        this.konamiIndex++;
        if (this.konamiIndex === this.konamiSequence.length) {
          this.triggerKonamiEasterEgg();
          this.konamiIndex = 0;
        }
      } else {
        this.konamiIndex = 0;
      }
    });

    // 2. Keepy-Uppy rally custom event listener
    window.addEventListener('easter_egg_keepy_uppy', () => {
      this.showEasterEgg(
        '🏆 ¡RETO DE TOQUES SUPERADO!',
        '¡Gran control de pala! Ignacio tiene más de 3 años entrenando la técnica y la paciencia pedagógica en Santa María de los Rosales. ¡El mismo rigor aplicado a tus datos!'
      );
      this.sound.play('zone');
    });
  }

  triggerKonamiEasterEgg() {
    if (this.court) {
      this.court.activateSuperSmash();
    }
    this.showEasterEgg(
      '🔥 ¡MODO SUPER SMASH X3 DESBLOQUEADO!',
      'Has activado el Código Konami. Estadísticas al máximo: +50% Velocidad de Aprendizaje, +100% Precisión Analítica y 3 pelotas de energía pura.'
    );
  }

  showEasterEgg(title, text) {
    const banner = document.getElementById('easterEggBanner');
    const titleEl = document.getElementById('easterEggTitle');
    const textEl = document.getElementById('easterEggText');
    if (!banner || !titleEl || !textEl) return;

    titleEl.textContent = title;
    textEl.textContent = text;
    banner.classList.add('active');

    setTimeout(() => {
      banner.classList.remove('active');
    }, 6000);
  }

  setupKeyboardNav() {
    window.addEventListener('keydown', (e) => {
      if (e.key === 'Escape') {
        this.closeProofDrawer();
        this.closeContactModal();
        const intro = document.getElementById('introOverlay');
        if (intro) intro.classList.add('hidden');
      }
    });
  }

  toggleMode() {
    this.closeProofDrawer();
    this.closeContactModal();
    const interactiveView = document.getElementById('interactiveView');
    const recruiterView = document.getElementById('recruiterView');
    const recruiterBtn = document.getElementById('recruiterModeBtn');

    if (this.activeMode === 'interactive') {
      this.activeMode = 'recruiter';
      interactiveView.style.display = 'none';
      recruiterView.classList.add('active');
      recruiterBtn.innerHTML = `<span>${this.data.ui.interactive_mode_btn}</span>`;
      recruiterBtn.classList.remove('btn-recruiter');
      recruiterBtn.classList.add('btn-secondary');
      window.scrollTo({ top: 0, behavior: 'smooth' });
    } else {
      this.activeMode = 'interactive';
      interactiveView.style.display = 'flex';
      recruiterView.classList.remove('active');
      recruiterBtn.innerHTML = `<span>${this.data.ui.recruiter_mode_btn}</span>`;
      recruiterBtn.classList.add('btn-recruiter');
      recruiterBtn.classList.remove('btn-secondary');
    }
    this.sound.play('click');
  }

  openProofDrawer(zoneId) {
    if (!this.data) return;
    const capacidad = this.data.capacidades.find(c => c.id === zoneId);
    if (!capacidad) return;

    this.activeZoneId = zoneId;

    // Update active state in court overlay
    document.querySelectorAll('.tactical-zone').forEach(z => {
      z.classList.toggle('active', z.dataset.zoneId === zoneId);
    });

    // Populate Drawer Elements
    document.getElementById('drawerZoneBadge').textContent = capacidad.pista_zona.toUpperCase();
    document.getElementById('drawerTitle').textContent = capacidad.titulo;
    document.getElementById('drawerProblemQuestion').textContent = capacidad.pregunta_problema;
    document.getElementById('drawerHighlightMetric').textContent = capacidad.cifra_destacada;
    document.getElementById('drawerValueProp').textContent = capacidad.propuesta_valor;

    // Render Proof Cards
    const proofList = document.getElementById('drawerProofList');
    proofList.innerHTML = capacidad.pruebas.map(p => `
      <div class="proof-item-card">
        <div class="proof-item-top">
          <div class="proof-entity">${p.entidad}</div>
          ${p.periodo ? `<div class="proof-period">${p.periodo}</div>` : ''}
        </div>
        ${p.rol ? `<div class="proof-role">${p.rol}</div>` : ''}
        ${p.titulo ? `<div class="proof-role">${p.titulo}</div>` : ''}
        <div class="proof-desc">${p.descripcion}</div>
        ${p.logro ? `<div class="proof-achievement"><strong>Logro:</strong> ${p.logro}</div>` : ''}
      </div>
    `).join('');

    // Open Drawer
    document.getElementById('drawerBackdrop').classList.add('active');
    document.getElementById('proofDrawer').classList.add('active');
    this.sound.play('zone');
  }

  closeProofDrawer() {
    const backdrop = document.getElementById('drawerBackdrop');
    const drawer = document.getElementById('proofDrawer');
    if (backdrop) backdrop.classList.remove('active');
    if (drawer) drawer.classList.remove('active');
    document.querySelectorAll('.tactical-zone').forEach(z => z.classList.remove('active'));
    this.activeZoneId = null;
  }

  openContactModal() {
    const backdrop = document.getElementById('contactModalBackdrop');
    if (backdrop) backdrop.classList.add('active');
    this.sound.play('click');
  }

  closeContactModal() {
    const backdrop = document.getElementById('contactModalBackdrop');
    if (backdrop) backdrop.classList.remove('active');
  }

  render() {
    if (!this.data) return;
    const d = this.data;

    // Header & Persona
    document.getElementById('headerBrandName').textContent = d.persona.nombre;
    document.getElementById('headerBrandTitle').textContent = d.persona.titular;
    document.getElementById('recruiterModeBtn').innerHTML = `<span>${this.activeMode === 'interactive' ? d.ui.recruiter_mode_btn : d.ui.interactive_mode_btn}</span>`;

    // Telemetry text
    document.getElementById('telemetryBadge').textContent = d.ui.court_badge;
    document.getElementById('telemetrySubtitle').textContent = d.ui.court_subtitle;

    // Quick Filters
    const quickFiltersWrap = document.getElementById('quickFilters');
    if (quickFiltersWrap) {
      quickFiltersWrap.innerHTML = d.ui.filtros.map((f, i) => `
        <button class="filter-chip ${i === 0 ? 'active' : ''}" data-zone-id="${f.id}">
          ${f.label}
        </button>
      `).join('');
    }

    // Render Court Tactical Zones
    const zonesContainer = document.getElementById('tacticalZonesLayer');
    if (zonesContainer) {
      zonesContainer.innerHTML = d.capacidades.map(c => `
        <div class="tactical-zone ${c.coordenadas.y > 55 ? 'zone-bottom' : ''}" 
             data-zone-id="${c.id}" 
             style="left: ${c.coordenadas.x}%; top: ${c.coordenadas.y}%;"
             tabindex="0"
             role="button"
             aria-label="${c.titulo}">
          <div class="zone-marker">
            ${this.getZoneIcon(c.icono)}
          </div>
          <div class="zone-label-card">
            <div class="zone-prob-title">${c.titulo}</div>
            <div class="zone-metric-badge">${c.cifra_destacada}</div>
          </div>
        </div>
      `).join('');

      // Add click listeners to tactical zones
      zonesContainer.querySelectorAll('.tactical-zone').forEach(zoneEl => {
        const id = zoneEl.dataset.zoneId;
        zoneEl.addEventListener('click', () => {
          if (this.court) this.court.sendBallToZone(id);
          this.openProofDrawer(id);
        });
        zoneEl.addEventListener('keydown', (e) => {
          if (e.key === 'Enter' || e.key === ' ') {
            e.preventDefault();
            if (this.court) this.court.sendBallToZone(id);
            this.openProofDrawer(id);
          }
        });
      });
    }

    // Render Classic Recruiter CV View
    this.renderRecruiterView();

    // Render Contact Modal Info
    this.renderContactModal();
  }

  getZoneIcon(iconName) {
    // Accessible lightweight inline SVG icons
    switch (iconName) {
      case 'cpu':
        return `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor"><rect x="4" y="4" width="16" height="16" rx="2"/><rect x="9" y="9" width="6" height="6"/><path d="M9 1v3M15 1v3M9 20v3M15 20v3M20 9h3M20 14h3M1 9h3M1 14h3"/></svg>`;
      case 'shield-check':
        return `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/><path d="m9 12 2 2 4-4"/></svg>`;
      case 'users':
        return `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor"><path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M22 21v-2a4 4 0 0 0-3-3.87M16 3.13a4 4 0 0 1 0 7.75"/></svg>`;
      case 'globe':
        return `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor"><circle cx="12" cy="12" r="10"/><line x1="2" y1="12" x2="22" y2="12"/><path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z"/></svg>`;
      case 'zap':
        return `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor"><polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2"/></svg>`;
      case 'flame':
      default:
        return `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor"><path d="M8.5 14.5A2.5 2.5 0 0 0 11 12c0-1.38-.5-2-1-3-1.072-2.143-.224-4.054 2-6 .5 2.5 2 4.9 4 6.5 2 1.6 3 3.5 3 5.5a7 7 0 1 1-14 0c0-1.153.433-2.294 1-3a2.5 2.5 0 0 0 2.5 3z"/></svg>`;
    }
  }

  renderRecruiterView() {
    const d = this.data;
    const rContainer = document.getElementById('recruiterContainer');
    if (!rContainer) return;

    rContainer.innerHTML = `
      <div class="recruiter-header">
        <div class="recruiter-headline">
          <h1>${d.persona.nombre}</h1>
          <h2>${d.persona.titular}</h2>
          <div class="recruiter-contact-grid">
            <div class="recruiter-contact-item">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"/></svg>
              <a href="tel:${d.persona.contacto.telefono}">${d.persona.contacto.telefono}</a>
            </div>
            <div class="recruiter-contact-item">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"/><polyline points="22,6 12,13 2,6"/></svg>
              <a href="mailto:${d.persona.contacto.email}">${d.persona.contacto.email}</a>
            </div>
            <div class="recruiter-contact-item">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"/><rect x="2" y="9" width="4" height="12"/><circle cx="4" cy="4" r="2"/></svg>
              <a href="${d.persona.contacto.linkedin_url}" target="_blank" rel="noopener">${d.persona.contacto.linkedin}</a>
            </div>
            <div class="recruiter-contact-item">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"/><circle cx="12" cy="10" r="3"/></svg>
              <span>${d.persona.contacto.ubicacion}</span>
            </div>
          </div>
        </div>
        <div class="recruiter-actions">
          <button id="printCvBtn" class="btn btn-recruiter">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polyline points="6 9 6 2 18 2 18 9"/><path d="M6 18H4a2 2 0 0 1-2-2v-5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v5a2 2 0 0 1-2 2h-2"/><rect x="6" y="14" width="12" height="8"/></svg>
            ${d.ui.print_btn}
          </button>
          <button class="btn btn-secondary open-contact-btn">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/></svg>
            ${d.ui.contact_btn}
          </button>
        </div>
      </div>

      <!-- Resumen Profesional -->
      <section class="cv-section">
        <h3 class="cv-section-title">
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/></svg>
          ${this.currentLang === 'es' ? 'Perfil Profesional' : 'Professional Profile'}
        </h3>
        <p class="cv-summary-text">${d.persona.acerca_de}</p>
      </section>

      <!-- Experiencia Laboral -->
      <section class="cv-section">
        <h3 class="cv-section-title">
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="2" y="7" width="20" height="14" rx="2" ry="2"/><path d="M16 21V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16"/></svg>
          ${this.currentLang === 'es' ? 'Experiencia Laboral' : 'Work Experience'}
        </h3>
        <div class="cv-timeline">
          ${d.experiencia.map(exp => `
            <div class="cv-timeline-item">
              <div class="cv-item-header">
                <span class="cv-item-title">${exp.puesto}</span>
                <span class="cv-item-period">${exp.periodo}</span>
              </div>
              <div class="cv-item-company">${exp.empresa}</div>
              <p class="cv-item-desc">${exp.resumen}</p>
              <ul class="cv-item-bullets">
                ${exp.responsabilidades.map(r => `<li>${r}</li>`).join('')}
              </ul>
            </div>
          `).join('')}
        </div>
      </section>

      <!-- Educación & Erasmus -->
      <section class="cv-section">
        <h3 class="cv-section-title">
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M22 10v6M2 10l10-5 10 5-10 5z"/><path d="M6 12v5c3 3 9 3 12 0v-5"/></svg>
          ${this.currentLang === 'es' ? 'Educación y Formación Internacional' : 'Education & International Studies'}
        </h3>
        <div class="cv-timeline">
          ${d.educacion.map(edu => `
            <div class="cv-timeline-item">
              <div class="cv-item-header">
                <span class="cv-item-title">${edu.titulacion}</span>
                <span class="cv-item-period">${edu.periodo}</span>
              </div>
              <div class="cv-item-company">${edu.institucion} (${edu.ubicacion})</div>
              <p class="cv-item-desc">${edu.destacado}</p>
            </div>
          `).join('')}
        </div>
      </section>

      <!-- Habilidades e Idiomas -->
      <section class="cv-section">
        <h3 class="cv-section-title">
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/></svg>
          ${this.currentLang === 'es' ? 'Habilidades e Idiomas' : 'Skills & Languages'}
        </h3>
        <div class="skills-grid">
          <div class="skills-category">
            <div class="skills-category-title">${this.currentLang === 'es' ? 'Habilidades Interpersonales & Liderazgo' : 'Interpersonal & Leadership'}</div>
            <div class="skills-tags-wrap">
              ${d.habilidades.interpersonales.map(s => `<span class="skill-tag skill-tag-volt" title="${s.descripcion}">${s.nombre}</span>`).join('')}
            </div>
          </div>
          <div class="skills-category">
            <div class="skills-category-title">${this.currentLang === 'es' ? 'Técnicas & Negocio Digital' : 'Technical & Digital Business'}</div>
            <div class="skills-tags-wrap">
              ${d.habilidades.tecnicas_y_negocio.map(s => `<span class="skill-tag" title="${s.detalle}">${s.nombre}</span>`).join('')}
            </div>
          </div>
          <div class="skills-category">
            <div class="skills-category-title">${this.currentLang === 'es' ? 'Idiomas' : 'Languages'}</div>
            <div class="skills-tags-wrap">
              ${d.idiomas.map(l => `<span class="skill-tag"><strong>${l.idioma}:</strong> ${l.nivel}</span>`).join('')}
            </div>
          </div>
        </div>
      </section>
    `;

    // Reattach print button inside recruiter view
    const pBtn = document.getElementById('printCvBtn');
    if (pBtn) pBtn.addEventListener('click', () => window.print());

    const cBtns = rContainer.querySelectorAll('.open-contact-btn');
    cBtns.forEach(b => b.addEventListener('click', () => this.openContactModal()));
  }

  renderContactModal() {
    const d = this.data;
    const titleEl = document.getElementById('contactModalTitle');
    const descEl = document.getElementById('contactModalDesc');
    const telVal = document.getElementById('contactTelValue');
    const telLink = document.getElementById('contactTelLink');
    const emailVal = document.getElementById('contactEmailValue');
    const emailLink = document.getElementById('contactEmailLink');
    const linkedinVal = document.getElementById('contactLinkedinValue');
    const linkedinLink = document.getElementById('contactLinkedinLink');

    if (titleEl) titleEl.textContent = d.ui.quick_contact_title;
    if (descEl) descEl.textContent = d.ui.quick_contact_sub;

    if (telVal && telLink) {
      telVal.textContent = d.persona.contacto.telefono;
      telLink.href = `tel:${d.persona.contacto.telefono}`;
    }
    if (emailVal && emailLink) {
      emailVal.textContent = d.persona.contacto.email;
      emailLink.href = `mailto:${d.persona.contacto.email}?subject=Contacto%20desde%20CV%20Interactivo`;
    }
    if (linkedinVal && linkedinLink) {
      linkedinVal.textContent = d.persona.contacto.linkedin;
      linkedinLink.href = d.persona.contacto.linkedin_url;
    }
  }

  setupDevToolsEasterEgg() {
    console.log(
      `%c
  🎾 MATCH POINT — Padel Court CV v2.0
  ==============================================
   ___                      _       
  |_ _|__ _ _ _  __ _ __(_)___ 
   | |/ _\` | ' \\/ _\` / _| / _ \\
  |___\\__, |_||_\\__,_\\__|\\___/
      |___/                    
  SÁNCHEZ SÁNCHEZ | Data Science × Digital Business × Padel Coach
  
  ¡Hola, reclutador o profesor curioso!
  Si estás explorando la consola, aquí tienes funciones secretas:
  - ignacio.contratar() -> Despliega los canales de contacto directo
  - ignacio.smash()     -> Desbloquea el modo de pelotas triples
  - ignacio.stats()     -> Resumen técnico del candidato
  ==============================================
      `,
      'color: #ccff00; background: #070b14; font-size: 11px; font-weight: bold; padding: 10px; border-radius: 8px;'
    );

    window.ignacio = {
      contratar: () => {
        this.openContactModal();
        return "Abriendo panel de contacto...";
      },
      smash: () => {
        this.triggerKonamiEasterEgg();
        return "¡Super Smash activado en la pista!";
      },
      stats: () => {
        console.table({
          "Data & IA": "6 meses consultoría tecnológica real (Atmira)",
          "Auditoría Financiera": "2 ejercicios (Capital Auditors)",
          "Liderazgo en Pista": "+3 años formador de pádel (Rosales)",
          "Formación Híbrida": "Doble titulación Digital Business + Data Science (ESIC)",
          "Internacional": "Erasmus ICHEC Bruselas"
        });
        return "Estadísticas cargadas con éxito.";
      }
    };
  }
}

// Start application when DOM is ready
document.addEventListener('DOMContentLoaded', () => {
  window.app = new App();
});
