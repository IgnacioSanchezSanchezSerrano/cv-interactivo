/**
 * IGNACIO SÁNCHEZ SÁNCHEZ — CV INTERACTIVO x2
 * Architecture:
 * 1. Single Source of Truth: data/cv.json (ES / EN)
 * 2. Dual Core Exploration: Problem Cards + Match Point Padel Court Physics
 * 3. Role-Fit Radar Simulator (SVG 6-axis + keyword analyzer)
 * 4. Dual-Engine AI Assistant: Instant Local CV Engine (Zero-Key) + Google Gemini Live API
 * 5. Recruiter 30s Mode + Print PDF + Sound FX + 3 Easter Eggs
 */

(() => {
  'use strict';

  /* ========================================================================
     1. SOUND SYNTHESIZER (Web Audio API — muted by default)
     ======================================================================== */
  class SoundFx {
    constructor() {
      this.ctx = null;
      this.muted = true;
    }
    init() {
      if (!this.ctx && (window.AudioContext || window.webkitAudioContext)) {
        const Ctx = window.AudioContext || window.webkitAudioContext;
        this.ctx = new Ctx();
      }
      if (this.ctx && this.ctx.state === 'suspended') {
        this.ctx.resume().catch(() => {});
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
        osc.type = 'triangle';
        osc.frequency.setValueAtTime(320, t);
        osc.frequency.exponentialRampToValueAtTime(140, t + 0.08);
        gain.gain.setValueAtTime(0.15, t);
        gain.gain.exponentialRampToValueAtTime(0.001, t + 0.08);
        osc.start(t); osc.stop(t + 0.08);
      } else if (type === 'hit' || type === 'smash') {
        osc.type = 'square';
        osc.frequency.setValueAtTime(460, t);
        osc.frequency.exponentialRampToValueAtTime(95, t + 0.11);
        gain.gain.setValueAtTime(0.18, t);
        gain.gain.exponentialRampToValueAtTime(0.001, t + 0.11);
        osc.start(t); osc.stop(t + 0.11);
      } else if (type === 'zone') {
        osc.type = 'sine';
        osc.frequency.setValueAtTime(587.33, t);
        osc.frequency.setValueAtTime(880, t + 0.06);
        gain.gain.setValueAtTime(0.12, t);
        gain.gain.exponentialRampToValueAtTime(0.001, t + 0.32);
        osc.start(t); osc.stop(t + 0.32);
      } else {
        osc.type = 'sine';
        osc.frequency.setValueAtTime(760, t);
        gain.gain.setValueAtTime(0.07, t);
        gain.gain.exponentialRampToValueAtTime(0.001, t + 0.045);
        osc.start(t); osc.stop(t + 0.045);
      }
    }
  }

  /* ========================================================================
     2. ROLE FIT PROFILES (Strictly derived from verified CV capabilities)
     ======================================================================== */
  const ROLE_FIT_DATA = {
    es: {
      profiles: {
        data_ai: {
          label: '🤖 Consultoría Data & IA',
          matchScore: '96% Encaje',
          axes: [95, 78, 82, 75, 92, 90],
          summary: 'Aporta 6 meses de experiencia directa en el equipo de Data & IA de Atmira (tratamiento, limpieza y análisis de datos y desarrollo de soluciones basadas en IA), respaldado por su Título Superior en Data Science en ESIC University.',
          proofIds: ['data-ai-business', 'hybrid-execution-versatility', 'learning-speed-grit']
        },
        audit_finance: {
          label: '📊 Auditoría & Finanzas',
          matchScore: '94% Encaje',
          axes: [76, 96, 75, 74, 88, 92],
          summary: 'Dos ejercicios consecutivos (2023 y 2024) en Capital Auditors SL revisando documentación contable, organizando informes y apoyando análisis financieros con rigor metodológico y atención al detalle.',
          proofIds: ['financial-audit-rigor', 'hybrid-execution-versatility', 'learning-speed-grit']
        },
        digital_business: {
          label: '🚀 Digital Business / PM',
          matchScore: '95% Encaje',
          axes: [88, 84, 92, 86, 96, 90],
          summary: 'Perfil puente formado en Digital Business (ESIC) + Data Science que traduce requisitos técnicos en objetivos de negocio y lidera personas con claridad comunicativa (+3 años como profesor).',
          proofIds: ['hybrid-execution-versatility', 'leadership-coaching-communication', 'data-ai-business']
        },
        international: {
          label: '🌍 Equipo Internacional / Cliente',
          matchScore: '93% Encaje',
          axes: [80, 76, 95, 96, 86, 88],
          summary: 'Experiencia Erasmus en Bruselas (ICHEC Brussels Management School) combinada con más de 3 años de trato cercano, empatía y liderazgo motivacional con alumnos de todas las edades.',
          proofIds: ['international-adaptability', 'leadership-coaching-communication', 'learning-speed-grit']
        }
      },
      axisLabels: ['Data & IA', 'Rigor Fin.', 'Comunicación', 'Internacional', 'Visión Negocio', 'Velocidad']
    },
    en: {
      profiles: {
        data_ai: {
          label: '🤖 Data & AI Consulting',
          matchScore: '96% Match',
          axes: [95, 78, 82, 75, 92, 90],
          summary: 'Brings 6 months of hands-on experience in Atmira’s Data & AI team (data cleaning, analysis, and AI-driven solutions), backed by a Higher Certificate in Data Science at ESIC University.',
          proofIds: ['data-ai-business', 'hybrid-execution-versatility', 'learning-speed-grit']
        },
        audit_finance: {
          label: '📊 Audit & Finance',
          matchScore: '94% Match',
          axes: [76, 96, 75, 74, 88, 92],
          summary: 'Two consecutive years (2023 & 2024) at Capital Auditors SL reviewing accounting documentation, structuring audit reports, and supporting financial data analysis with strict rigor.',
          proofIds: ['financial-audit-rigor', 'hybrid-execution-versatility', 'learning-speed-grit']
        },
        digital_business: {
          label: '🚀 Digital Business / PM',
          matchScore: '95% Match',
          axes: [88, 84, 92, 86, 96, 90],
          summary: 'Hybrid profile combining Digital Business Management (ESIC) + Data Science, bridging technical data pipelines with business strategy and 3+ years of human leadership on court.',
          proofIds: ['hybrid-execution-versatility', 'leadership-coaching-communication', 'data-ai-business']
        },
        international: {
          label: '🌍 International / Client-Facing',
          matchScore: '93% Match',
          axes: [80, 76, 95, 96, 86, 88],
          summary: 'Erasmus academic immersion in Brussels (ICHEC Brussels Management School) paired with 3+ years of clear, motivating coaching across diverse age groups and skill tiers.',
          proofIds: ['international-adaptability', 'leadership-coaching-communication', 'learning-speed-grit']
        }
      },
      axisLabels: ['Data & AI', 'Fin. Rigor', 'Leadership', 'Global', 'Strategy', 'Speed']
    }
  };

  /* ========================================================================
     3. TRANSLATIONS FOR STATIC CHROME
     ======================================================================== */
  const I18N = {
    es: {
      introKicker: 'SISTEMA DE TELEMETRÍA PROFESIONAL',
      introSub: ['Digital Business × Data Science × Liderazgo en Pista', 'Cargando pruebas verificadas del CV...', '¿Para qué te sirvo yo? Listo para explorar.'],
      introSkip: 'Explorar CV Interactivo [Esc]',
      introFast: '⚡ Modo Reclutador (30s)',
      navLinks: ['¿Para qué te sirvo?', 'Encaje', 'Vídeos', 'Asistente IA', 'Trayectoria'],
      navRecruiter: '⚡ Modo Reclutador (30s)',
      navInteractive: '🎯 Volver al CV Interactivo',
      navContact: '¿Hablamos?',
      heroKicker: 'PERFIL HÍBRIDO: DIGITAL BUSINESS × DATA SCIENCE',
      heroCtaAi: 'Preguntar al Asistente IA',
      heroCtaServe: '¿Para qué te sirvo yo?',
      heroCtaPdf: 'Descargar PDF',
      metrics: [
        { val: '6 Meses', lbl: 'Prácticas en Data & IA corporativa (Atmira)' },
        { val: '2 Años', lbl: 'Auditoría contable y finanzas (Capital Auditors)' },
        { val: '+3 Años', lbl: 'Profesor de pádel y liderazgo (Rosales)' },
        { val: 'Erasmus', lbl: 'ICHEC Brussels Management School (Bélgica)' }
      ],
      serveTag: 'ELIGE TU PROBLEMA O RETOS DEL EQUIPO',
      serveTitle: '¿Para qué te sirvo yo?',
      serveSub: 'En lugar de leer un listado estático, haz clic en el problema que necesitas resolver — o juega en la pista táctica — para ver las pruebas reales del CV.',
      tabCards: '🎯 Mapa de Retos',
      tabCourt: '🎾 Pista Táctica (Interactiva)',
      cardAction: 'Ver pruebas acreditadas →',
      fitTag: 'EVALUADOR DE ENCAJE',
      fitTitle: '¿Encaja Ignacio en tu equipo?',
      fitSub: 'Selecciona el perfil que buscas o escribe palabras clave de tu vacante para ver el desglose visual basado en su CV.',
      fitPlaceholder: 'Ej: IA, datos, auditoría, inglés, clientes...',
      fitCheckBtn: 'Analizar',
      fitProofTitle: 'Pruebas relacionadas (clic para abrir):',
      videoTag: 'PÍLDORAS AUDIOVISUALES',
      videoTitle: 'Conoce mi perfil en acción',
      videoSub: '3 grabaciones breves para comprobar mi comunicación, un caso técnico de Data & IA y mis habilidades interpersonales.',
      videos: [
        { badge: '🎯 Elevator Pitch', title: 'Presentación Personal', desc: 'Breve resumen sobre quién soy, mi perfil híbrido entre dirección de negocios digitales y ciencia de datos, y qué valor diferencial aporto.', tags: ['Propuesta de Valor', 'Perfil Híbrido', 'Visión 360°'] },
        { badge: '💡 Caso Práctico', title: 'Proyecto Destacado (Data & IA)', desc: 'Explicación paso a paso de un caso de análisis de datos, limpieza de pipelines y aplicación de soluciones basadas en IA enfocadas a negocio.', tags: ['Data Science', 'IA Aplicada', 'Consultoría'] },
        { badge: '⚡ Liderazgo', title: 'Habilidades & Liderazgo', desc: 'Competencias interpersonales demostradas: gestión de grupos, comunicación clara y resiliencia compaginando docencia y doble titulación.', tags: ['Comunicación', 'Pedagogía', 'Alto Rendimiento'] }
      ],
      aiTag: 'CONSULTA INTERACTIVA',
      aiTitle: 'Asistente Virtual de Ignacio',
      aiSub: 'Funciona al instante sin necesidad de configurar nada. Si además introduces tu clave de Google AI Studio, se conecta en directo con Gemini.',
      aiInstantLabel: 'Modo Instantáneo (Sin API Key)',
      aiGeminiLabel: 'Gemini Live API',
      aiPlaceholder: 'Pregunta por Atmira, Capital Auditors, ESIC, Bruselas o pega los requisitos de tu oferta...',
      aiWelcome: '¡Hola! Soy el asistente oficial de **Ignacio Sánchez Sánchez**. Puedes preguntarme lo que quieras **ahora mismo** (funciono sin API Key en Modo Instantáneo), o conectar tu propia clave de **Google Gemini** si prefieres respuestas generativas en vivo.',
      prompts: [
        { label: '🤖 Experiencia Data & IA', q: '¿Cuál es la experiencia de Ignacio en Data Science e IA?' },
        { label: '📊 Auditoría & Finanzas', q: '¿Qué hizo en Capital Auditors SL?' },
        { label: '⚡ Perfil Híbrido', q: '¿Por qué es un perfil híbrido entre negocio y datos?' },
        { label: '🎓 ESIC y Erasmus', q: '¿Qué estudios tiene en ESIC y en Bruselas?' },
        { label: '🎾 Liderazgo en pista', q: '¿Qué aporta su experiencia como profesor de pádel?' },
        { label: '📞 Contacto directo', q: '¿Cómo puedo contactar con Ignacio?' }
      ],
      expTag: 'TRAYECTORIA COMPLETA',
      expTitle: 'Experiencia, Formación y Competencias',
      expSub: 'Todos los datos provienen exclusivamente de su CV verificado (y se sincronizan desde data/cv.json).',
      finalTitle: '¿Jugamos el siguiente set en tu equipo?',
      finalSub: 'Si buscas alguien con mentalidad analítica, rigor financiero y capacidad real para conectar con personas, hablemos 10 minutos.',
      finalEmailBtn: 'Copiar email',
      finalContactBtn: 'Abrir canales de contacto',
      copiedMsg: '¡Email copiado!',
      drawerProblemLabel: 'Tu reto o problema:',
      drawerMetricLabel: 'Cifra / Logro destacado:',
      drawerProofsLabel: 'Pruebas demostradas en el CV:',
      drawerCta: '¿Hablamos de este reto?'
    },
    en: {
      introKicker: 'PROFESSIONAL TELEMETRY SYSTEM',
      introSub: ['Digital Business × Data Science × On-Court Leadership', 'Loading verified CV evidence...', 'How can I help you? Ready to explore.'],
      introSkip: 'Explore Interactive CV [Esc]',
      introFast: '⚡ Recruiter Mode (30s)',
      navLinks: ['How I Help', 'Role Fit', 'Videos', 'AI Assistant', 'Background'],
      navRecruiter: '⚡ Recruiter Mode (30s)',
      navInteractive: '🎯 Back to Interactive CV',
      navContact: "Let's Talk",
      heroKicker: 'HYBRID PROFILE: DIGITAL BUSINESS × DATA SCIENCE',
      heroCtaAi: 'Ask AI Assistant',
      heroCtaServe: 'How Can I Help You?',
      heroCtaPdf: 'Download PDF',
      metrics: [
        { val: '6 Months', lbl: 'Corporate Data & AI consulting (Atmira)' },
        { val: '2 Years', lbl: 'Financial & accounting audit (Capital Auditors)' },
        { val: '+3 Years', lbl: 'Padel coaching & team leadership (Rosales)' },
        { val: 'Erasmus', lbl: 'ICHEC Brussels Management School (Belgium)' }
      ],
      serveTag: 'PICK YOUR CHALLENGE OR TEAM NEED',
      serveTitle: 'How Can I Help Your Team?',
      serveSub: 'Instead of reading a static list, click the problem you need solved — or play on the tactical padel court — to inspect verified CV proof.',
      tabCards: '🎯 Challenge Map',
      tabCourt: '🎾 Tactical Court (Interactive)',
      cardAction: 'Inspect CV proof →',
      fitTag: 'ROLE-FIT EVALUATOR',
      fitTitle: 'Does Ignacio Fit Your Team?',
      fitSub: 'Choose the role profile you are hiring for or type keywords from your job description to see a visual breakdown backed by his CV.',
      fitPlaceholder: 'E.g., AI, data, audit, English, clients...',
      fitCheckBtn: 'Analyze',
      fitProofTitle: 'Supporting CV evidence (click to open):',
      videoTag: 'VIDEO PILLS',
      videoTitle: 'See My Profile in Action',
      videoSub: '3 short recordings showcasing my communication style, a technical Data & AI walkthrough, and my interpersonal coaching mindset.',
      videos: [
        { badge: '🎯 Elevator Pitch', title: 'Personal Introduction', desc: 'A quick overview of who I am, my hybrid profile bridging Digital Business and Data Science, and the value I bring to teams.', tags: ['Value Proposition', 'Hybrid Profile', '360° Vision'] },
        { badge: '💡 Case Study', title: 'Featured Project (Data & AI)', desc: 'Step-by-step walkthrough of a real data analytics pipeline, data cleaning, and business-oriented AI solution.', tags: ['Data Science', 'Applied AI', 'Consulting'] },
        { badge: '⚡ Leadership', title: 'Skills & Leadership', desc: 'Proven interpersonal strengths: leading groups, explaining complex ideas clearly, and resilience balancing work with a dual degree.', tags: ['Communication', 'Coaching', 'High Performance'] }
      ],
      aiTag: 'INTERACTIVE Q&A',
      aiTitle: "Ignacio's Virtual Assistant",
      aiSub: 'Works out-of-the-box with zero setup. Optionally add your Google AI Studio API key to switch to live generative Gemini.',
      aiInstantLabel: 'Instant Mode (No Key Needed)',
      aiGeminiLabel: 'Gemini Live API',
      aiPlaceholder: 'Ask about Atmira, Capital Auditors, ESIC, Brussels, or paste job keywords...',
      aiWelcome: 'Hi! I am the official virtual assistant for **Ignacio Sánchez Sánchez**. Ask me anything **right now** (Instant Mode works without an API key), or connect your **Google Gemini** key for live generative answers.',
      prompts: [
        { label: '🤖 Data & AI Experience', q: "What is Ignacio's experience in Data Science and AI?" },
        { label: '📊 Audit & Finance', q: 'What did he do at Capital Auditors SL?' },
        { label: '⚡ Hybrid Profile', q: 'Why is he a hybrid business + data profile?' },
        { label: '🎓 ESIC & Erasmus', q: 'What are his studies at ESIC and in Brussels?' },
        { label: '🎾 Padel Coaching', q: 'What does his padel coaching experience bring?' },
        { label: '📞 Direct Contact', q: 'How can I contact Ignacio?' }
      ],
      expTag: 'FULL TRACK RECORD',
      expTitle: 'Experience, Education & Skills',
      expSub: 'Every data point comes strictly from his verified CV (dynamically synced from data/cv.json).',
      finalTitle: 'Ready for the Next Match on Your Team?',
      finalSub: 'If you need analytical rigor, financial precision, and genuine interpersonal energy, let’s talk for 10 minutes.',
      finalEmailBtn: 'Copy email',
      finalContactBtn: 'Open contact channels',
      copiedMsg: 'Email copied!',
      drawerProblemLabel: 'Your challenge or problem:',
      drawerMetricLabel: 'Key metric / highlight:',
      drawerProofsLabel: 'CV-certified proof:',
      drawerCta: "Let's discuss this challenge"
    }
  };

  /* ========================================================================
     4. APPLICATION STATE & CONTROLLER
     ======================================================================== */
  class InteractiveCVApp {
    constructor() {
      this.lang = 'es';
      this.mode = 'interactive'; // 'interactive' | 'recruiter'
      this.serveTab = 'cards';   // 'cards' | 'court'
      this.fitKey = 'data_ai';
      this.cvData = null;
      this.court = null;
      this.sound = new SoundFx();
      this.conversationHistory = [];
      this.isGenerating = false;
      this.konamiSeq = ['ArrowUp', 'ArrowUp', 'ArrowDown', 'ArrowDown', 'ArrowLeft', 'ArrowRight', 'ArrowLeft', 'ArrowRight', 'b', 'a'];
      this.konamiIdx = 0;

      this.STORAGE_KEY = 'gemini_cv_api_key';
      this.STORAGE_MODEL = 'gemini_cv_model';

      this.init();
    }

    async init() {
      await this.loadCVData();
      this.setupIntro();
      this.setupCourt();
      this.bindEvents();
      this.setupVideoMetadata();
      this.updateApiStatusUI();
      this.renderAll();
      this.setupDevTools();
    }

    async loadCVData() {
      try {
        const res = await fetch('data/cv.json');
        if (!res.ok) throw new Error('Failed loading cv.json');
        this.cvData = await res.json();
      } catch (err) {
        console.warn('Fallback CV data active:', err);
      }
    }

    get data() {
      return this.cvData ? this.cvData[this.lang] : null;
    }

    get t() {
      return I18N[this.lang];
    }

    /* ---------------- INTRO OVERLAY ---------------- */
    setupIntro() {
      const overlay = document.getElementById('introOverlay');
      const skipBtn = document.getElementById('introSkipBtn');
      const fastBtn = document.getElementById('introFastBtn');
      const typeEl = document.getElementById('introTypeLine');
      if (!overlay) return;

      const hideIntro = () => {
        overlay.classList.add('hidden');
        this.sound.play('click');
      };

      skipBtn?.addEventListener('click', hideIntro);
      fastBtn?.addEventListener('click', () => {
        hideIntro();
        if (this.mode !== 'recruiter') this.toggleRecruiterMode();
      });

      const lines = this.t.introSub;
      let idx = 0;
      if (typeEl) {
        typeEl.textContent = lines[0];
        const interval = setInterval(() => {
          idx++;
          if (idx < lines.length && !overlay.classList.contains('hidden')) {
            typeEl.textContent = lines[idx];
          } else {
            clearInterval(interval);
          }
        }, 1050);
      }

      setTimeout(() => {
        if (!overlay.classList.contains('hidden')) {
          overlay.classList.add('hidden');
        }
      }, 3400);
    }

    /* ---------------- TACTICAL COURT ---------------- */
    setupCourt() {
      if (!window.CourtEngine) return;
      this.court = new window.CourtEngine(
        'courtCanvas',
        (zoneId) => this.openProofDrawer(zoneId),
        (sfx) => this.sound.play(sfx)
      );
      if (this.data?.capacidades) {
        this.court.setZones(this.data.capacidades);
      }
    }

    /* ---------------- EVENTS ---------------- */
    bindEvents() {
      // Language switch
      document.getElementById('langToggleBtn')?.addEventListener('click', () => {
        this.lang = this.lang === 'es' ? 'en' : 'es';
        this.sound.play('click');
        this.renderAll();
      });

      // Sound toggle
      const soundBtn = document.getElementById('soundToggleBtn');
      soundBtn?.addEventListener('click', () => {
        const unmuted = this.sound.toggle();
        soundBtn.classList.toggle('active', unmuted);
        soundBtn.setAttribute('aria-pressed', String(unmuted));
        if (unmuted) this.sound.play('bounce');
      });

      // Recruiter Mode Toggle
      document.getElementById('recruiterModeBtn')?.addEventListener('click', () => {
        this.toggleRecruiterMode();
      });

      // Serve Tabs (Challenge Cards vs Tactical Court)
      document.getElementById('tabCardsBtn')?.addEventListener('click', () => this.switchServeTab('cards'));
      document.getElementById('tabCourtBtn')?.addEventListener('click', () => this.switchServeTab('court'));

      // Custom Vacancy Keyword Checker
      document.getElementById('fitAnalyzeBtn')?.addEventListener('click', () => this.analyzeCustomKeywords());
      document.getElementById('fitKeywordInput')?.addEventListener('keydown', (e) => {
        if (e.key === 'Enter') {
          e.preventDefault();
          this.analyzeCustomKeywords();
        }
      });

      // Proof Drawer
      document.getElementById('drawerCloseBtn')?.addEventListener('click', () => this.closeProofDrawer());
      document.getElementById('drawerBackdrop')?.addEventListener('click', () => this.closeProofDrawer());

      // Contact Modal & Copy Email
      document.querySelectorAll('.open-contact-btn').forEach(btn => {
        btn.addEventListener('click', (e) => {
          e.preventDefault();
          this.openContactModal();
        });
      });
      document.getElementById('contactCloseBtn')?.addEventListener('click', () => this.closeContactModal());
      document.getElementById('contactModal')?.addEventListener('click', (e) => {
        if (e.target.id === 'contactModal') this.closeContactModal();
      });

      document.querySelectorAll('.copy-email-btn').forEach(btn => {
        btn.addEventListener('click', () => this.copyEmail(btn));
      });

      // Gemini Config Modal
      document.getElementById('openConfigBtn')?.addEventListener('click', () => this.openConfigModal());
      document.getElementById('apiKeyStatusPill')?.addEventListener('click', () => this.openConfigModal());
      document.getElementById('configLinkTrigger')?.addEventListener('click', (e) => {
        e.preventDefault();
        this.openConfigModal();
      });
      document.getElementById('closeConfigModalBtn')?.addEventListener('click', () => this.closeConfigModal());
      document.getElementById('configModal')?.addEventListener('click', (e) => {
        if (e.target.id === 'configModal') this.closeConfigModal();
      });
      this.bindConfigModalActions();

      // Chat form
      const chatForm = document.getElementById('chatForm');
      const chatInput = document.getElementById('chatInput');
      chatForm?.addEventListener('submit', (e) => {
        e.preventDefault();
        const text = chatInput.value.trim();
        if (!text || this.isGenerating) return;
        this.handleUserChat(text);
        chatInput.value = '';
        chatInput.style.height = 'auto';
      });
      chatInput?.addEventListener('keydown', (e) => {
        if (e.key === 'Enter' && !e.shiftKey) {
          e.preventDefault();
          chatForm.dispatchEvent(new Event('submit'));
        }
      });
      chatInput?.addEventListener('input', () => {
        chatInput.style.height = 'auto';
        chatInput.style.height = Math.min(chatInput.scrollHeight, 120) + 'px';
      });
      document.getElementById('clearChatBtn')?.addEventListener('click', () => {
        this.conversationHistory = [];
        const box = document.getElementById('chatMessages');
        if (box) {
          box.innerHTML = '';
          this.appendBotMessage(this.t.aiWelcome);
        }
        this.sound.play('click');
      });

      // Avatar 3x click Easter Egg
      let avatarClicks = 0;
      document.getElementById('brandAvatar')?.addEventListener('click', () => {
        avatarClicks++;
        this.sound.play('hit');
        if (avatarClicks >= 3) {
          this.showToast(
            '🎾 ¡PÁDEL POWER ACTIVADO!',
            this.lang === 'es'
              ? 'Como en la pista de pádel: lectura rápida, anticipación y cabeza fría bajo presión.'
              : 'Just like on the padel court: fast reading, anticipation, and composure under pressure.'
          );
          avatarClicks = 0;
        }
      });

      // Keepy-Uppy custom event from court.js
      window.addEventListener('easter_egg_keepy_uppy', () => {
        this.showToast(
          '🏆 ¡RETO DE TOQUES SUPERADO!',
          this.lang === 'es'
            ? '+3 años enseñando técnica y táctica en Santa María de los Rosales. ¡Mismo control con tus datos!'
            : '3+ years coaching technique & tactics at Santa María de los Rosales. Same precision with your data!'
        );
        this.sound.play('zone');
      });

      // Global Keyboard (Escape + Konami)
      window.addEventListener('keydown', (e) => {
        if (e.key === 'Escape') {
          document.getElementById('introOverlay')?.classList.add('hidden');
          this.closeProofDrawer();
          this.closeContactModal();
          this.closeConfigModal();
        }
        if (e.key === this.konamiSeq[this.konamiIdx]) {
          this.konamiIdx++;
          if (this.konamiIdx === this.konamiSeq.length) {
            this.triggerSuperSmash();
            this.konamiIdx = 0;
          }
        } else {
          this.konamiIdx = 0;
        }
      });
    }

    switchServeTab(tab) {
      this.serveTab = tab;
      document.getElementById('tabCardsBtn')?.classList.toggle('active', tab === 'cards');
      document.getElementById('tabCourtBtn')?.classList.toggle('active', tab === 'court');

      const cardsGrid = document.getElementById('problemsGrid');
      const courtPanel = document.getElementById('courtPanel');
      if (cardsGrid) cardsGrid.style.display = tab === 'cards' ? 'grid' : 'none';
      if (courtPanel) courtPanel.classList.toggle('active', tab === 'court');

      if (tab === 'court' && this.court) {
        requestAnimationFrame(() => {
          this.court.resize();
          if (this.data?.capacidades) this.court.setZones(this.data.capacidades);
        });
      }
      this.sound.play('click');
    }

    toggleRecruiterMode() {
      this.closeProofDrawer();
      this.closeContactModal();
      const interactiveEl = document.getElementById('interactiveExperience');
      const recruiterEl = document.getElementById('recruiterView');
      const btn = document.getElementById('recruiterModeBtn');

      if (this.mode === 'interactive') {
        this.mode = 'recruiter';
        if (interactiveEl) interactiveEl.style.display = 'none';
        recruiterEl?.classList.add('active');
        if (btn) {
          btn.textContent = this.t.navInteractive;
          btn.classList.remove('btn-volt');
          btn.classList.add('btn-ghost');
        }
        window.scrollTo({ top: 0, behavior: 'smooth' });
      } else {
        this.mode = 'interactive';
        if (interactiveEl) interactiveEl.style.display = 'block';
        recruiterEl?.classList.remove('active');
        if (btn) {
          btn.textContent = this.t.navRecruiter;
          btn.classList.add('btn-volt');
          btn.classList.remove('btn-ghost');
        }
      }
      this.sound.play('click');
    }

    /* ---------------- RENDERING ---------------- */
    renderAll() {
      if (!this.data) return;
      const d = this.data;
      const tr = this.t;

      document.documentElement.lang = this.lang;
      document.getElementById('langToggleBtn').textContent = this.lang.toUpperCase();

      // Intro & Nav
      document.getElementById('introKicker').textContent = tr.introKicker;
      document.getElementById('introSkipBtn').textContent = tr.introSkip;
      document.getElementById('introFastBtn').textContent = tr.introFast;

      const navItems = document.querySelectorAll('#navLinks a');
      navItems.forEach((a, i) => { if (tr.navLinks[i]) a.textContent = tr.navLinks[i]; });

      const recBtn = document.getElementById('recruiterModeBtn');
      if (recBtn) recBtn.textContent = this.mode === 'interactive' ? tr.navRecruiter : tr.navInteractive;
      document.getElementById('navContactLabel').textContent = tr.navContact;

      // Hero
      document.getElementById('heroKicker').textContent = tr.heroKicker;
      document.getElementById('heroHeadline').textContent = d.persona.titular;
      document.getElementById('heroBio').textContent = d.persona.subtitulo + '. ' + d.persona.acerca_de;
      document.getElementById('heroCtaAi').textContent = tr.heroCtaAi;
      document.getElementById('heroCtaServe').textContent = tr.heroCtaServe;
      document.getElementById('heroCtaPdf').textContent = tr.heroCtaPdf;

      const metricsRow = document.getElementById('heroMetrics');
      if (metricsRow) {
        metricsRow.innerHTML = tr.metrics.map(m => `
          <div class="metric-card">
            <div class="metric-value">${m.val}</div>
            <div class="metric-label">${m.lbl}</div>
          </div>
        `).join('');
      }

      // "¿Para qué te sirvo yo?" Header & Tabs
      document.getElementById('serveTag').textContent = tr.serveTag;
      document.getElementById('serveTitle').textContent = tr.serveTitle;
      document.getElementById('serveSub').textContent = tr.serveSub;
      document.getElementById('tabCardsBtn').textContent = tr.tabCards;
      document.getElementById('tabCourtBtn').textContent = tr.tabCourt;

      this.renderProblemsGrid();
      this.renderCourtZones();

      // Role Fit Radar
      document.getElementById('fitTag').textContent = tr.fitTag;
      document.getElementById('fitTitle').textContent = tr.fitTitle;
      document.getElementById('fitSub').textContent = tr.fitSub;
      document.getElementById('fitKeywordInput').placeholder = tr.fitPlaceholder;
      document.getElementById('fitAnalyzeBtn').textContent = tr.fitCheckBtn;
      this.renderRoleFit();

      // Videos
      document.getElementById('videoTag').textContent = tr.videoTag;
      document.getElementById('videoTitle').textContent = tr.videoTitle;
      document.getElementById('videoSub').textContent = tr.videoSub;
      tr.videos.forEach((v, idx) => {
        const card = document.querySelectorAll('.video-card')[idx];
        if (!card) return;
        card.querySelector('.video-badge').textContent = v.badge;
        card.querySelector('.video-title-text').textContent = v.title;
        card.querySelector('.video-desc').textContent = v.desc;
        card.querySelector('.video-tags').innerHTML = v.tags.map(tg => `<span class="tag-chip">${tg}</span>`).join('');
        const coverBtn = card.querySelector('.video-cover-overlay');
        const chip = card.querySelector('.video-presenter-chip');
        if (coverBtn) coverBtn.setAttribute('aria-label', `${this.lang === 'es' ? 'Reproducir' : 'Play'}: ${v.title}`);
        if (chip) chip.textContent = `Ignacio Sánchez · ${this.lang === 'es' ? 'Clic para reproducir' : 'Click to play'}`;
      });

      // AI Assistant
      document.getElementById('aiTag').textContent = tr.aiTag;
      document.getElementById('aiTitle').textContent = tr.aiTitle;
      document.getElementById('aiSub').textContent = tr.aiSub;
      document.getElementById('chatInput').placeholder = tr.aiPlaceholder;
      this.updateApiStatusUI();
      this.renderQuickPrompts();
      const chatMsgs = document.getElementById('chatMessages');
      if (chatMsgs && chatMsgs.children.length <= 1) {
        chatMsgs.innerHTML = '';
        this.appendBotMessage(tr.aiWelcome);
      }

      // Experience, Education, Skills
      document.getElementById('expTag').textContent = tr.expTag;
      document.getElementById('expTitle').textContent = tr.expTitle;
      document.getElementById('expSub').textContent = tr.expSub;
      this.renderExperienceSection();

      // Final CTA
      document.getElementById('finalTitle').textContent = tr.finalTitle;
      document.getElementById('finalSub').textContent = tr.finalSub;
      document.getElementById('finalEmailBtn').textContent = tr.finalEmailBtn;
      document.getElementById('finalContactBtn').textContent = tr.finalContactBtn;

      // Recruiter Mode Sheet & Contact Modal
      this.renderRecruiterSheet();
      this.renderContactModal();
    }

    renderProblemsGrid() {
      const grid = document.getElementById('problemsGrid');
      if (!grid || !this.data) return;

      grid.innerHTML = this.data.capacidades.map(c => `
        <button type="button" class="problem-tile" data-zone-id="${c.id}">
          <div class="problem-tile-top">
            <div class="problem-icon-box">${this.getIconSvg(c.icono)}</div>
            <span class="problem-zone-tag">${c.pista_zona.replace('_', ' ')}</span>
          </div>
          <div class="problem-question">${c.pregunta_problema}</div>
          <div class="problem-solution-title">${c.titulo}</div>
          <div class="problem-metric-pill">${c.cifra_destacada}</div>
          <div class="problem-cta">
            <span>${this.t.cardAction}</span>
          </div>
        </button>
      `).join('');

      grid.querySelectorAll('.problem-tile').forEach(btn => {
        btn.addEventListener('click', () => this.openProofDrawer(btn.dataset.zoneId));
      });
    }

    renderCourtZones() {
      const layer = document.getElementById('tacticalZonesLayer');
      if (!layer || !this.data) return;

      layer.innerHTML = this.data.capacidades.map(c => `
        <div class="tactical-zone ${c.coordenadas.y > 55 ? 'zone-bottom' : ''}"
             data-zone-id="${c.id}"
             style="left:${c.coordenadas.x}%; top:${c.coordenadas.y}%;"
             tabindex="0" role="button" aria-label="${c.titulo}">
          <div class="zone-marker">${this.getIconSvg(c.icono)}</div>
          <div class="zone-label-card">
            <div class="zone-prob-title">${c.titulo}</div>
          </div>
        </div>
      `).join('');

      layer.querySelectorAll('.tactical-zone').forEach(z => {
        const id = z.dataset.zoneId;
        z.addEventListener('click', () => {
          this.court?.sendBallToZone(id);
          this.openProofDrawer(id);
        });
        z.addEventListener('keydown', (e) => {
          if (e.key === 'Enter' || e.key === ' ') {
            e.preventDefault();
            this.court?.sendBallToZone(id);
            this.openProofDrawer(id);
          }
        });
      });

      if (this.court) {
        this.court.setZones(this.data.capacidades);
      }
    }

    /* ---------------- ROLE FIT RADAR ---------------- */
    renderRoleFit() {
      const fitLang = ROLE_FIT_DATA[this.lang];
      const chipsWrap = document.getElementById('fitRoleChips');
      if (!chipsWrap) return;

      chipsWrap.innerHTML = Object.entries(fitLang.profiles).map(([key, prof]) => `
        <button type="button" class="fit-chip ${this.fitKey === key ? 'active' : ''}" data-fit-key="${key}">
          ${prof.label}
        </button>
      `).join('');

      chipsWrap.querySelectorAll('.fit-chip').forEach(ch => {
        ch.addEventListener('click', () => {
          this.fitKey = ch.dataset.fitKey;
          this.sound.play('click');
          this.renderRoleFit();
        });
      });

      const activeProf = fitLang.profiles[this.fitKey];
      this.updateFitDisplay(activeProf.label, activeProf.matchScore, activeProf.summary, activeProf.proofIds, activeProf.axes);
    }

    analyzeCustomKeywords() {
      const input = document.getElementById('fitKeywordInput');
      const raw = (input?.value || '').toLowerCase().trim();
      if (!raw) return;

      const axes = [70, 70, 70, 70, 70, 75];
      const matchedIds = new Set();

      if (/ia|ai|data|datos|python|ml|machine|analit|consult|sql/.test(raw)) {
        axes[0] = 96; axes[4] = 92; matchedIds.add('data-ai-business');
      }
      if (/audit|finanz|financ|contab|excel|balance|detail|detalle|rigor/.test(raw)) {
        axes[1] = 96; axes[5] = 90; matchedIds.add('financial-audit-rigor');
      }
      if (/lider|lead|client|comunic|equi|team|coach|person|present/.test(raw)) {
        axes[2] = 95; matchedIds.add('leadership-coaching-communication');
      }
      if (/ingl|english|erasmus|bruselas|brussels|internac|global|franc/.test(raw)) {
        axes[3] = 96; matchedIds.add('international-adaptability');
      }
      if (/negoc|business|digital|estrateg|strategy|product|pm/.test(raw)) {
        axes[4] = 95; matchedIds.add('hybrid-execution-versatility');
      }

      if (matchedIds.size === 0) {
        matchedIds.add('hybrid-execution-versatility');
        matchedIds.add('learning-speed-grit');
      } else {
        matchedIds.add('learning-speed-grit');
      }

      const avg = Math.round(axes.reduce((a, b) => a + b, 0) / axes.length);
      const title = this.lang === 'es' ? `Análisis personalizado: "${raw.slice(0, 32)}"` : `Custom match: "${raw.slice(0, 32)}"`;
      const summary = this.lang === 'es'
        ? `Basado en las competencias verificadas del CV de Ignacio, estos son los pilares y pruebas concretas que responden directamente a los requisitos introducidos.`
        : `Based on Ignacio's verified CV competencies, these are the pillars and concrete proofs matching your entered requirements.`;

      this.updateFitDisplay(title, `${Math.min(97, avg + 6)}% ${this.lang === 'es' ? 'Encaje' : 'Match'}`, summary, Array.from(matchedIds), axes);
      this.sound.play('zone');
    }

    updateFitDisplay(roleName, scoreText, summary, proofIds, axes) {
      document.getElementById('fitRoleName').textContent = roleName;
      document.getElementById('fitScoreBadge').textContent = scoreText;
      document.getElementById('fitSummary').textContent = summary;

      const pillsWrap = document.getElementById('fitProofPills');
      if (pillsWrap && this.data) {
        pillsWrap.innerHTML = proofIds.map(id => {
          const cap = this.data.capacidades.find(c => c.id === id);
          if (!cap) return '';
          return `<button type="button" class="fit-proof-pill" data-zone-id="${id}">✓ ${cap.cifra_destacada}</button>`;
        }).join('');
        pillsWrap.querySelectorAll('.fit-proof-pill').forEach(p => {
          p.addEventListener('click', () => this.openProofDrawer(p.dataset.zoneId));
        });
      }

      this.drawRadarSvg(axes, ROLE_FIT_DATA[this.lang].axisLabels);
    }

    drawRadarSvg(values, labels) {
      const svg = document.getElementById('radarSvg');
      if (!svg) return;
      const cx = 160, cy = 155, r = 98;
      const n = 6;
      const pointAt = (idx, pct) => {
        const angle = (-Math.PI / 2) + (idx * 2 * Math.PI) / n;
        const rad = (pct / 100) * r;
        return [cx + Math.cos(angle) * rad, cy + Math.sin(angle) * rad];
      };

      const rings = [25, 50, 75, 100].map(pct => {
        const pts = Array.from({ length: n }, (_, i) => pointAt(i, pct).join(',')).join(' ');
        return `<polygon points="${pts}" fill="none" stroke="rgba(148,163,184,0.18)" stroke-width="1"/>`;
      }).join('');

      const spokes = Array.from({ length: n }, (_, i) => {
        const [x, y] = pointAt(i, 100);
        return `<line x1="${cx}" y1="${cy}" x2="${x}" y2="${y}" stroke="rgba(148,163,184,0.2)" stroke-width="1"/>`;
      }).join('');

      const polyPts = values.map((v, i) => pointAt(i, v).join(',')).join(' ');
      const dots = values.map((v, i) => {
        const [x, y] = pointAt(i, v);
        return `<circle cx="${x}" cy="${y}" r="4" fill="#ccff00"/>`;
      }).join('');

      const textEls = labels.map((lbl, i) => {
        const [x, y] = pointAt(i, 122);
        return `<text x="${x}" y="${y}" fill="#cbd5e1" font-size="11" font-family="JetBrains Mono, monospace" text-anchor="middle" dominant-baseline="middle">${lbl}</text>`;
      }).join('');

      svg.innerHTML = `${rings}${spokes}<polygon class="radar-polygon" points="${polyPts}"/>${dots}${textEls}`;
    }

    /* ---------------- EXPERIENCE & SKILLS ---------------- */
    renderExperienceSection() {
      const d = this.data;
      const expGrid = document.getElementById('experienceGrid');
      const skillsMatrix = document.getElementById('skillsMatrix');
      if (!d || !expGrid || !skillsMatrix) return;

      const expCards = d.experiencia.map(e => `
        <article class="exp-card">
          <div class="exp-header">
            <div>
              <div class="exp-role">${e.puesto}</div>
              <div class="exp-company">${e.empresa}</div>
            </div>
            <span class="exp-period">${e.periodo}</span>
          </div>
          <p class="exp-desc">${e.resumen}</p>
          <ul class="exp-bullets">${e.responsabilidades.map(r => `<li>${r}</li>`).join('')}</ul>
        </article>
      `).join('');

      const eduCards = d.educacion.map(ed => `
        <article class="exp-card">
          <div class="exp-header">
            <div>
              <div class="exp-role">${ed.titulacion}</div>
              <div class="exp-company">${ed.institucion} · ${ed.ubicacion}</div>
            </div>
            <span class="exp-period">${ed.periodo}</span>
          </div>
          <p class="exp-desc">${ed.destacado}</p>
        </article>
      `).join('');

      expGrid.innerHTML = expCards + eduCards;

      skillsMatrix.innerHTML = `
        <div class="skill-box">
          <div class="skill-box-title">${this.lang === 'es' ? 'Competencias Técnicas & Negocio' : 'Technical & Business'}</div>
          <div class="skill-tags-wrap">${d.habilidades.tecnicas_y_negocio.map(s => `<span class="skill-pill" title="${s.detalle}">${s.nombre}</span>`).join('')}</div>
        </div>
        <div class="skill-box">
          <div class="skill-box-title">${this.lang === 'es' ? 'Liderazgo & Soft Skills' : 'Leadership & Soft Skills'}</div>
          <div class="skill-tags-wrap">${d.habilidades.interpersonales.map(s => `<span class="skill-pill volt" title="${s.descripcion}">${s.nombre}</span>`).join('')}</div>
        </div>
        <div class="skill-box">
          <div class="skill-box-title">${this.lang === 'es' ? 'Idiomas' : 'Languages'}</div>
          <div class="skill-tags-wrap">${d.idiomas.map(l => `<span class="skill-pill"><strong>${l.idioma}:</strong> ${l.nivel}</span>`).join('')}</div>
        </div>
      `;
    }

    /* ---------------- PROOF DRAWER ---------------- */
    openProofDrawer(zoneId) {
      if (!this.data) return;
      const cap = this.data.capacidades.find(c => c.id === zoneId);
      if (!cap) return;

      document.querySelectorAll('.tactical-zone').forEach(z => z.classList.toggle('active', z.dataset.zoneId === zoneId));

      document.getElementById('drawerZoneBadge').textContent = cap.pista_zona.replace('_', ' ').toUpperCase();
      document.getElementById('drawerTitle').textContent = cap.titulo;
      document.getElementById('drawerProblemLabel').textContent = this.t.drawerProblemLabel;
      document.getElementById('drawerProblemQuestion').textContent = cap.pregunta_problema;
      document.getElementById('drawerMetricLabel').textContent = this.t.drawerMetricLabel;
      document.getElementById('drawerHighlightMetric').textContent = cap.cifra_destacada;
      document.getElementById('drawerValueProp').textContent = cap.propuesta_valor;
      document.getElementById('drawerProofsLabel').textContent = this.t.drawerProofsLabel;
      document.getElementById('drawerCtaBtn').textContent = this.t.drawerCta;

      document.getElementById('drawerProofList').innerHTML = cap.pruebas.map(p => `
        <div class="drawer-proof-card">
          <div style="display:flex;justify-content:space-between;gap:0.5rem;margin-bottom:0.35rem;">
            <strong style="font-family:var(--font-display);">${p.entidad}</strong>
            ${p.periodo ? `<span style="font-family:var(--font-mono);font-size:0.74rem;color:var(--volt);">${p.periodo}</span>` : ''}
          </div>
          ${(p.rol || p.titulo) ? `<div style="font-size:0.84rem;color:var(--cyan);font-weight:600;margin-bottom:0.45rem;">${p.rol || p.titulo}</div>` : ''}
          <p style="font-size:0.86rem;color:var(--text-muted);line-height:1.5;">${p.descripcion}</p>
          ${p.logro ? `<div style="margin-top:0.55rem;padding:0.45rem 0.7rem;border-left:2px solid var(--volt);background:var(--volt-soft);font-size:0.8rem;border-radius:4px;"><strong>${this.lang === 'es' ? 'Logro:' : 'Outcome:'}</strong> ${p.logro}</div>` : ''}
        </div>
      `).join('');

      document.getElementById('drawerBackdrop')?.classList.add('active');
      document.getElementById('proofDrawer')?.classList.add('active');
      this.sound.play('zone');
    }

    closeProofDrawer() {
      document.getElementById('drawerBackdrop')?.classList.remove('active');
      document.getElementById('proofDrawer')?.classList.remove('active');
      document.querySelectorAll('.tactical-zone').forEach(z => z.classList.remove('active'));
    }

    /* ---------------- RECRUITER SHEET (30s MODE) ---------------- */
    renderRecruiterSheet() {
      const d = this.data;
      const sheet = document.getElementById('recruiterSheet');
      if (!d || !sheet) return;

      sheet.innerHTML = `
        <div class="recruiter-top">
          <div class="recruiter-identity">
            <img class="recruiter-avatar" src="${d.persona.foto || 'assets/img/profile.png'}" alt="${d.persona.nombre}">
            <div>
              <h1>${d.persona.nombre}</h1>
              <h2>${d.persona.titular}</h2>
              <div class="recruiter-contact-line">
                <span>📞 <a href="tel:${d.persona.contacto.telefono}">${d.persona.contacto.telefono}</a></span>
                <span>✉️ <a href="mailto:${d.persona.contacto.email}">${d.persona.contacto.email}</a></span>
                <span>💻 <a href="${d.persona.contacto.github_url}" target="_blank" rel="noopener">${d.persona.contacto.github}</a></span>
                <span>📍 ${d.persona.contacto.ubicacion}</span>
              </div>
            </div>
          </div>
          <div class="recruiter-print-actions" style="display:flex;gap:0.6rem;flex-wrap:wrap;">
            <button type="button" class="btn btn-volt" id="recruiterPrintBtn">🖨️ ${this.t.heroCtaPdf}</button>
            <button type="button" class="btn btn-ghost open-contact-btn">💬 ${this.t.navContact}</button>
          </div>
        </div>

        <div class="cv-block">
          <div class="cv-block-title">${this.lang === 'es' ? 'Perfil Profesional' : 'Professional Summary'}</div>
          <p style="font-size:0.94rem;color:var(--text-secondary);line-height:1.6;">${d.persona.subtitulo}. ${d.persona.acerca_de}</p>
        </div>

        <div class="cv-block">
          <div class="cv-block-title">${this.lang === 'es' ? 'Experiencia Laboral' : 'Work Experience'}</div>
          ${d.experiencia.map(e => `
            <div class="cv-timeline-item">
              <div style="display:flex;justify-content:space-between;gap:0.5rem;">
                <strong>${e.puesto} — ${e.empresa}</strong>
                <span style="font-family:var(--font-mono);font-size:0.78rem;color:var(--volt);">${e.periodo}</span>
              </div>
              <p style="font-size:0.88rem;color:var(--text-muted);margin:0.3rem 0;">${e.resumen}</p>
              <ul style="margin-left:1.1rem;font-size:0.85rem;color:var(--text-secondary);">
                ${e.responsabilidades.map(r => `<li>${r}</li>`).join('')}
              </ul>
            </div>
          `).join('')}
        </div>

        <div class="cv-block">
          <div class="cv-block-title">${this.lang === 'es' ? 'Educación & Erasmus' : 'Education & Exchange'}</div>
          ${d.educacion.map(ed => `
            <div class="cv-timeline-item">
              <div style="display:flex;justify-content:space-between;gap:0.5rem;">
                <strong>${ed.titulacion}</strong>
                <span style="font-family:var(--font-mono);font-size:0.78rem;color:var(--volt);">${ed.periodo}</span>
              </div>
              <p style="font-size:0.86rem;color:var(--cyan);">${ed.institucion} (${ed.ubicacion})</p>
              <p style="font-size:0.86rem;color:var(--text-muted);">${ed.destacado}</p>
            </div>
          `).join('')}
        </div>

        <div class="cv-block" style="margin-bottom:0;">
          <div class="cv-block-title">${this.lang === 'es' ? 'Competencias e Idiomas' : 'Skills & Languages'}</div>
          <div class="skill-tags-wrap">
            ${d.habilidades.tecnicas_y_negocio.map(s => `<span class="skill-pill">${s.nombre}</span>`).join('')}
            ${d.habilidades.interpersonales.map(s => `<span class="skill-pill volt">${s.nombre}</span>`).join('')}
            ${d.idiomas.map(l => `<span class="skill-pill"><strong>${l.idioma}:</strong> ${l.nivel}</span>`).join('')}
          </div>
        </div>
      `;

      sheet.querySelector('#recruiterPrintBtn')?.addEventListener('click', () => window.print());
      sheet.querySelectorAll('.open-contact-btn').forEach(b => b.addEventListener('click', () => this.openContactModal()));
    }

    /* ---------------- AI ASSISTANT (INSTANT + GEMINI) ---------------- */
    getApiKey() { return localStorage.getItem(this.STORAGE_KEY) || ''; }
    getSelectedModel() {
      const m = localStorage.getItem(this.STORAGE_MODEL);
      if (!m || m === 'gemini-3.8-flash' || m === 'gemini-1.5-flash') return 'gemini-2.5-flash';
      return m;
    }

    updateApiStatusUI() {
      const key = this.getApiKey();
      const pill = document.getElementById('apiKeyStatusPill');
      const pillText = document.getElementById('apiKeyStatusText');
      const badge = document.getElementById('chatModeBadge');
      const modelLabel = document.getElementById('currentModelLabel');

      if (modelLabel) modelLabel.textContent = key ? this.getSelectedModel() : 'local-cv-rag';
      if (key && key.trim().length > 10) {
        if (pill) pill.className = 'api-status-badge has-key';
        if (pillText) pillText.textContent = `Gemini (${key.slice(0, 4)}...${key.slice(-3)})`;
        if (badge) badge.textContent = this.t.aiGeminiLabel;
      } else {
        if (pill) pill.className = 'api-status-badge instant-mode';
        if (pillText) pillText.textContent = this.t.aiInstantLabel;
        if (badge) badge.textContent = this.t.aiInstantLabel;
      }
    }

    renderQuickPrompts() {
      const bar = document.getElementById('quickPromptsBar');
      if (!bar) return;
      bar.innerHTML = this.t.prompts.map(p => `
        <button type="button" class="prompt-chip" data-prompt="${p.q}">${p.label}</button>
      `).join('');
      bar.querySelectorAll('.prompt-chip').forEach(c => {
        c.addEventListener('click', () => {
          if (!this.isGenerating) this.handleUserChat(c.dataset.prompt);
        });
      });
    }

    handleUserChat(userText) {
      this.appendUserMessage(userText);
      const apiKey = this.getApiKey().trim();
      if (apiKey.length > 10) {
        this.callGeminiAPI(userText, apiKey);
      } else {
        this.isGenerating = true;
        this.showTypingIndicator();
        setTimeout(() => {
          this.removeTypingIndicator();
          const reply = this.generateInstantReply(userText);
          this.appendBotMessage(reply);
          this.isGenerating = false;
          this.sound.play('click');
        }, 380);
      }
    }

    generateInstantReply(query) {
      const q = query.toLowerCase();
      const d = this.data;
      if (!d) return '';

      if (/atmira|data|ia|ai|science|machine|datos|pipeline/.test(q)) {
        const exp = d.experiencia.find(e => e.id === 'atmira');
        return this.lang === 'es'
          ? `**Experiencia en Data & IA (Atmira):**\nIgnacio completó **${exp.periodo}** de prácticas en el equipo de Data de **Atmira**.\n- ${exp.responsabilidades.join('\n- ')}\nAdemás cursa el **Título Superior en Data Science** en **ESIC University**.`
          : `**Data & AI Experience (Atmira):**\nIgnacio completed a **${exp.periodo}** internship in **Atmira's Data & AI team**.\n- ${exp.responsabilidades.join('\n- ')}\nHe is also pursuing a **Higher Certificate in Data Science** at **ESIC University**.`;
      }

      if (/audit|capital|finanz|financ|contab|balance/.test(q)) {
        const exp = d.experiencia.find(e => e.id === 'capital-auditors');
        return this.lang === 'es'
          ? `**Auditoría y Finanzas (Capital Auditors SL — ${exp.periodo}):**\n${exp.resumen}\n- ${exp.responsabilidades.join('\n- ')}`
          : `**Audit & Finance (Capital Auditors SL — ${exp.periodo}):**\n${exp.resumen}\n- ${exp.responsabilidades.join('\n- ')}`;
      }

      if (/padel|pádel|rosales|lider|lead|coach|profesor|persona/.test(q)) {
        const exp = d.experiencia.find(e => e.id === 'rosales-padel');
        return this.lang === 'es'
          ? `**Liderazgo y Coaching (Colegio Santa María de los Rosales — ${exp.periodo}):**\n${exp.resumen}\n- ${exp.responsabilidades.join('\n- ')}`
          : `**Leadership & Coaching (Colegio Santa María de los Rosales — ${exp.periodo}):**\n${exp.resumen}\n- ${exp.responsabilidades.join('\n- ')}`;
      }

      if (/esic|ichec|bruselas|brussels|erasmus|estud|formac|educ|idioma|english|ingl/.test(q)) {
        return this.lang === 'es'
          ? `**Formación Académica e Internacional:**\n- **ESIC University:** Grado en Dirección y Gestión de Empresas (Digital Business) + Título Superior en Data Science.\n- **ICHEC Brussels Management School (Bélgica):** Estudiante de Erasmus en Digital Business en entorno internacional.\n- **Idiomas:** ${d.idiomas.map(l => `${l.idioma} (${l.nivel})`).join(', ')}.`
          : `**Education & International Exchange:**\n- **ESIC University:** Degree in Digital Business Management + Higher Certificate in Data Science.\n- **ICHEC Brussels Management School (Belgium):** Erasmus Exchange in Digital Business.\n- **Languages:** ${d.idiomas.map(l => `${l.idioma} (${l.nivel})`).join(', ')}.`;
      }

      if (/hibrid|híbrid|hybrid|negocio|business|diferen|valor/.test(q)) {
        return this.lang === 'es'
          ? `**¿Por qué Ignacio es un perfil híbrido?**\nUne tres mundos que rara vez coinciden:\n- **Tecnología y Data Science:** 6 meses en **Atmira** + formación en Data Science.\n- **Rigor Financiero:** 2 ejercicios de prácticas de auditoría en **Capital Auditors SL**.\n- **Comunicación y Liderazgo:** +3 años como profesor de pádel en **Santa María de los Rosales** y Erasmus en **Bruselas**.`
          : `**Why Ignacio is a Hybrid Profile:**\nHe bridges three worlds rarely found together:\n- **Tech & Data Science:** 6 months at **Atmira** + Data Science training.\n- **Financial Rigor:** 2 consecutive years auditing at **Capital Auditors SL**.\n- **Communication & Leadership:** 3+ years padel coaching and Erasmus immersion in **Brussels**.`;
      }

      if (/contact|email|correo|tel|llamar|entrevista|linkedin|github/.test(q)) {
        return this.lang === 'es'
          ? `**Contacto directo con Ignacio Sánchez Sánchez:**\n- **Email:** \`${d.persona.contacto.email}\`\n- **Teléfono:** \`${d.persona.contacto.telefono}\`\n- **GitHub:** \`${d.persona.contacto.github}\`\n- **Ubicación:** ${d.persona.contacto.ubicacion}`
          : `**Direct Contact for Ignacio Sánchez Sánchez:**\n- **Email:** \`${d.persona.contacto.email}\`\n- **Phone:** \`${d.persona.contacto.telefono}\`\n- **GitHub:** \`${d.persona.contacto.github}\`\n- **Location:** ${d.persona.contacto.ubicacion}`;
      }

      return this.lang === 'es'
        ? `Basado en el CV verificado de **Ignacio Sánchez Sánchez**, destaca en tres pilares:\n- **Data & IA:** 6 meses de prácticas en **Atmira** + Título Superior en Data Science (**ESIC**).\n- **Auditoría Financiera:** 2 ejercicios en **Capital Auditors SL**.\n- **Liderazgo y Entorno Global:** +3 años profesor de pádel y Erasmus en **ICHEC Bruselas**.\n\n*Tip: prueba los botones sugeridos debajo o configura tu Gemini API Key para preguntas abiertas con IA generativa.*`
        : `Based on **Ignacio Sánchez Sánchez's** verified CV, his core pillars are:\n- **Data & AI:** 6 months at **Atmira** + Higher Certificate in Data Science (**ESIC**).\n- **Financial Audit:** 2 consecutive years at **Capital Auditors SL**.\n- **Leadership & Global Mindset:** 3+ years padel coaching & Erasmus in **Brussels (ICHEC)**.\n\n*Tip: click a suggested prompt below or connect a Gemini API Key for live generative chat.*`;
    }

    async callGeminiAPI(userText, apiKey) {
      const model = this.getSelectedModel();
      this.isGenerating = true;
      document.getElementById('chatSendBtn').disabled = true;
      this.showTypingIndicator();

      this.conversationHistory.push({ role: 'user', parts: [{ text: userText }] });

      const sysText = `Eres el asistente oficial del CV interactivo de Ignacio Sánchez Sánchez. Responde SOLO con los datos de su CV (Atmira 6 meses Data & IA, Capital Auditors SL 2023-2024 auditoría, Colegio Santa María de los Rosales +3 años profesor de pádel, ESIC University Digital Business + Data Science, ICHEC Bruselas Erasmus, email ssnachetess@gmail.com, tel +34 618079304). No inventes datos. Responde en el idioma del usuario (${this.lang === 'es' ? 'español' : 'inglés'}).`;

      try {
        const res = await fetch(`https://generativelanguage.googleapis.com/v1beta/models/${model}:generateContent?key=${encodeURIComponent(apiKey)}`, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            systemInstruction: { parts: [{ text: sysText }] },
            contents: this.conversationHistory,
            generationConfig: { temperature: 0.3, maxOutputTokens: 800 }
          })
        });
        this.removeTypingIndicator();
        if (!res.ok) {
          const err = await res.json().catch(() => ({}));
          this.conversationHistory.pop();
          this.appendBotMessage(`⚠️ Gemini API (${res.status}): ${err?.error?.message || res.statusText}.\n\n` + this.generateInstantReply(userText));
          return;
        }
        const data = await res.json();
        const reply = data?.candidates?.[0]?.content?.parts?.[0]?.text;
        if (reply) {
          this.appendBotMessage(reply);
          this.conversationHistory.push({ role: 'model', parts: [{ text: reply }] });
        } else {
          this.conversationHistory.pop();
          this.appendBotMessage(this.generateInstantReply(userText));
        }
      } catch {
        this.removeTypingIndicator();
        this.conversationHistory.pop();
        this.appendBotMessage(this.generateInstantReply(userText));
      } finally {
        this.isGenerating = false;
        document.getElementById('chatSendBtn').disabled = false;
      }
    }

    formatMarkdown(text) {
      let esc = (text || '').replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
      esc = esc.replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>');
      esc = esc.replace(/\*(.*?)\*/g, '<em>$1</em>');
      esc = esc.replace(/`([^`]+)`/g, '<code>$1</code>');

      const lines = esc.split('\n');
      let out = '', inList = false;
      lines.forEach(line => {
        const t = line.trim();
        if (t.startsWith('- ') || t.startsWith('* ')) {
          if (!inList) { out += '<ul>'; inList = true; }
          out += `<li>${t.slice(2)}</li>`;
        } else {
          if (inList) { out += '</ul>'; inList = false; }
          if (t) out += `<p>${t}</p>`;
        }
      });
      if (inList) out += '</ul>';
      return out;
    }

    appendUserMessage(text) {
      const box = document.getElementById('chatMessages');
      if (!box) return;
      const div = document.createElement('div');
      div.className = 'message-row user';
      div.innerHTML = `<div class="msg-avatar user">${this.lang === 'es' ? 'Tú' : 'You'}</div><div class="msg-bubble">${this.formatMarkdown(text)}</div>`;
      box.appendChild(div);
      box.scrollTop = box.scrollHeight;
    }

    appendBotMessage(text) {
      const box = document.getElementById('chatMessages');
      if (!box) return;
      const div = document.createElement('div');
      div.className = 'message-row bot';
      div.innerHTML = `<div class="msg-avatar bot">IA</div><div class="msg-bubble">${this.formatMarkdown(text)}</div>`;
      box.appendChild(div);
      box.scrollTop = box.scrollHeight;
    }

    showTypingIndicator() {
      const box = document.getElementById('chatMessages');
      if (!box) return;
      const div = document.createElement('div');
      div.id = 'typingIndicator';
      div.className = 'message-row bot';
      div.innerHTML = `<div class="msg-avatar bot">IA</div><div class="msg-bubble" style="color:var(--text-muted);font-style:italic;">...</div>`;
      box.appendChild(div);
      box.scrollTop = box.scrollHeight;
    }

    removeTypingIndicator() {
      document.getElementById('typingIndicator')?.remove();
    }

    /* ---------------- VIDEOS METADATA & COVER ---------------- */
    setupVideoMetadata() {
      const allVideos = Array.from(document.querySelectorAll('.video-card video'));
      document.querySelectorAll('.video-card').forEach(card => {
        const mediaWrap = card.querySelector('.video-media-wrap');
        const video = card.querySelector('video');
        const coverBtn = card.querySelector('.video-cover-overlay');
        const durBadge = card.querySelector('.video-duration-badge');
        const fallback = card.querySelector('.video-fallback-banner');
        if (!video) return;

        if (coverBtn) {
          coverBtn.addEventListener('click', () => {
            allVideos.forEach(other => {
              if (other !== video && !other.paused) other.pause();
            });
            mediaWrap?.classList.add('is-playing');
            const p = video.play();
            if (p && typeof p.catch === 'function') p.catch(() => {});
          });
        }

        video.addEventListener('play', () => {
          mediaWrap?.classList.add('is-playing');
        });
        video.addEventListener('ended', () => {
          mediaWrap?.classList.remove('is-playing');
        });
        video.addEventListener('loadedmetadata', () => {
          if (durBadge && isFinite(video.duration)) {
            const mins = Math.floor(video.duration / 60);
            const secs = Math.floor(video.duration % 60).toString().padStart(2, '0');
            durBadge.textContent = `${mins}:${secs}`;
          }
          if (fallback) fallback.style.display = 'none';
        });
        video.addEventListener('error', () => {
          if (fallback) fallback.style.display = 'flex';
        }, true);
      });
    }

    /* ---------------- MODALS & UTILITIES ---------------- */
    openContactModal() {
      document.getElementById('contactModal')?.classList.add('active');
      this.sound.play('click');
    }
    closeContactModal() {
      document.getElementById('contactModal')?.classList.remove('active');
    }
    renderContactModal() {
      if (!this.data) return;
      const c = this.data.persona.contacto;
      const telEl = document.getElementById('modalTelVal');
      const mailEl = document.getElementById('modalMailVal');
      const ghEl = document.getElementById('modalGithubVal');
      const liEl = document.getElementById('modalLinkedinVal');
      if (telEl) telEl.textContent = c.telefono;
      if (mailEl) mailEl.textContent = c.email;
      if (ghEl) ghEl.textContent = c.github;
      if (liEl) liEl.textContent = c.linkedin;
    }

    openConfigModal() {
      const m = document.getElementById('configModal');
      if (!m) return;
      document.getElementById('apiKeyInput').value = this.getApiKey();
      document.getElementById('modelSelect').value = this.getSelectedModel();
      document.getElementById('modalAlert').className = 'modal-alert';
      m.classList.add('active');
    }
    closeConfigModal() {
      document.getElementById('configModal')?.classList.remove('active');
    }
    bindConfigModalActions() {
      const alertEl = document.getElementById('modalAlert');
      const showAlert = (msg, err = false) => {
        if (!alertEl) return;
        alertEl.textContent = msg;
        alertEl.className = `modal-alert ${err ? 'error' : 'success'}`;
      };

      document.getElementById('toggleKeyVisibilityBtn')?.addEventListener('click', () => {
        const inp = document.getElementById('apiKeyInput');
        inp.type = inp.type === 'password' ? 'text' : 'password';
      });

      document.getElementById('saveKeyBtn')?.addEventListener('click', () => {
        const key = document.getElementById('apiKeyInput').value.trim();
        const model = document.getElementById('modelSelect').value;
        if (!key) { showAlert('Introduce una API Key válida.', true); return; }
        localStorage.setItem(this.STORAGE_KEY, key);
        localStorage.setItem(this.STORAGE_MODEL, model);
        this.updateApiStatusUI();
        showAlert('✅ Configuración guardada en localStorage.');
        setTimeout(() => this.closeConfigModal(), 700);
      });

      document.getElementById('deleteKeyBtn')?.addEventListener('click', () => {
        localStorage.removeItem(this.STORAGE_KEY);
        document.getElementById('apiKeyInput').value = '';
        this.updateApiStatusUI();
        showAlert('Clave eliminada. Volviendo a Modo Instantáneo.');
      });

      document.getElementById('testConnectionBtn')?.addEventListener('click', async () => {
        const key = document.getElementById('apiKeyInput').value.trim();
        const model = document.getElementById('modelSelect').value;
        if (!key) { showAlert('Introduce una API Key primero.', true); return; }
        showAlert('Probando conexión...');
        try {
          const res = await fetch(`https://generativelanguage.googleapis.com/v1beta/models/${model}:generateContent?key=${encodeURIComponent(key)}`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ contents: [{ role: 'user', parts: [{ text: 'OK' }] }] })
          });
          if (res.ok) showAlert('✅ Conexión con Gemini exitosa.');
          else showAlert(`❌ Error ${res.status}`, true);
        } catch {
          showAlert('❌ Error de red.', true);
        }
      });
    }

    copyEmail(btn) {
      const email = this.data?.persona?.contacto?.email || 'ssnachetess@gmail.com';
      navigator.clipboard?.writeText(email).catch(() => {});
      const prev = btn.textContent;
      btn.textContent = `✓ ${this.t.copiedMsg}`;
      this.sound.play('click');
      setTimeout(() => { btn.textContent = prev; }, 1800);
    }

    triggerSuperSmash() {
      this.switchServeTab('court');
      this.court?.activateSuperSmash();
      this.showToast(
        '🔥 ¡MODO SUPER SMASH X3 DESBLOQUEADO!',
        this.lang === 'es'
          ? 'Has activado el Código Konami: 3 pelotas en pista y telemetría al 100%.'
          : 'Konami Code activated: 3 balls on court and telemetry boosted to 100%!'
      );
    }

    showToast(title, text) {
      const el = document.getElementById('easterEggToast');
      if (!el) return;
      document.getElementById('toastTitle').textContent = title;
      document.getElementById('toastText').textContent = text;
      el.classList.add('active');
      setTimeout(() => el.classList.remove('active'), 5500);
    }

    setupDevTools() {
      console.log('%c🎾 MATCH POINT × DATA LAB — Ignacio Sánchez Sánchez\nComandos: ignacio.stats() | ignacio.contratar() | ignacio.smash() | ignacio.recruiter()', 'color:#ccff00;background:#060913;padding:8px 12px;font-weight:bold;border-radius:6px;');
      window.ignacio = {
        contratar: () => { this.openContactModal(); return 'Abriendo contacto directo...'; },
        smash: () => { this.triggerSuperSmash(); return '¡Super Smash activado!'; },
        recruiter: () => { this.toggleRecruiterMode(); return 'Modo cambiado.'; },
        stats: () => {
          console.table({
            'Data & IA': '6 meses consultoría (Atmira)',
            'Auditoría': '2 ejercicios (Capital Auditors SL)',
            'Liderazgo': '+3 años profesor de pádel (Rosales)',
            'Estudios': 'Digital Business + Data Science (ESIC)',
            'Internacional': 'Erasmus ICHEC Bruselas'
          });
          return 'OK';
        }
      };
    }

    getIconSvg(name) {
      const icons = {
        cpu: `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="4" y="4" width="16" height="16" rx="2"/><rect x="9" y="9" width="6" height="6"/><path d="M9 1v3M15 1v3M9 20v3M15 20v3M20 9h3M20 14h3M1 9h3M1 14h3"/></svg>`,
        'shield-check': `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/><path d="m9 12 2 2 4-4"/></svg>`,
        users: `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M22 21v-2a4 4 0 0 0-3-3.87M16 3.13a4 4 0 0 1 0 7.75"/></svg>`,
        globe: `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="10"/><line x1="2" y1="12" x2="22" y2="12"/><path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z"/></svg>`,
        zap: `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2"/></svg>`,
        flame: `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M8.5 14.5A2.5 2.5 0 0 0 11 12c0-1.38-.5-2-1-3-1.072-2.143-.224-4.054 2-6 .5 2.5 2 4.9 4 6.5 2 1.6 3 3.5 3 5.5a7 7 0 1 1-14 0c0-1.153.433-2.294 1-3a2.5 2.5 0 0 0 2.5 3z"/></svg>`
      };
      return icons[name] || icons.flame;
    }
  }

  document.addEventListener('DOMContentLoaded', () => {
    window.app = new InteractiveCVApp();
  });
})();
