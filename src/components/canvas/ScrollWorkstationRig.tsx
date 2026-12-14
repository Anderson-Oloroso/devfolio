import {
  motion,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
} from 'motion/react';
import { useLanguage } from '../../context/LanguageContext';
import { useTheme } from '../../context/ThemeContext';

const KEY_ROWS = [0, 1, 2, 3] as const;
const KEY_COLS = [0, 1, 2, 3, 4, 5, 6, 7] as const;

/**
 * Projects normalized (u, v) coordinates onto the 30° isometric keyboard plane:
 * Top-left (-112, 54), Top-right (10, -7), Bottom-right (122, 49), Bottom-left (0, 110)
 */
function projectIsoDeck(u: number, v: number): { x: number; y: number } {
  const ax = -112 + u * 122 + v * 112;
  const ay = 54 - u * 61 + v * 56;
  return { x: Number(ax.toFixed(1)), y: Number(ay.toFixed(1)) };
}

export function ScrollWorkstationRig() {
  const reduced = Boolean(useReducedMotion());
  const { lang } = useLanguage();
  const { theme } = useTheme();

  const { scrollYProgress } = useScroll();
  const smoothScroll = useSpring(scrollYProgress, {
    stiffness: 110,
    damping: 26,
    mass: 0.55,
  });

  /**
   * Multi-cycle Assemble <-> Disassemble waveform across the full page scroll:
   * Peaks (1.0) occur inside blank transitions & open margins so the user clearly watches
   * the computer explode into its 9 internal subsystems; valleys (0.0) lock every component
   * flush into a unified isometric developer workstation!
   */
  const explode = useTransform(
    smoothScroll,
    [0, 0.11, 0.24, 0.39, 0.54, 0.69, 0.84, 0.96, 1],
    reduced ? [0, 0, 0, 0, 0, 0, 0, 0, 0] : [0.28, 1, 0.04, 0.96, 0.02, 0.94, 0.05, 0.88, 0.12],
  );

  // Smooth spatial glide across left & right open viewport zones while remaining visible behind glass cards
  const rigOffsetX = useTransform(
    smoothScroll,
    [0, 0.18, 0.38, 0.58, 0.78, 1],
    reduced ? ['0vw', '0vw', '0vw', '0vw', '0vw', '0vw'] : ['20vw', '24vw', '-20vw', '21vw', '-19vw', '18vw'],
  );
  const rigOffsetY = useTransform(
    smoothScroll,
    [0, 0.25, 0.5, 0.75, 1],
    reduced ? ['0vh', '0vh', '0vh', '0vh', '0vh'] : ['6vh', '-4vh', '3vh', '-5vh', '4vh'],
  );
  const rigRotate = useTransform(
    smoothScroll,
    [0, 0.25, 0.5, 0.75, 1],
    reduced ? [0, 0, 0, 0, 0] : [-3, 4, -4, 3, -2],
  );
  const rigScale = useTransform(
    explode,
    [0, 1],
    reduced ? [1, 1] : [0.94, 1.05],
  );

  // Individual 3D Isometric Component Separation Vectors driven by `explode` (0 = docked, 1 = disassembled)
  const chassisY = useTransform(explode, (e) => e * 54);
  const pcbY = useTransform(explode, (e) => e * 10);
  const cpuY = useTransform(explode, (e) => -e * 34);
  const ramX = useTransform(explode, (e) => e * 48);
  const ramY = useTransform(explode, (e) => -e * 24);
  const fanX = useTransform(explode, (e) => -e * 38);
  const fanY = useTransform(explode, (e) => -e * 20);
  const fanSpin = useTransform(smoothScroll, [0, 1], reduced ? [0, 0] : [0, 1080]);
  const keyboardY = useTransform(explode, (e) => -e * 44);
  const monitorX = useTransform(explode, (e) => -e * 30);
  const monitorY = useTransform(explode, (e) => -e * 52);
  const codeGlassX = useTransform(explode, (e) => e * 28);
  const codeGlassY = useTransform(explode, (e) => -e * 32);
  const serverX = useTransform(explode, (e) => e * 56);
  const serverY = useTransform(explode, (e) => -e * 26);
  const serverBladeTopY = useTransform(explode, (e) => -e * 18);
  const serverBladeBottomY = useTransform(explode, (e) => e * 18);
  const guideOpacity = useTransform(explode, [0, 0.25, 1], [0, 0.55, 0.9]);

  // Companion opposite-side subtle server matrix counter-drift on ultra-wide screens
  const counterOffsetX = useTransform(
    smoothScroll,
    [0, 0.35, 0.7, 1],
    reduced ? ['-26vw', '-26vw', '-26vw', '-26vw'] : ['-26vw', '25vw', '-24vw', '-26vw'],
  );

  const isDark = theme === 'dark';
  const baseOpacityClass = isDark ? 'opacity-[0.46]' : 'opacity-[0.34]';

  const palette = isDark
    ? {
        chassisFill: 'rgba(16, 23, 38, 0.72)',
        chassisBevel: 'rgba(22, 32, 52, 0.78)',
        chassisStroke: 'rgba(148, 163, 184, 0.52)',
        pcbFill: 'rgba(16, 185, 129, 0.16)',
        pcbStroke: '#10b981',
        amberFill: 'rgba(245, 158, 11, 0.20)',
        amberStroke: '#f59e0b',
        skyFill: 'rgba(56, 189, 248, 0.16)',
        skyStroke: '#38bdf8',
        deckFill: 'rgba(18, 25, 40, 0.78)',
        screenFill: 'rgba(9, 14, 24, 0.82)',
        glassFill: 'rgba(15, 23, 42, 0.62)',
        guideStroke: 'rgba(245, 158, 11, 0.52)',
      }
    : {
        chassisFill: 'rgba(241, 236, 227, 0.78)',
        chassisBevel: 'rgba(226, 219, 207, 0.82)',
        chassisStroke: 'rgba(71, 85, 105, 0.45)',
        pcbFill: 'rgba(5, 150, 105, 0.14)',
        pcbStroke: '#059669',
        amberFill: 'rgba(217, 119, 6, 0.16)',
        amberStroke: '#d97706',
        skyFill: 'rgba(2, 132, 199, 0.14)',
        skyStroke: '#0284c7',
        deckFill: 'rgba(248, 245, 239, 0.82)',
        screenFill: 'rgba(241, 245, 249, 0.86)',
        glassFill: 'rgba(255, 255, 255, 0.68)',
        guideStroke: 'rgba(217, 119, 6, 0.48)',
      };

  return (
    <div
      aria-hidden="true"
      data-testid="scroll-workstation-rig"
      className="pointer-events-none fixed inset-0 z-[1] flex items-center justify-center overflow-hidden select-none"
    >
      {/* Secondary Counter-Gliding Modular DB / Shield Blueprint on Wide Screens */}
      <motion.div
        style={{ x: counterOffsetX }}
        className={`hidden xl:block ${isDark ? 'opacity-[0.20]' : 'opacity-[0.16]'}`}
      >
        <svg viewBox="-120 -120 240 240" className="h-[270px] w-[270px]">
          <motion.g style={{ y: serverBladeTopY }}>
            <polygon
              points="0,-58 64,-26 0,6 -64,-26"
              fill={palette.skyFill}
              stroke={palette.skyStroke}
              strokeWidth="1.4"
            />
          </motion.g>
          <polygon
            points="0,-22 64,10 0,42 -64,10"
            fill={palette.pcbFill}
            stroke={palette.pcbStroke}
            strokeWidth="1.4"
          />
          <motion.g style={{ y: serverBladeBottomY }}>
            <polygon
              points="0,14 64,46 0,78 -64,46"
              fill={palette.amberFill}
              stroke={palette.amberStroke}
              strokeWidth="1.4"
            />
          </motion.g>
          <line
            x1="0"
            y1="-58"
            x2="0"
            y2="78"
            stroke={palette.guideStroke}
            strokeWidth="1"
            strokeDasharray="4 4"
          />
        </svg>
      </motion.div>

      {/* Primary Scroll-Choreographed 3D Isometric Engineering Workstation Computer */}
      <motion.div
        style={{
          x: rigOffsetX,
          y: rigOffsetY,
          rotate: rigRotate,
          scale: rigScale,
        }}
        className={`relative flex flex-col items-center transition-opacity duration-300 ${baseOpacityClass}`}
      >
        {/* Soft Warm Halo Behind the Workstation */}
        <div
          className="absolute inset-8 -z-10 rounded-full blur-3xl"
          style={{
            background:
              'radial-gradient(circle, rgba(245, 158, 11, 0.22) 0%, rgba(16, 185, 129, 0.16) 48%, transparent 74%)',
          }}
        />

        <svg
          viewBox="-310 -245 640 465"
          className="h-[310px] w-[350px] sm:h-[420px] sm:w-[490px] lg:h-[510px] lg:w-[600px]"
        >
          {/* ===================================================================== */}
          {/* CAD Alignment Guide Rails (visible as the computer explodes on scroll) */}
          {/* ===================================================================== */}
          <motion.g style={{ opacity: guideOpacity }}>
            {/* 4 Corner Vertical Assembly Guide Lines connecting Chassis <-> PCB <-> Keyboard */}
            <line
              x1="-118"
              y1="-10"
              x2="-118"
              y2="115"
              stroke={palette.guideStroke}
              strokeWidth="1.1"
              strokeDasharray="4 4"
            />
            <line
              x1="10"
              y1="-65"
              x2="10"
              y2="45"
              stroke={palette.guideStroke}
              strokeWidth="1.1"
              strokeDasharray="4 4"
            />
            <line
              x1="132"
              y1="-4"
              x2="132"
              y2="112"
              stroke={palette.guideStroke}
              strokeWidth="1.1"
              strokeDasharray="4 4"
            />
            <line
              x1="4"
              y1="52"
              x2="4"
              y2="175"
              stroke={palette.guideStroke}
              strokeWidth="1.1"
              strokeDasharray="4 4"
            />
            {/* CPU Vertical Levitation Axis */}
            <line
              x1="4"
              y1="-12"
              x2="4"
              y2="68"
              stroke={palette.pcbStroke}
              strokeWidth="1.2"
              strokeDasharray="3 3"
            />
            {/* Monitor Hinge Docking Guides */}
            <line
              x1="-102"
              y1="-32"
              x2="-74"
              y2="24"
              stroke={palette.skyStroke}
              strokeWidth="1.1"
              strokeDasharray="4 4"
            />
            <line
              x1="-22"
              y1="-72"
              x2="4"
              y2="-14"
              stroke={palette.skyStroke}
              strokeWidth="1.1"
              strokeDasharray="4 4"
            />
          </motion.g>

          {/* ===================================================================== */}
          {/* 1. LOWER CNC UNIBODY CHASSIS & I/O PORTS (drops down on disassemble)   */}
          {/* ===================================================================== */}
          <motion.g style={{ y: chassisY }}>
            {/* Base Interior Tray */}
            <polygon
              points="-130,56 10,-14 146,54 6,124"
              fill={palette.chassisFill}
              stroke={palette.chassisStroke}
              strokeWidth="1.6"
            />
            {/* Front-Left Aluminum Side Bevel with USB-C / Audio Ports */}
            <polygon
              points="-130,56 6,124 6,138 -130,70"
              fill={palette.chassisBevel}
              stroke={palette.chassisStroke}
              strokeWidth="1.5"
            />
            {/* USB-C & Thunderbolt Port Cutouts */}
            <polygon points="-98,77 -88,82 -88,86 -98,81" fill={palette.amberStroke} />
            <polygon points="-78,87 -68,92 -68,96 -78,91" fill={palette.skyStroke} />
            <circle cx="-54" cy="101" r="2.2" fill={palette.pcbStroke} />

            {/* Front-Right Aluminum Side Bevel with Cooling Vents */}
            <polygon
              points="6,124 146,54 146,68 6,138"
              fill={palette.chassisBevel}
              stroke={palette.chassisStroke}
              strokeWidth="1.5"
            />
            <line
              x1="44"
              y1="112"
              x2="96"
              y2="86"
              stroke={palette.pcbStroke}
              strokeWidth="1.8"
              strokeDasharray="6 4"
            />
          </motion.g>

          {/* ===================================================================== */}
          {/* 2. MOTHERBOARD / LOGIC BOARD PCB (revealed in center when exploded)   */}
          {/* ===================================================================== */}
          <motion.g style={{ y: pcbY }}>
            <polygon
              points="-114,55 10,-7 128,52 4,114"
              fill={palette.pcbFill}
              stroke={palette.pcbStroke}
              strokeWidth="1.7"
            />
            {/* Isometric Gold & Emerald Circuit Bus Traces */}
            <polyline
              points="-78,54 -34,32 4,51 46,30"
              fill="none"
              stroke={palette.amberStroke}
              strokeWidth="1.3"
            />
            <polyline
              points="-42,74 4,51 54,76"
              fill="none"
              stroke={palette.skyStroke}
              strokeWidth="1.3"
            />
            {/* CPU Socket Reticle on Motherboard */}
            <polygon
              points="4,35 28,47 4,59 -20,47"
              fill="none"
              stroke={palette.amberStroke}
              strokeWidth="1.2"
              strokeDasharray="3 2"
            />
            {/* VRM Capacitor Nodes */}
            <circle cx="-54" cy="56" r="2.8" fill={palette.amberStroke} />
            <circle cx="-44" cy="61" r="2.8" fill={palette.amberStroke} />
            <circle cx="38" cy="68" r="2.8" fill={palette.pcbStroke} />
            <circle cx="48" cy="63" r="2.8" fill={palette.pcbStroke} />
          </motion.g>

          {/* ===================================================================== */}
          {/* 3. TWIN COOLING TURBINE FAN (lifts left & spins with scroll)          */}
          {/* ===================================================================== */}
          <motion.g style={{ x: fanX, y: fanY }}>
            <ellipse
              cx="-44"
              cy="34"
              rx="22"
              ry="11"
              fill={palette.skyFill}
              stroke={palette.skyStroke}
              strokeWidth="1.5"
            />
            <motion.g
              style={{
                rotate: fanSpin,
                transformOrigin: '-44px 34px',
              }}
            >
              <line
                x1="-56"
                y1="34"
                x2="-32"
                y2="34"
                stroke={palette.skyStroke}
                strokeWidth="1.5"
              />
              <line
                x1="-44"
                y1="27"
                x2="-44"
                y2="41"
                stroke={palette.skyStroke}
                strokeWidth="1.5"
              />
            </motion.g>
            <circle cx="-44" cy="34" r="3" fill={palette.amberStroke} />
          </motion.g>

          {/* ===================================================================== */}
          {/* 4. DUAL DDR5 / NVME MEMORY BLADES (slide out diagonally right)        */}
          {/* ===================================================================== */}
          <motion.g style={{ x: ramX, y: ramY }}>
            <polygon
              points="34,20 76,41 68,45 26,24"
              fill={palette.amberFill}
              stroke={palette.amberStroke}
              strokeWidth="1.5"
            />
            <polygon
              points="46,13 88,34 80,38 38,17"
              fill={palette.pcbFill}
              stroke={palette.pcbStroke}
              strokeWidth="1.5"
            />
          </motion.g>

          {/* ===================================================================== */}
          {/* 5. MULTI-CORE CPU SILICON DIE (levitates above socket on scroll)      */}
          {/* ===================================================================== */}
          <motion.g style={{ y: cpuY }}>
            {/* CPU Substrate & Heatspreader */}
            <polygon
              points="4,31 30,44 4,57 -22,44"
              fill={palette.amberFill}
              stroke={palette.amberStroke}
              strokeWidth="1.8"
            />
            {/* CPU Thickness */}
            <polygon
              points="-22,44 4,57 4,62 -22,49"
              fill={palette.chassisBevel}
              stroke={palette.amberStroke}
              strokeWidth="1.2"
            />
            <polygon
              points="4,57 30,44 30,49 4,62"
              fill={palette.chassisBevel}
              stroke={palette.amberStroke}
              strokeWidth="1.2"
            />
            {/* Glowing Silicon Core */}
            <polygon
              points="4,38 16,44 4,50 -8,44"
              fill={palette.pcbFill}
              stroke={palette.pcbStroke}
              strokeWidth="1.4"
            />
            <circle cx="4" cy="44" r="2.8" fill={palette.amberStroke} />
          </motion.g>

          {/* ===================================================================== */}
          {/* 6. MECHANICAL KEYBOARD & GLASS TRACKPAD DECK (lifts above PCB)        */}
          {/* ===================================================================== */}
          <motion.g style={{ y: keyboardY }}>
            {/* Upper Palmrest & Keyboard Deck Surface */}
            <polygon
              points="-128,54 10,-15 144,52 6,121"
              fill={palette.deckFill}
              stroke={palette.chassisStroke}
              strokeWidth="1.7"
            />

            {/* Sculpted Isometric Keycap Matrix (4x8 keys) */}
            {KEY_ROWS.map((row) =>
              KEY_COLS.map((col) => {
                const u0 = 0.08 + col * 0.105;
                const v0 = 0.1 + row * 0.125;
                const p1 = projectIsoDeck(u0, v0);
                const p2 = projectIsoDeck(u0 + 0.082, v0);
                const p3 = projectIsoDeck(u0 + 0.082, v0 + 0.09);
                const p4 = projectIsoDeck(u0, v0 + 0.09);
                const isAccentKey =
                  (row === 0 && col === 0) || (row === 3 && col === 7);

                return (
                  <polygon
                    key={`${row}-${col}`}
                    points={`${p1.x},${p1.y} ${p2.x},${p2.y} ${p3.x},${p3.y} ${p4.x},${p4.y}`}
                    fill={isAccentKey ? palette.amberFill : palette.skyFill}
                    stroke={isAccentKey ? palette.amberStroke : palette.chassisStroke}
                    strokeWidth="0.95"
                  />
                );
              }),
            )}

            {/* Isometric Precision Glass Trackpad */}
            {(() => {
              const t1 = projectIsoDeck(0.33, 0.66);
              const t2 = projectIsoDeck(0.67, 0.66);
              const t3 = projectIsoDeck(0.67, 0.91);
              const t4 = projectIsoDeck(0.33, 0.91);
              return (
                <polygon
                  points={`${t1.x},${t1.y} ${t2.x},${t2.y} ${t3.x},${t3.y} ${t4.x},${t4.y}`}
                  fill={palette.pcbFill}
                  stroke={palette.pcbStroke}
                  strokeWidth="1.2"
                />
              );
            })()}
          </motion.g>

          {/* ===================================================================== */}
          {/* 7. WIDESCREEN MONITOR ENCLOSURE & DUAL HINGES (detaches back/up)      */}
          {/* ===================================================================== */}
          <motion.g style={{ x: monitorX, y: monitorY }}>
            {/* Left & Right Mechanical Hinges */}
            <polygon
              points="-102,40 -86,32 -82,40 -98,48"
              fill={palette.amberFill}
              stroke={palette.amberStroke}
              strokeWidth="1.3"
            />
            <polygon
              points="-18,-2 -2,-10 2,-2 -14,6"
              fill={palette.amberFill}
              stroke={palette.amberStroke}
              strokeWidth="1.3"
            />

            {/* Outer Aluminum Display Lid / Bezel */}
            <polygon
              points="-130,52 10,-18 2,-176 -138,-106"
              fill={palette.screenFill}
              stroke={palette.chassisStroke}
              strokeWidth="1.9"
            />
            {/* Inner Bezel Frame */}
            <polygon
              points="-122,42 2,-20 -5,-164 -129,-102"
              fill="none"
              stroke={palette.skyStroke}
              strokeOpacity="0.55"
              strokeWidth="1.2"
            />
            {/* Webcam / Sensor Notch */}
            <circle cx="-66" cy="-136" r="2.3" fill={palette.pcbStroke} />
          </motion.g>

          {/* ===================================================================== */}
          {/* 8. HOLOGRAPHIC IDE CODE & ARCHITECTURE SCREEN (floats forward!)       */}
          {/* ===================================================================== */}
          <motion.g style={{ x: codeGlassX, y: codeGlassY }}>
            {/* Floating AR Display Glass Plane */}
            <polygon
              points="-118,36 -2,-22 -9,-156 -125,-98"
              fill={palette.glassFill}
              stroke={palette.pcbStroke}
              strokeWidth="1.6"
            />

            {/* Window Traffic-Light Dots */}
            <circle cx="-115" cy="-94" r="2.4" fill="#fb7185" />
            <circle cx="-107" cy="-98" r="2.4" fill="#f59e0b" />
            <circle cx="-99" cy="-102" r="2.4" fill="#10b981" />

            {/* Isometric Skewed Code Lines (Routes -> Controllers -> Services -> Repos) */}
            <line
              x1="-112"
              y1="-78"
              x2="-74"
              y2="-97"
              stroke={palette.amberStroke}
              strokeWidth="2.6"
              strokeLinecap="round"
            />
            <line
              x1="-104"
              y1="-64"
              x2="-38"
              y2="-97"
              stroke={palette.pcbStroke}
              strokeWidth="2.4"
              strokeLinecap="round"
            />
            <line
              x1="-96"
              y1="-50"
              x2="-46"
              y2="-75"
              stroke={palette.skyStroke}
              strokeWidth="2.4"
              strokeLinecap="round"
            />
            <line
              x1="-104"
              y1="-30"
              x2="-28"
              y2="-68"
              stroke={palette.pcbStroke}
              strokeWidth="2.2"
              strokeLinecap="round"
            />
            <line
              x1="-96"
              y1="-14"
              x2="-52"
              y2="-36"
              stroke={palette.amberStroke}
              strokeWidth="2.2"
              strokeLinecap="round"
            />

            {/* Live Architecture Mini Node Graph on Right Half of Screen */}
            <circle cx="-32" cy="-118" r="4" fill={palette.amberFill} stroke={palette.amberStroke} strokeWidth="1.4" />
            <circle cx="-18" cy="-96" r="4" fill={palette.pcbFill} stroke={palette.pcbStroke} strokeWidth="1.4" />
            <circle cx="-38" cy="-84" r="4" fill={palette.skyFill} stroke={palette.skyStroke} strokeWidth="1.4" />
            <line x1="-32" y1="-118" x2="-18" y2="-96" stroke={palette.amberStroke} strokeWidth="1.2" />
            <line x1="-18" y1="-96" x2="-38" y2="-84" stroke={palette.pcbStroke} strokeWidth="1.2" />
            <line x1="-38" y1="-84" x2="-32" y2="-118" stroke={palette.skyStroke} strokeWidth="1.2" />

            {/* Terminal Prompt Wave at Bottom of Screen */}
            <polyline
              points="-110,16 -88,5 -76,9 -54,-6 -36,-2 -14,-15"
              fill="none"
              stroke={palette.amberStroke}
              strokeWidth="1.8"
              strokeLinecap="round"
            />
          </motion.g>

          {/* ===================================================================== */}
          {/* 9. EXTERNAL DOCKER / DATABASE SERVER POD & FIBER BUS                  */}
          {/* ===================================================================== */}
          <motion.g style={{ x: serverX, y: serverY }}>
            {/* Fiber-Optic Data Link from Workstation I/O to Server Pod */}
            <path
              d="M 118 42 C 155 24, 165 -6, 188 -18"
              fill="none"
              stroke={palette.pcbStroke}
              strokeWidth="1.5"
              strokeDasharray="5 4"
            />

            {/* Top Server Blade */}
            <motion.g style={{ y: serverBladeTopY }}>
              <polygon
                points="214,-56 262,-32 214,-8 166,-32"
                fill={palette.amberFill}
                stroke={palette.amberStroke}
                strokeWidth="1.6"
              />
              <circle cx="214" cy="-32" r="3.2" fill={palette.amberStroke} />
            </motion.g>

            {/* Middle Database Vector Blade */}
            <polygon
              points="214,-30 262,-6 214,18 166,-6"
              fill={palette.pcbFill}
              stroke={palette.pcbStroke}
              strokeWidth="1.6"
            />
            <circle cx="214" cy="-6" r="3.2" fill={palette.pcbStroke} />

            {/* Bottom Storage / Container Blade */}
            <motion.g style={{ y: serverBladeBottomY }}>
              <polygon
                points="214,-4 262,20 214,44 166,20"
                fill={palette.skyFill}
                stroke={palette.skyStroke}
                strokeWidth="1.6"
              />
              <circle cx="214" cy="20" r="3.2" fill={palette.skyStroke} />
            </motion.g>
          </motion.g>
        </svg>

        {/* Subtle Blueprint Telemetry Watermark */}
        <div className="font-mono -mt-3 flex items-center gap-2 rounded-full border border-[var(--border-hairline)] bg-[var(--bg-surface)]/55 px-3 py-1 text-[10px] tracking-wider text-[var(--fg-muted)] backdrop-blur-xs">
          <span className="h-1.5 w-1.5 rounded-full bg-[var(--accent-tertiary)]" />
          <span>
            {lang === 'en'
              ? 'WORKSTATION RIG · SCROLL ASSEMBLY'
              : 'ESTACIÓN DE INGENIERÍA · ENSAMBLE AL SCROLL'}
          </span>
        </div>
      </motion.div>
    </div>
  );
}
