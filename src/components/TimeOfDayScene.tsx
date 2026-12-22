import React, { useEffect, useMemo, useRef, useState } from "react";
import LucideIcon from "./LucideIcon";

type DayPhase = "dawn" | "day" | "evening" | "night";

interface TimeOfDaySceneProps {
  isDark?: boolean;
}

const STARS = [
  { left: 6, top: 14, size: 1.8, delay: 0.2, duration: 2.9 },
  { left: 13, top: 28, size: 1.3, delay: 1.1, duration: 3.8 },
  { left: 19, top: 10, size: 2.1, delay: 0.6, duration: 2.5 },
  { left: 26, top: 22, size: 1.2, delay: 2.0, duration: 3.5 },
  { left: 32, top: 14, size: 1.6, delay: 0.4, duration: 3.1 },
  { left: 39, top: 32, size: 1.2, delay: 1.7, duration: 4.0 },
  { left: 45, top: 11, size: 1.9, delay: 0.9, duration: 3.0 },
  { left: 52, top: 24, size: 1.2, delay: 1.5, duration: 4.1 },
  { left: 59, top: 15, size: 2.0, delay: 0.4, duration: 2.7 },
  { left: 66, top: 29, size: 1.3, delay: 2.3, duration: 3.6 },
  { left: 73, top: 12, size: 1.7, delay: 1.3, duration: 3.2 },
  { left: 80, top: 25, size: 1.4, delay: 0.7, duration: 3.9 },
  { left: 87, top: 16, size: 1.8, delay: 1.8, duration: 3.4 },
  { left: 93, top: 31, size: 1.2, delay: 2.6, duration: 3.7 },
  { left: 10, top: 43, size: 1.2, delay: 1.4, duration: 3.5 },
  { left: 23, top: 40, size: 1.1, delay: 0.5, duration: 4.2 },
  { left: 49, top: 39, size: 1.3, delay: 2.1, duration: 3.3 },
  { left: 63, top: 42, size: 1.2, delay: 0.3, duration: 3.4 },
  { left: 76, top: 40, size: 1.1, delay: 1.9, duration: 4.3 },
  { left: 90, top: 44, size: 1.3, delay: 0.8, duration: 3.1 },
];

const CROSS_STARS = [
  { left: 21, top: 18, size: 11, delay: 0.3, duration: 4.1 },
  { left: 44, top: 16, size: 9, delay: 1.7, duration: 4.6 },
  { left: 71, top: 20, size: 12, delay: 1.0, duration: 3.8 },
  { left: 88, top: 27, size: 8, delay: 2.5, duration: 4.9 },
];

const FIREFLIES = [
  { left: 14, bottom: 26, size: 3.2, delay: 0.2, duration: 6.2 },
  { left: 28, bottom: 18, size: 2.6, delay: 1.8, duration: 7.1 },
  { left: 42, bottom: 28, size: 3.0, delay: 3.1, duration: 5.8 },
  { left: 56, bottom: 20, size: 2.8, delay: 0.9, duration: 6.9 },
  { left: 68, bottom: 26, size: 3.4, delay: 2.4, duration: 6.4 },
  { left: 82, bottom: 22, size: 2.5, delay: 4.0, duration: 7.4 },
  { left: 91, bottom: 30, size: 2.7, delay: 1.2, duration: 6.0 },
];

const SUNLIT_MOTES = [
  { left: 16, bottom: 20, size: 2.8, delay: 0.0, duration: 7.2 },
  { left: 31, bottom: 16, size: 2.2, delay: 1.9, duration: 8.4 },
  { left: 47, bottom: 24, size: 3.0, delay: 3.5, duration: 6.8 },
  { left: 62, bottom: 18, size: 2.4, delay: 0.8, duration: 7.9 },
  { left: 78, bottom: 22, size: 2.6, delay: 2.7, duration: 8.1 },
  { left: 88, bottom: 14, size: 2.1, delay: 4.2, duration: 7.4 },
];

