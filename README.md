# 🚀 CV Interactivo — Ignacio Sánchez Sánchez
> **Dirección & Gestión de Empresas Digitales + Título Superior en Data Science**  
> *El puente entre la analítica avanzada de datos, el rigor financiero y la comunicación interpersonal.*

🌐 **Web en directo:** [https://ignaciosanchezsanchezserrano.github.io/cv-interactivo/](https://ignaciosanchezsanchezserrano.github.io/cv-interactivo/)

---

## 📌 Arquitectura de la Experiencia (Versión x2)

1. **Intro Cinemática & Hero Ejecutivo:**
   - Intro HUD de telemetría (3.4 s, saltable con `[Esc]` o botón directo al Modo Reclutador).
   - Titular, métricas reales verificadas (**6 meses en Atmira**, **2 años en Capital Auditors SL**, **+3 años Profesor de Pádel**, **Erasmus en ICHEC Bruselas**) y acceso directo a email (con copia en 1 clic), teléfono y GitHub.

2. **Núcleo Central — "¿Para qué te sirvo yo?" (Doble Modo):**
   - **🎯 Mapa de Retos:** 6 tarjetas orientadas a los problemas reales que Ignacio resuelve para un equipo. Al hacer clic se abre el **Panel de Pruebas** con cifras y evidencias verificadas del CV.
   - **🎾 Pista Táctica Interactiva (*Match Point*):** Simulación física en HTML5 Canvas (`assets/js/court.js`) donde arrastrar y lanzar la pelota fluorescente contra los cristales activa zonas tácticas y despliega las pruebas del CV.

3. **Evaluador de Encaje con tu Vacante (Radar SVG 6 Ejes):**
   - Selector por tipo de rol (*Consultoría Data & IA*, *Auditoría & Finanzas*, *Digital Business / PM*, *Equipo Internacional*) y analizador por palabras clave de ofertas, generando un gráfico Radar SVG en tiempo real.

4. **Píldoras Audiovisuales (`.mp4`):**
   - 🎯 **`pitch.mp4`** — Elevator Pitch y propuesta de valor híbrida.
   - 💡 **`proyecto.mp4`** — Caso práctico de Data Science e IA aplicada.
   - ⚡ **`habilidades.mp4`** — Liderazgo, pedagogía y rendimiento bajo presión.

5. **Asistente Virtual IA (Modo Instantáneo Sin Clave + Gemini Live API):**
   - **Funciona al 100% sin API Key** mediante un motor local conectado a `data/cv.json`.
   - Opcionalmente, si el visitante introduce una API Key de **Google AI Studio** (`gemini-2.5-flash`), el chat se conecta en vivo con la API REST de Gemini almacenando la clave únicamente en `localStorage`.

6. **Modo Reclutador (30s) + Descarga PDF + Bilingüe ES/EN:**
   - Botón fijo en cabecera para conmutar a un CV clásico escaneable en 30 segundos con estilos `@media print` optimizados para exportar a PDF en A4.
   - Cambio instantáneo de idioma **ES / EN** y efectos sonoros opcionales vía Web Audio API (silenciados por defecto).

7. **Easter Eggs:**
   - Código Konami (`↑ ↑ ↓ ↓ ← → ← → B A`): activa el modo **Super Smash x3** en la pista.
   - 3 clics en el avatar `IS` o 4 toques seguidos en la pelota de la pista.
   - Consola DevTools (`F12`): comandos `ignacio.stats()`, `ignacio.contratar()`, `ignacio.smash()`, `ignacio.recruiter()`.

---

## 📁 Estructura del Proyecto

```text
├── index.html                  # Web principal (CV Interactivo x2)
├── index.court-analyzer.html   # Versión standalone de la Pista Táctica Match Point
├── data/cv.json                # Única fuente de verdad bilingüe (ES / EN)
├── assets/
│   ├── css/app.css             # Sistema de diseño, responsive y @media print
│   └── js/
│       ├── app.js              # Controlador principal, Radar, Chat IA y ES/EN
│       └── court.js            # Motor Canvas de física de pelota y colisiones
└── pitch.mp4 / proyecto.mp4 / habilidades.mp4
```

---

## 💻 Ejecución en Local

```bash
python -m http.server 3000
```

Abre en tu navegador: `http://localhost:3000`
