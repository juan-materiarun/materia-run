"use client";

import { motion } from "framer-motion";

export function CaseStudySection() {
  return (
    <section className="py-24 px-4 bg-background">
      <div className="max-w-5xl mx-auto text-center">
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-4xl font-bold mb-12"
        >
          Confían en Materia.run para escalar su visión.
        </motion.h2>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="mb-8"
        >
          <img
            src="/beatacora-logo.png"
            alt="Beatacora Logo"
            className="h-16 mx-auto mb-8 opacity-80"
            onError={(e) => {
              // Fallback if image doesn't exist
              e.currentTarget.style.display = "none";
            }}
          />
        </motion.div>

        <motion.blockquote
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="text-lg text-muted-foreground mt-4 max-w-3xl mx-auto italic mb-6"
        >
          "Materia.run no solo entregó nuestro MVP en tiempo récord, sino que elevó nuestro estándar de calidad. Su enfoque en IA nos dio una ventaja competitiva en el mercado de la música de Latam."
          <footer className="mt-4 text-sm not-italic">
            — Equipo de Beatacora
          </footer>
        </motion.blockquote>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="mt-2 text-center text-sm text-muted-foreground max-w-2xl mx-auto"
        >
          Para Beatacora, una red social y marketplace de beats líder en LATAM, implementamos un sistema de moderación de contenido basado en IA y optimizamos su pipeline de despliegue.
        </motion.p>
      </div>
    </section>
  );
}

