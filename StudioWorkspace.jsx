import React, { useState } from "react";
import { motion } from "framer-motion";
import { Moon, Sun, Paintbrush, Zap, Download, Layers } from "lucide-react";

export default function StudioWorkspace() {
  const [isLightsOut, setIsLightsOut] = useState(false);
  const [activeTool, setActiveTool] = useState("paint"); // 'paint' or 'led'
  const [selectedColor, setSelectedColor] = useState("#ec4899"); // Default pink
  const [ledColor, setLedColor] = useState("#60a5fa"); // Default LED blue

  // Store the fill colors for the different geometric sections of our vector
  const [fills, setFills] = useState({
    leftEar: "transparent",
    rightEar: "transparent",
    forehead: "transparent",
    leftCheek: "transparent",
    rightCheek: "transparent",
    snout: "transparent",
  });

  const palette = [
    "#ef4444",
    "#f97316",
    "#eab308",
    "#22c55e",
    "#3b82f6",
    "#a855f7",
    "#ec4899",
    "transparent",
  ];
  const ledPalette = [
    "#60a5fa",
    "#f472b6",
    "#34d399",
    "#facc15",
    "#c084fc",
    "#ffffff",
  ];

  const handleSectionClick = (section) => {
    if (activeTool === "paint") {
      setFills((prev) => ({ ...prev, [section]: selectedColor }));
    }
  };

  // The geometric paths for our preset "Dog/Fox" vector
  const vectorPaths = {
    leftEar: "M20,40 L30,10 L40,40 Z",
    rightEar: "M80,40 L70,10 L60,40 Z",
    forehead: "M40,40 L60,40 L50,20 Z",
    leftCheek: "M20,40 L40,40 L50,65 L20,65 Z",
    rightCheek: "M80,40 L60,40 L50,65 L80,65 Z",
    snout: "M20,65 L50,65 L80,65 L50,95 Z",
  };

  return (
    <div className="min-h-screen bg-neutral-950 text-neutral-200 font-sans flex flex-col md:flex-row overflow-hidden">
      {/* Left Sidebar: Tools */}
      <div className="w-full md:w-80 bg-neutral-900 border-r border-neutral-800 flex flex-col p-6 z-10 shadow-2xl">
        <div className="flex items-center gap-3 mb-10">
          <Layers className="w-6 h-6 text-blue-500" />
          <h1 className="text-xl font-bold tracking-wider text-white">
            LUMINA
          </h1>
        </div>

        {/* Tool Selector */}
        <div className="flex bg-neutral-950 p-1 rounded-lg mb-8 border border-neutral-800">
          <button
            onClick={() => setActiveTool("paint")}
            className={`flex-1 py-2 px-4 rounded-md text-sm font-medium flex items-center justify-center gap-2 transition-colors ${activeTool === "paint" ? "bg-neutral-800 text-white shadow-sm" : "text-neutral-500 hover:text-neutral-300"}`}
          >
            <Paintbrush className="w-4 h-4" />
            Canvas
          </button>
          <button
            onClick={() => setActiveTool("led")}
            className={`flex-1 py-2 px-4 rounded-md text-sm font-medium flex items-center justify-center gap-2 transition-colors ${activeTool === "led" ? "bg-neutral-800 text-white shadow-sm" : "text-neutral-500 hover:text-neutral-300"}`}
          >
            <Zap className="w-4 h-4" />
            LED Edge
          </button>
        </div>

        {/* Color Palettes */}
        <div className="flex-1">
          {activeTool === "paint" ? (
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
              <h2 className="text-xs uppercase tracking-widest text-neutral-500 mb-4 font-semibold">
                Canvas Paint
              </h2>
              <p className="text-sm text-neutral-400 mb-4">
                Select a color and click shapes on the canvas to fill them.
              </p>
              <div className="grid grid-cols-4 gap-3">
                {palette.map((color) => (
                  <button
                    key={color}
                    onClick={() => setSelectedColor(color)}
                    className={`w-full aspect-square rounded-full border-2 transition-transform hover:scale-110 ${selectedColor === color ? "border-white scale-110" : "border-transparent"}`}
                    style={{
                      backgroundColor:
                        color === "transparent" ? "#171717" : color,
                    }}
                    title={color === "transparent" ? "Eraser" : color}
                  >
                    {color === "transparent" && (
                      <span className="text-xs text-neutral-500 block text-center mt-2">
                        X
                      </span>
                    )}
                  </button>
                ))}
              </div>
            </motion.div>
          ) : (
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
              <h2 className="text-xs uppercase tracking-widest text-neutral-500 mb-4 font-semibold">
                Acrylic LED Color
              </h2>
              <p className="text-sm text-neutral-400 mb-4">
                Choose the color of the light passing through the etched
                acrylic.
              </p>
              <div className="grid grid-cols-3 gap-4">
                {ledPalette.map((color) => (
                  <button
                    key={color}
                    onClick={() => setLedColor(color)}
                    className={`w-full aspect-square rounded-xl border-2 transition-all ${ledColor === color ? "border-white shadow-lg" : "border-neutral-800"}`}
                    style={{
                      backgroundColor: color,
                      boxShadow:
                        ledColor === color ? `0 0 15px ${color}80` : "none",
                    }}
                  />
                ))}
              </div>
            </motion.div>
          )}
        </div>

        {/* Lights Out Toggle */}
        <div className="mt-auto pt-6 border-t border-neutral-800">
          <button
            onClick={() => setIsLightsOut(!isLightsOut)}
            className={`w-full py-4 px-6 rounded-xl font-bold flex items-center justify-center gap-3 transition-all duration-500 ${
              isLightsOut
                ? "bg-white text-black shadow-2xl shadow-white/20"
                : "bg-neutral-800 text-white hover:bg-neutral-700"
            }`}
          >
            {isLightsOut ? (
              <Sun className="w-5 h-5" />
            ) : (
              <Moon className="w-5 h-5" />
            )}
            {isLightsOut ? "Turn Lights On" : "Lights Out Preview"}
          </button>
        </div>
      </div>

      {/* Main Canvas Area */}
      <div className="flex-1 relative flex items-center justify-center p-8 overflow-hidden">
        {/* Dynamic Background */}
        <motion.div
          className="absolute inset-0 z-0"
          animate={{
            backgroundColor: isLightsOut ? "#050505" : "#1a1a1a",
          }}
          transition={{ duration: 0.8, ease: "easeInOut" }}
        />

        {/* The Artwork Container */}
        <motion.div
          className="relative z-10 w-full max-w-2xl aspect-square flex items-center justify-center"
          animate={{ scale: isLightsOut ? 1.05 : 1 }}
          transition={{ duration: 0.8, ease: "easeInOut" }}
        >
          {/* Canvas Layer (Background Paints) */}
          <motion.div
            className="absolute inset-8 rounded-sm shadow-2xl overflow-hidden"
            animate={{
              backgroundColor: isLightsOut ? "#171717" : "#e5e5e5", // The board darkens
              opacity: 1, // Keep fully opaque
              filter: isLightsOut
                ? "brightness(0.7) contrast(1.2)"
                : "brightness(1) contrast(1)", // Colors stay rich
            }}
            transition={{ duration: 0.8 }}
          >
            <svg viewBox="0 0 100 100" className="w-full h-full">
              {Object.entries(vectorPaths).map(([key, path]) => (
                <path
                  key={`fill-${key}`}
                  d={path}
                  fill={fills[key]}
                  className="transition-colors duration-300"
                />
              ))}
            </svg>
          </motion.div>

          {/* Acrylic Layer (Foreground Etching) */}
          <motion.div
            className="absolute inset-0 rounded-xl border border-white/10 flex items-center justify-center cursor-crosshair"
            style={{ backdropFilter: "blur(4px)" }}
            animate={{
              boxShadow: isLightsOut
                ? `inset 0 0 20px ${ledColor}20, 0 10px 40px rgba(0,0,0,0.8)`
                : "0 10px 30px rgba(0,0,0,0.3)",
            }}
            transition={{ duration: 0.8 }}
          >
            <svg viewBox="0 0 100 100" className="w-full h-full p-8">
              {Object.entries(vectorPaths).map(([key, path]) => (
                <path
                  key={`stroke-${key}`}
                  d={path}
                  fill="transparent"
                  stroke={isLightsOut ? ledColor : "rgba(255,255,255,0.6)"}
                  strokeWidth="1.5"
                  strokeLinejoin="round"
                  onClick={() => handleSectionClick(key)}
                  className="transition-all duration-300 hover:stroke-white/80"
                  style={{
                    filter: isLightsOut
                      ? `drop-shadow(0 0 4px ${ledColor}) drop-shadow(0 0 12px ${ledColor})`
                      : "none",
                  }}
                />
              ))}
            </svg>
          </motion.div>
        </motion.div>

        {/* Floating Action Button (Next Step) */}
        <div className="absolute bottom-8 right-8 z-20">
          <button className="bg-blue-600 hover:bg-blue-500 text-white px-6 py-3 rounded-full font-semibold shadow-lg flex items-center gap-2 transition-colors">
            Finalize & Export
            <Download className="w-4 h-4" />
          </button>
        </div>
      </div>
    </div>
  );
}
