"use client";

import { Button } from "@/components/ui/button";
import { motion } from "framer-motion";
import Image from "next/image";
import { useTheme } from "next-themes";
import { useEffect, useState } from "react";

export function HeroSection() {
  const { theme, resolvedTheme } = useTheme();
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  // Determinar qué logo usar basado en el tema
  // Light theme (fondo blanco) -> logotipo-materia-white.png
  // Dark theme (fondo negro) -> logotipo-materia-black.png
  const logoSrc =
    mounted && (resolvedTheme === "light" || theme === "light")
      ? "/logotipo-materia-white.png"
      : "/logotipo-materia-black.png";

  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-visible px-4 dark:bg-gradient-to-br dark:from-[#0A0A0A] dark:via-[#0F1419] dark:to-[#0A0A0A] bg-gradient-to-br from-white via-gray-50 to-white pb-32">
      {/* Animated background particles - más sutiles y visibles */}
      <div className="absolute inset-0 pointer-events-none">
        <div 
          className="absolute top-[20%] left-[15%] w-96 h-96 bg-emerald/30 dark:bg-emerald/20 rounded-full blur-3xl"
          style={{ 
            animation: 'float 8s ease-in-out infinite',
          }}
        />
        <div 
          className="absolute bottom-[15%] right-[20%] w-[500px] h-[500px] bg-electric/30 dark:bg-electric/20 rounded-full blur-3xl"
          style={{ 
            animation: 'float 10s ease-in-out infinite',
            animationDelay: '2s'
          }}
        />
        <div 
          className="absolute top-[50%] left-[50%] -translate-x-1/2 -translate-y-1/2 w-[400px] h-[400px] bg-purple-500/20 dark:bg-purple-500/10 rounded-full blur-3xl"
          style={{ 
            animation: 'float 12s ease-in-out infinite',
            animationDelay: '4s'
          }}
        />
      </div>
      
      {/* Animated grid background - más sutil */}
      <div className="absolute inset-0 dark:opacity-10 opacity-5">
        <div className="absolute inset-0" style={{
          backgroundImage: 'linear-gradient(rgba(0, 230, 118, 0.15) 1px, transparent 1px), linear-gradient(90deg, rgba(0, 230, 118, 0.15) 1px, transparent 1px)',
          backgroundSize: '60px 60px',
          animation: 'gridMove 30s linear infinite'
        }} />
      </div>
      
      {/* Subtle dots pattern */}
      <div className="absolute inset-0 dark:opacity-20 opacity-10">
        <div className="absolute inset-0" style={{
          backgroundImage: 'radial-gradient(circle, rgba(0, 230, 118, 0.2) 1px, transparent 1px)',
          backgroundSize: '30px 30px',
          animation: 'float 20s ease-in-out infinite'
        }} />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto w-full py-20 px-4">
        <div className="grid lg:grid-cols-2 gap-8 lg:gap-12 items-center">
          {/* Logo Section - Izquierda, grande */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, ease: "easeOut" }}
            className="flex justify-center lg:justify-start"
          >
            {mounted && (
              <div className="relative w-full max-w-[500px] lg:max-w-[600px] xl:max-w-[700px] h-auto">
                <Image
                  src={logoSrc}
                  alt="Materia.run Logo"
                  width={700}
                  height={350}
                  priority
                  className="w-full h-auto object-contain"
                  style={{ 
                    mixBlendMode: 'normal',
                    backgroundColor: 'transparent'
                  }}
                />
              </div>
            )}
          </motion.div>

          {/* Text Section - Derecha, con mejor tipografía y animaciones */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="text-center lg:text-left space-y-6"
          >
            {/* Main headline sin gradiente */}
            <motion.h1 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.3 }}
              className="text-4xl md:text-5xl lg:text-6xl xl:text-7xl font-bold leading-tight mb-6 dark:text-white text-[#0A0A0A]"
            >
              Tu visión, infraestructura de IA en 14 días.
            </motion.h1>

            {/* Subheadline */}
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.4 }}
              className="text-lg md:text-xl lg:text-2xl dark:text-gray-300 text-gray-700 leading-relaxed"
            >
              De la estrategia a un MVP funcional y auditable,{' '}
              <span className="text-emerald font-semibold">con inteligencia artificial</span>.
            </motion.p>

            {/* Tagline Section con mejor diseño */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.5 }}
              className="py-6 space-y-4"
            >
              <p className="text-xl md:text-2xl font-bold dark:text-white text-[#0A0A0A] italic">
                Materializing visions.
              </p>
              <div className="space-y-3">
                {[
                  { icon: '⚡️', text: 'AI-Driven MVP Delivery in 14 Days', delay: 0.6 },
                  { icon: '🏦', text: 'Bank-Grade Quality & Performance', delay: 0.7 },
                  { icon: '📦', text: 'End-to-End Engineering', delay: 0.8 }
                ].map((item, index) => (
                  <motion.div
                    key={index}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.4, delay: item.delay }}
                    className="flex items-center gap-3 text-base md:text-lg dark:text-gray-300 text-gray-700"
                  >
                    <span className="text-2xl">{item.icon}</span>
                    <span className="font-medium">{item.text}</span>
                  </motion.div>
                ))}
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.6 }}
              className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start items-center mt-8"
            >
              <Button size="lg" className="bg-emerald hover:bg-emerald/90 text-white">
                Agenda una Sesión Estratégica
              </Button>
              <Button
                size="lg"
                variant="outline"
                className="border-electric text-electric hover:bg-electric/10 dark:border-electric dark:text-electric"
              >
                Ver Casos de Éxito
              </Button>
            </motion.div>
          </motion.div>
        </div>
      </div>
      
    </section>
  );
}