const HILLSIDE_LIGHTS = [
  { left: 18, bottom: 19, delay: 0.3 },
  { left: 24, bottom: 14, delay: 1.5 },
  { left: 41, bottom: 12, delay: 0.8 },
  { left: 63, bottom: 16, delay: 2.1 },
  { left: 76, bottom: 13, delay: 1.1 },
  { left: 83, bottom: 18, delay: 2.8 },
];

function getPhaseInfo(hour: number): {
  phase: DayPhase;
  greeting: string;
  label: string;
  caption: string;
} {
  if (hour >= 5 && hour < 8) {
    return {
      phase: "dawn",
      greeting: "Good Morning",
      label: "Early Morning",
      caption: "Fresh slate. Set your pace for the day.",
    };
  }
  if (hour >= 8 && hour < 16.5) {
    return {
      phase: "day",
      greeting: hour < 12 ? "Good Morning" : "Good Afternoon",
      label: hour < 12 ? "Morning" : "Daytime",
      caption: "Stay steady. One habit at a time.",
    };
  }
  if (hour >= 16.5 && hour < 19.5) {
    return {
      phase: "evening",
      greeting: "Good Evening",
      label: "Sunset Hour",
      caption: "Golden hour. Close out your open loops.",
    };
  }
  return {
    phase: "night",
    greeting: "",
    label: "Night Sky",
    caption: "Rest deep. Momentum resets tomorrow.",
  };
}

const SculptedCloud: React.FC<{
  fill: string;
  opacity?: number;
  className?: string;
}> = ({ fill, opacity = 1, className = "" }) => (
  <svg
    viewBox="0 0 120 44"
    fill="none"
    className={className}
    style={{ opacity }}
  >
    <path
      d="M22 38H98C107.941 38 116 30.8366 116 22C116 14.3746 110.025 7.99275 102.022 6.38494C99.5122 2.55156 94.8442 0 89.5 0C83.1731 0 77.7728 3.60013 75.5653 8.69891C73.0637 6.40504 69.6879 5 66 5C59.1773 5 53.5046 9.89813 52.3457 16.3228C49.8781 14.2414 46.609 13 43 13C35.268 13 29 18.8203 29 26C29 26.2564 29.008 26.5108 29.0237 26.7629C26.788 25.6377 24.2225 25 21.5 25C12.9396 25 6 30.3726 6 37C6 37.3385 6.01815 37.6725 6.05372 38H22Z"
      fill={fill}
    />
  </svg>
);

