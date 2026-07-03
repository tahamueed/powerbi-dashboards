import { motion } from "motion/react";

interface BackgroundElementsProps {
  theme: "dark" | "light";
}

export default function BackgroundElements({ theme }: BackgroundElementsProps) {
  // We can create a series of interactive or floating dots and glowing grids
  const isDark = theme === "dark";

  return (
    <div className="fixed inset-0 pointer-events-none z-0 overflow-hidden">
      {/* Dynamic Animated Mesh Grid */}
      <div
        className={`absolute inset-0 transition-colors duration-1000 ${
          isDark 
            ? "bg-mesh-dark opacity-100" 
            : "bg-slate-50 bg-mesh-light grid-bg-light opacity-100"
        }`}
      />

      {/* Floating Glowing Orbs (Abstract 3D depth spheres) */}
      <motion.div
        animate={{
          x: [0, 80, -40, 0],
          y: [0, -100, 50, 0],
          scale: [1, 1.2, 0.9, 1],
        }}
        transition={{
          duration: 25,
          repeat: Infinity,
          ease: "easeInOut",
        }}
        className={`absolute top-1/4 -left-32 w-96 h-96 rounded-full blur-[120px] transition-colors duration-1000 ${
          isDark ? "bg-brand-blue/15" : "bg-brand-blue/8"
        }`}
      />

      <motion.div
        animate={{
          x: [0, -90, 60, 0],
          y: [0, 80, -120, 0],
          scale: [1, 0.85, 1.15, 1],
        }}
        transition={{
          duration: 30,
          repeat: Infinity,
          ease: "easeInOut",
        }}
        className={`absolute top-2/3 -right-32 w-[450px] h-[450px] rounded-full blur-[140px] transition-colors duration-1000 ${
          isDark ? "bg-brand-purple/15" : "bg-brand-purple/8"
        }`}
      />

      <motion.div
        animate={{
          x: [0, 50, -50, 0],
          y: [0, 60, -60, 0],
          scale: [1, 1.1, 0.95, 1],
        }}
        transition={{
          duration: 20,
          repeat: Infinity,
          ease: "easeInOut",
        }}
        className={`absolute top-1/2 left-1/3 w-80 h-80 rounded-full blur-[110px] transition-colors duration-1000 ${
          isDark ? "bg-brand-cyan/10" : "bg-brand-cyan/5"
        }`}
      />

      {/* Futuristic Horizontal Data Flow Stream */}
      <div className="absolute inset-x-0 top-1/3 h-[1px] bg-gradient-to-r from-transparent via-brand-cyan/20 to-transparent overflow-hidden">
        <motion.div
          animate={{ x: ["-100%", "100%"] }}
          transition={{ duration: 12, repeat: Infinity, ease: "linear" }}
          className="w-48 h-[2px] bg-gradient-to-r from-transparent via-brand-cyan to-transparent shadow-[0_0_8px_#06B6D4]"
        />
      </div>

      <div className="absolute inset-x-0 top-2/3 h-[1px] bg-gradient-to-r from-transparent via-brand-purple/20 to-transparent overflow-hidden">
        <motion.div
          animate={{ x: ["100%", "-100%"] }}
          transition={{ duration: 15, repeat: Infinity, ease: "linear" }}
          className="w-64 h-[2px] bg-gradient-to-r from-transparent via-brand-purple to-transparent shadow-[0_0_8px_#8B5CF6]"
        />
      </div>

      {/* Floating Sparkles/Particles mimicking data points */}
      <div className="absolute inset-0">
        {[...Array(20)].map((_, i) => {
          const size = Math.random() * 4 + 2;
          const left = Math.random() * 100;
          const top = Math.random() * 100;
          const delay = Math.random() * 5;
          const duration = Math.random() * 15 + 10;

          return (
            <motion.div
              key={i}
              initial={{ opacity: 0.1, y: "100vh" }}
              animate={{
                opacity: [0.1, 0.7, 0.1],
                y: ["105vh", "-5vh"],
                x: [0, Math.random() * 40 - 20, 0],
              }}
              transition={{
                duration: duration,
                repeat: Infinity,
                delay: delay,
                ease: "linear",
              }}
              style={{
                position: "absolute",
                left: `${left}%`,
                top: `${top}%`,
                width: size,
                height: size,
                borderRadius: "50%",
              }}
              className={
                i % 4 === 0
                  ? "bg-brand-blue"
                  : i % 4 === 1
                  ? "bg-brand-cyan"
                  : i % 4 === 2
                  ? "bg-brand-purple"
                  : "bg-brand-emerald"
              }
            />
          );
        })}
      </div>
    </div>
  );
}