export const TimeOfDayScene: React.FC<TimeOfDaySceneProps> = ({ isDark = false }) => {
  const [now, setNow] = useState(() => new Date());
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const timer = window.setInterval(() => {
      setNow(new Date());
    }, 30000);
    return () => window.clearInterval(timer);
  }, []);

  // Subtle GPU-only pointer parallax without causing React re-renders
  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const el = containerRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const nx = (e.clientX - rect.left) / rect.width - 0.5;
    const ny = (e.clientY - rect.top) / rect.height - 0.5;
    el.style.setProperty("--tod-px", `${(nx * 14).toFixed(2)}px`);
    el.style.setProperty("--tod-py", `${(ny * 8).toFixed(2)}px`);
  };

  const handleMouseLeave = () => {
    const el = containerRef.current;
    if (!el) return;
    el.style.setProperty("--tod-px", "0px");
    el.style.setProperty("--tod-py", "0px");
  };

  const hourFloat = now.getHours() + now.getMinutes() / 60;
  const info = useMemo(() => getPhaseInfo(hourFloat), [hourFloat]);

  const formattedTime = now.toLocaleTimeString([], {
    hour: "2-digit",
    minute: "2-digit",
  });

  const formattedDate = now.toLocaleDateString([], {
    weekday: "short",
    month: "short",
    day: "numeric",
  });

  // Compute smooth horizontal + arc position for the sun or moon
  const celestialPos = useMemo(() => {
    if (info.phase === "night") {
      const nightElapsed = hourFloat >= 19.5 ? hourFloat - 19.5 : hourFloat + 4.5;
      const t = Math.max(0.16, Math.min(0.84, nightElapsed / 9.5));
      const x = 22 + t * 56;
      const y = 46 - Math.sin(t * Math.PI) * 24;
      return { x, y };
    }
    const dayElapsed = Math.max(0, Math.min(14.5, hourFloat - 5));
    const t = Math.max(0.12, Math.min(0.88, dayElapsed / 14.5));
    const x = 16 + t * 68;
    const y = 52 - Math.sin(t * Math.PI) * 32;
    return { x, y };
  }, [hourFloat, info.phase]);

  // Sky gradients adapted to both time of day AND active Light/Dark theme
  const skyClass = useMemo(() => {
    switch (info.phase) {
      case "dawn":
        return isDark
          ? "from-[#16133A] via-[#51306E] to-[#D9846B]"
          : "from-[#3D65A6] via-[#C38CB8] to-[#FCC89E]";
      case "day":
        return isDark
          ? "from-[#0A254B] via-[#175190] to-[#3B92CC]"
          : "from-[#1366CC] via-[#3F9BF0] to-[#9BE0FF]";
      case "evening":
        return isDark
          ? "from-[#120F34] via-[#542862] to-[#CB6343]"
          : "from-[#28366F] via-[#944E7C] to-[#F39F64]";
      case "night":
      default:
        return isDark
          ? "from-[#020617] via-[#0B193D] to-[#1A3365]"
          : "from-[#0E1B42] via-[#1C3268] to-[#355A9B]";
    }
  }, [info.phase, isDark]);

  // 3-layer rolling mountain palette
  const hills = useMemo(() => {
    if (info.phase === "night") {
      return {
        far: isDark ? "#0D1A3B" : "#21376A",
        mid: isDark ? "#08122B" : "#15254C",
        front: isDark ? "#040917" : "#0D1833",
      };
    }
    if (info.phase === "evening") {
      return {
        far: isDark ? "#331D46" : "#5B366B",
        mid: isDark ? "#201332" : "#3B224B",
        front: isDark ? "#10091E" : "#231433",
      };
    }
    if (info.phase === "dawn") {
      return {
        far: isDark ? "#382854" : "#7A6094",
        mid: isDark ? "#231A3C" : "#53406E",
        front: isDark ? "#130E24" : "#32274B",
      };
    }
    return {
      far: isDark ? "#1A4272" : "#4E94CB",
      mid: isDark ? "#113058" : "#2E71AB",
      front: isDark ? "#091E3C" : "#1A4E82",
    };
  }, [info.phase, isDark]);

  const isNight = info.phase === "night";
  const showStars = isNight || info.phase === "evening";
  const showBirds = !isNight;
  const showFireflies = isNight || info.phase === "evening";
  const showSunlitMotes = info.phase === "dawn" || info.phase === "day";

  const cloudFill = isNight
    ? isDark
      ? "#64748B"
      : "#CBD5E1"
    : info.phase === "evening"
    ? "#FDBA74"
    : info.phase === "dawn"
    ? "#FED7AA"
    : "#FFFFFF";

  const sunCoreGradient = isDark
    ? info.phase === "evening"
      ? "from-[#FFF1C2] via-[#FAA858] to-[#E5603E]"
      : info.phase === "dawn"
      ? "from-[#FFF7E2] via-[#FFC98A] to-[#EF8C6C]"
      : "from-[#FFFCE6] via-[#FDE68A] to-[#F5B942]"
    : info.phase === "evening"
    ? "from-[#FFF8E0] via-[#FFC36B] to-[#F27D52]"
    : "from-[#FFFFFF] via-[#FFF2AE] to-[#F9C74F]";

  const sunHaloColor = isDark
    ? info.phase === "evening"
      ? "rgba(249, 140, 82, 0.48)"
      : "rgba(253, 224, 71, 0.36)"
    : info.phase === "evening"
    ? "rgba(251, 162, 102, 0.56)"
    : "rgba(255, 244, 179, 0.62)";

  const moonSurfaceClass = isDark
    ? "from-[#FFFFFF] via-[#E2EEFF] to-[#93C5FD]"
    : "from-[#FFFFFF] via-[#EEF5FF] to-[#BFD8FF]";

  const moonHaloColor = isDark
    ? "rgba(125, 211, 252, 0.36)"
    : "rgba(224, 242, 254, 0.52)";

  const phaseIcon = isNight
    ? "Moon"
    : info.phase === "evening"
    ? "Sunset"
    : info.phase === "dawn"
    ? "Sunrise"
    : "Sun";

  return (
    <div
      ref={containerRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className={`group/scene col-span-2 sm:col-span-2 rounded-2xl border relative overflow-hidden min-h-[148px] sm:h-[160px] select-none transition-all duration-500 ${
        isDark
          ? "border-white/15 shadow-lg shadow-black/45"
          : "border-white/70 shadow-md shadow-blue-900/[0.12]"
      }`}
      style={{
        ["--tod-px" as string]: "0px",
        ["--tod-py" as string]: "0px",
      }}
      aria-label={`Live atmospheric sky scene: ${info.label}, ${formattedTime}`}
    >
      {/* Dynamic Sky Gradient */}
      <div className={`absolute inset-0 bg-gradient-to-b ${skyClass} transition-all duration-1000`} />

      {/* Drifting Aurora / Atmospheric Light Ribbons */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-[-18%] top-[6%] h-24 blur-2xl animate-tod-aurora"
        style={{
          background: isNight
            ? "linear-gradient(90deg, transparent 0%, rgba(56,189,248,0.28) 28%, rgba(52,211,153,0.26) 55%, rgba(129,140,248,0.28) 80%, transparent 100%)"
            : info.phase === "evening"
            ? "linear-gradient(90deg, transparent 0%, rgba(251,146,60,0.34) 35%, rgba(244,114,182,0.28) 65%, transparent 100%)"
            : info.phase === "dawn"
            ? "linear-gradient(90deg, transparent 0%, rgba(249,168,212,0.32) 32%, rgba(253,186,116,0.34) 68%, transparent 100%)"
            : "linear-gradient(90deg, transparent 0%, rgba(255,255,255,0.28) 40%, rgba(186,230,253,0.35) 70%, transparent 100%)",
        }}
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-[-14%] top-[22%] h-16 blur-xl animate-tod-aurora-slow"
        style={{
          background: isNight
            ? "linear-gradient(90deg, transparent 0%, rgba(167,139,250,0.22) 35%, rgba(56,189,248,0.24) 68%, transparent 100%)"
            : info.phase === "evening" || info.phase === "dawn"
            ? "linear-gradient(90deg, transparent 0%, rgba(254,215,170,0.32) 45%, rgba(244,114,182,0.18) 78%, transparent 100%)"
            : "linear-gradient(90deg, transparent 0%, rgba(224,242,254,0.32) 50%, transparent 100%)",
        }}
      />

      {/* Diagonal Sunshafts (Dawn / Day / Evening) */}
      {!isNight && (
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 overflow-hidden"
        >
          <div
            className="absolute -top-10 h-56 w-20 bg-gradient-to-b from-amber-100/35 via-white/10 to-transparent blur-md animate-tod-sunshaft"
            style={{ left: `${Math.max(8, celestialPos.x - 10)}%` }}
          />
          <div
            className="absolute -top-10 h-52 w-12 bg-gradient-to-b from-white/30 via-amber-50/10 to-transparent blur-md animate-tod-sunshaft"
            style={{
              left: `${Math.min(88, celestialPos.x + 6)}%`,
              animationDelay: "-4.5s",
            }}
          />
        </div>
      )}

      {/* Horizon Atmospheric Glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 h-24 transition-opacity duration-1000"
        style={{
          background: isNight
            ? isDark
              ? "linear-gradient(to top, rgba(56,189,248,0.22), transparent)"
              : "linear-gradient(to top, rgba(147,197,253,0.28), transparent)"
            : info.phase === "evening" || info.phase === "dawn"
            ? "linear-gradient(to top, rgba(251,146,60,0.42), transparent)"
            : "linear-gradient(to top, rgba(255,255,255,0.34), transparent)",
        }}
      />

      {/* Rich Starfield & Cross-Flare Sparkles (Night & Evening) */}
      {showStars && (
        <div
          aria-hidden="true"
          className="absolute inset-0 pointer-events-none transition-transform duration-300 ease-out"
          style={{
            transform: "translate3d(calc(var(--tod-px) * -0.25), calc(var(--tod-py) * -0.25), 0)",
          }}
        >
          {STARS.map((star, idx) => (
            <span
              key={idx}
              className="absolute rounded-full bg-white animate-tod-twinkle"
              style={{
                left: `${star.left}%`,
                top: `${star.top}%`,
                width: `${star.size}px`,
                height: `${star.size}px`,
                opacity: info.phase === "evening" ? 0.38 : 0.92,
                animationDelay: `${star.delay}s`,
                animationDuration: `${star.duration}s`,
                boxShadow: "0 0 8px rgba(255,255,255,0.85)",
              }}
            />
          ))}

          {isNight &&
            CROSS_STARS.map((star, idx) => (
              <svg
                key={`cross-${idx}`}
                viewBox="0 0 24 24"
                fill="white"
                className="absolute animate-tod-star-cross"
                style={{
                  left: `${star.left}%`,
                  top: `${star.top}%`,
                  width: `${star.size}px`,
                  height: `${star.size}px`,
                  animationDelay: `${star.delay}s`,
                  animationDuration: `${star.duration}s`,
                  filter: "drop-shadow(0 0 5px rgba(186,230,253,0.95))",
                }}
              >
                <path d="M12 0L14.2 9.8L24 12L14.2 14.2L12 24L9.8 14.2L0 12L9.8 9.8L12 0Z" />
              </svg>
            ))}

          {/* Dual Staggered Shooting Stars */}
          {isNight && (
            <>
              <span
                className="absolute top-[14%] left-[12%] h-[1.8px] w-16 rounded-full bg-gradient-to-r from-transparent via-sky-200 to-white animate-tod-shoot"
                style={{ filter: "drop-shadow(0 0 6px rgba(186,230,253,0.95))" }}
              />
              <span
                className="absolute top-[22%] left-[44%] h-[1.4px] w-12 rounded-full bg-gradient-to-r from-transparent via-cyan-100 to-white animate-tod-shoot-alt"
                style={{ filter: "drop-shadow(0 0 5px rgba(224,242,254,0.9))" }}
              />
            </>
          )}
        </div>
      )}

      {/* Celestial Body: Animated Sun or Crescent Moon */}
      <div
        aria-hidden="true"
        className="absolute transition-transform duration-300 ease-out pointer-events-none"
        style={{
          left: `${celestialPos.x}%`,
          top: `${celestialPos.y}%`,
          transform: "translate3d(calc(-50% + var(--tod-px) * -0.55), calc(-50% + var(--tod-py) * -0.55), 0)",
        }}
      >
        {isNight ? (
          <div className="relative flex items-center justify-center animate-tod-bob">
            {/* Outer Breathing Halo */}
            <div
              className="absolute w-28 h-28 rounded-full blur-2xl animate-tod-glow"
              style={{ background: moonHaloColor }}
            />
            {/* Delicate Orbiting Halo Ring */}
            <svg
              className="absolute w-20 h-20 animate-tod-spin-reverse opacity-25"
              viewBox="0 0 80 80"
              fill="none"
            >
              <circle
                cx="40"
                cy="40"
                r="34"
                stroke="#BAE6FD"
                strokeWidth="0.9"
                strokeDasharray="3 8"
                strokeLinecap="round"
              />
            </svg>
            {/* Inner Glow */}
            <div
              className="absolute w-16 h-16 rounded-full blur-md animate-tod-glow"
              style={{ background: "rgba(224,242,254,0.42)", animationDelay: "-1.8s" }}
            />
            {/* Sculpted Crescent Moon */}
            <div
              className={`relative w-11 h-11 rounded-full bg-gradient-to-br ${moonSurfaceClass} shadow-[0_0_30px_rgba(186,230,253,0.85)] overflow-hidden`}
            >
              <span className="absolute top-2.5 left-2.5 w-2.5 h-2.5 rounded-full bg-slate-400/20" />
              <span className="absolute bottom-2.5 left-4 w-1.5 h-1.5 rounded-full bg-slate-400/25" />
              <span className="absolute top-5 left-1.5 w-1.5 h-1.5 rounded-full bg-slate-400/15" />
              <span
                className="absolute -top-1.5 -right-2.5 w-9 h-9 rounded-full transition-colors duration-500"
                style={{
                  backgroundColor: isDark ? "rgba(7, 17, 42, 0.9)" : "rgba(24, 44, 92, 0.78)",
                }}
              />
            </div>
          </div>
        ) : (
          <div className="relative flex items-center justify-center animate-tod-bob">
            {/* Outer Counter-Rotating Soft Corona Rays */}
            <svg
              className="absolute w-32 h-32 animate-tod-spin-reverse opacity-25"
              viewBox="0 0 120 120"
              fill="none"
            >
              {Array.from({ length: 8 }).map((_, i) => (
                <polygon
                  key={i}
                  points="60,4 56,28 64,28"
                  fill={isDark ? "#FDE68A" : "#FFFBEB"}
                  transform={`rotate(${i * 45} 60 60)`}
                />
              ))}
            </svg>
            {/* Inner Rotating Crisp Rays */}
            <svg
              className="absolute w-24 h-24 animate-tod-spin opacity-55"
              viewBox="0 0 100 100"
              fill="none"
            >
              {Array.from({ length: 12 }).map((_, i) => (
                <line
                  key={i}
                  x1="50"
                  y1="3"
                  x2="50"
                  y2="16"
                  stroke={isDark ? "#FDE68A" : "#FFF8D6"}
                  strokeWidth="2.4"
                  strokeLinecap="round"
                  transform={`rotate(${i * 30} 50 50)`}
                />
              ))}
            </svg>
            {/* Outer Sun Halo */}
            <div
              className="absolute w-28 h-28 rounded-full blur-2xl animate-tod-glow"
              style={{ background: sunHaloColor }}
            />
            {/* Radiant Sun Core */}
            <div
              className={`relative w-11 h-11 rounded-full bg-gradient-to-br ${sunCoreGradient} shadow-[0_0_32px_rgba(253,224,71,0.72)]`}
            />
          </div>
        )}
      </div>

      {/* Multi-Layer Sculpted Drifting Clouds */}
      <div
        aria-hidden="true"
        className="absolute inset-0 pointer-events-none overflow-hidden transition-transform duration-300 ease-out"
        style={{
          transform: "translate3d(calc(var(--tod-px) * 0.35), calc(var(--tod-py) * 0.2), 0)",
        }}
      >
        <SculptedCloud
          fill={cloudFill}
          opacity={isNight ? 0.12 : 0.42}
          className="absolute top-[16%] left-0 w-24 animate-tod-cloud-slow"
        />
        <SculptedCloud
          fill={cloudFill}
          opacity={isNight ? 0.08 : 0.3}
          className="absolute top-[36%] left-0 w-20 animate-tod-cloud-mid"
        />
        <SculptedCloud
          fill={cloudFill}
          opacity={isNight ? 0.1 : 0.26}
          className="absolute top-[27%] left-0 w-16 animate-tod-cloud-fast"
        />
      </div>

      {/* Staggered Flocks of Flapping Birds (Dawn, Day & Evening) */}
      {showBirds && (
        <div aria-hidden="true" className="absolute inset-0 pointer-events-none overflow-hidden">
          <div className="absolute top-[24%] left-0 flex items-center gap-2 animate-tod-bird text-slate-900/55">
            <svg className="w-5 h-3 animate-tod-wing" viewBox="0 0 24 12" fill="none">
              <path d="M2 8 C6 2, 10 2, 12 8 C14 2, 18 2, 22 8" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
            </svg>
            <svg className="w-4 h-2.5 translate-y-2 animate-tod-wing" style={{ animationDelay: "0.25s" }} viewBox="0 0 24 12" fill="none">
              <path d="M2 8 C6 2, 10 2, 12 8 C14 2, 18 2, 22 8" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
            </svg>
            <svg className="w-3.5 h-2 -translate-y-1 animate-tod-wing" style={{ animationDelay: "0.45s" }} viewBox="0 0 24 12" fill="none">
              <path d="M2 8 C6 2, 10 2, 12 8 C14 2, 18 2, 22 8" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" />
            </svg>
          </div>
          <div className="absolute top-[38%] left-0 flex items-center gap-1.5 animate-tod-bird-slow text-slate-900/40">
            <svg className="w-3.5 h-2 animate-tod-wing" style={{ animationDelay: "0.15s" }} viewBox="0 0 24 12" fill="none">
              <path d="M2 8 C6 2, 10 2, 12 8 C14 2, 18 2, 22 8" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" />
            </svg>
            <svg className="w-3 h-2 translate-y-1.5 animate-tod-wing" style={{ animationDelay: "0.4s" }} viewBox="0 0 24 12" fill="none">
              <path d="M2 8 C6 2, 10 2, 12 8 C14 2, 18 2, 22 8" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" />
            </svg>
          </div>
        </div>
      )}

      {/* Drifting Valley Mist Behind Foreground Ridge */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-[-15%] bottom-8 h-12 blur-xl animate-tod-mist"
        style={{
          background: isNight
            ? "linear-gradient(90deg, transparent, rgba(125,211,252,0.22), rgba(167,139,250,0.16), transparent)"
            : info.phase === "evening" || info.phase === "dawn"
            ? "linear-gradient(90deg, transparent, rgba(254,215,170,0.34), transparent)"
            : "linear-gradient(90deg, transparent, rgba(255,255,255,0.36), transparent)",
        }}
      />

      {/* Floating Sunlit Motes (Dawn / Day) */}
      {showSunlitMotes && (
        <div aria-hidden="true" className="absolute inset-0 pointer-events-none overflow-hidden">
          {SUNLIT_MOTES.map((mote, idx) => (
            <span
              key={idx}
              className="absolute rounded-full bg-amber-100/90 animate-tod-mote"
              style={{
                left: `${mote.left}%`,
                bottom: `${mote.bottom}%`,
                width: `${mote.size}px`,
                height: `${mote.size}px`,
                animationDelay: `${mote.delay}s`,
                animationDuration: `${mote.duration}s`,
                boxShadow: "0 0 6px rgba(255,251,235,0.9)",
              }}
            />
          ))}
        </div>
      )}

      {/* Glowing Drifting Fireflies (Evening / Night) */}
      {showFireflies && (
        <div aria-hidden="true" className="absolute inset-0 pointer-events-none overflow-hidden">
          {FIREFLIES.map((fly, idx) => (
            <span
              key={idx}
              className="absolute rounded-full animate-tod-firefly"
              style={{
                left: `${fly.left}%`,
                bottom: `${fly.bottom}%`,
                width: `${fly.size}px`,
                height: `${fly.size}px`,
                backgroundColor: isNight ? "#FDE68A" : "#FDBA74",
                animationDelay: `${fly.delay}s`,
                animationDuration: `${fly.duration}s`,
                boxShadow: isNight
                  ? "0 0 9px 2px rgba(253,230,138,0.8)"
                  : "0 0 8px 2px rgba(251,146,60,0.7)",
              }}
            />
          ))}
        </div>
      )}

      {/* 3-Layer Rolling Landscape + Pine Silhouettes */}
      <svg
        aria-hidden="true"
        viewBox="0 0 600 112"
        preserveAspectRatio="none"
        className="pointer-events-none absolute inset-x-0 bottom-0 w-full h-20 sm:h-[82px] transition-transform duration-300 ease-out"
        style={{
          transform: "translate3d(calc(var(--tod-px) * 0.55), calc(var(--tod-py) * 0.25), 0)",
        }}
      >
        {/* Distant Mountain Range */}
        <path
          d="M0 58 Q90 18 190 48 T390 34 T600 50 L600 112 L0 112 Z"
          fill={hills.far}
          fillOpacity="0.82"
        />
        {/* Mid Rolling Hills */}
        <path
          d="M0 72 Q130 34 260 66 T510 52 T600 66 L600 112 L0 112 Z"
          fill={hills.mid}
          fillOpacity="0.94"
        />
        {/* Front Ridge + Subtle Pine Silhouettes */}
        <path
          d="M0 88 Q150 58 310 84 T600 72 L600 112 L0 112 Z"
          fill={hills.front}
        />
        <g fill={hills.front}>
          <path d="M52 80 L56 64 L60 80 Z" />
          <path d="M62 81 L65 69 L68 81 Z" />
          <path d="M136 74 L140 57 L144 74 Z" />
          <path d="M442 79 L446 61 L450 79 Z" />
          <path d="M453 79 L456 66 L459 79 Z" />
          <path d="M528 76 L532 58 L536 76 Z" />
          <path d="M539 76 L542 64 L545 76 Z" />
        </g>
      </svg>

      {/* Shimmering Lower Horizon Reflection */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-[12%] bottom-1 h-2 rounded-full blur-md animate-tod-shimmer"
        style={{
          background: isNight
            ? "linear-gradient(90deg, transparent, rgba(186,230,253,0.45), transparent)"
            : "linear-gradient(90deg, transparent, rgba(254,240,138,0.45), transparent)",
        }}
      />

      {/* Twinkling Warm Hillside Village Lights (Evening / Night) */}
      {showFireflies && (
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 transition-transform duration-300 ease-out"
          style={{
            transform: "translate3d(calc(var(--tod-px) * 0.55), calc(var(--tod-py) * 0.25), 0)",
          }}
        >
          {HILLSIDE_LIGHTS.map((light, idx) => (
            <span
              key={idx}
              className="absolute w-1 h-1 rounded-full bg-amber-200 animate-tod-window"
              style={{
                left: `${light.left}%`,
                bottom: `${light.bottom}%`,
                animationDelay: `${light.delay}s`,
                boxShadow: "0 0 6px 1.5px rgba(253,224,71,0.75)",
              }}
            />
          ))}
        </div>
      )}

      {/* Subtle Top Edge Glass Sheen */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-white/45 to-transparent"
      />

      {/* Bottom Readability Scrim */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-gradient-to-t from-slate-950/60 via-slate-950/8 to-slate-950/22"
      />

      {/* Crisp Minimal Live Readout Content */}
      <div className="relative z-10 h-full flex flex-col justify-between p-4">
        <div className="flex items-start justify-between gap-3">
          <div className="flex items-center gap-1.5 text-white/95">
            <LucideIcon
              name={phaseIcon}
              size={14}
              strokeWidth={2.2}
              className={isNight ? "text-sky-200" : "text-amber-200"}
            />
            <span className="text-[11px] font-semibold tracking-wide drop-shadow-xs">
              {info.label}
            </span>
          </div>

          <div className="text-right">
            <p className="font-mono tabular-nums text-xs sm:text-sm font-bold text-white leading-none drop-shadow-xs">
              {formattedTime}
            </p>
            <p className="text-[10px] text-white/80 font-medium mt-1 drop-shadow-xs">
              {formattedDate}
            </p>
          </div>
        </div>

        <div className="max-w-[90%]">
          {info.greeting && (
            <p className="font-home-display text-base sm:text-lg font-bold text-white tracking-tight leading-tight drop-shadow-xs">
              {info.greeting}
            </p>
          )}
          <p
            className={`text-[11px] sm:text-xs text-white/90 font-medium drop-shadow-xs ${
              info.greeting ? "mt-0.5" : ""
            }`}
          >
            {info.caption}
          </p>
        </div>
      </div>
    </div>
  );
};

export default TimeOfDayScene;
