"use client";

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Code, Rocket } from "lucide-react";
import { motion } from "framer-motion";

const weeks = [
  {
    icon: Code,
    title: "Semana 1: Arquitectura e Ideación IA",
    description:
      "Definición de requisitos, diseño de arquitectura de IA, prototipado rápido y planificación de sprint.",
  },
  {
    icon: Rocket,
    title: "Semana 2: Desarrollo y Despliegue Robusto",
    description:
      "Construcción de features críticas, integración de modelos de IA, QA automatizado con Quartz y despliegue final.",
  },
];

export function MethodologySection() {
  return (
    <section className="py-24 px-4 bg-muted/30">
      <div className="max-w-7xl mx-auto">
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-4xl font-bold text-center mb-16"
        >
          Nuestro Proceso: Velocidad, Precisión, Impacto.
        </motion.h2>

        <div className="grid md:grid-cols-2 gap-8 relative">
          {/* Timeline connector */}
          <div className="hidden md:block absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-1 h-full bg-gradient-to-b from-emerald to-electric opacity-30" />
          
          {weeks.map((week, index) => {
            const Icon = week.icon;
            return (
              <motion.div
                key={week.title}
                initial={{ opacity: 0, x: index === 0 ? -20 : 20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.2 }}
              >
                <Card className="h-full hover:border-emerald/50 transition-colors">
                  <CardHeader>
                    <div className="w-12 h-12 rounded-lg bg-emerald/10 flex items-center justify-center mb-4">
                      <Icon className="w-6 h-6 text-emerald" />
                    </div>
                    <CardTitle>{week.title}</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <CardDescription className="text-base">
                      {week.description}
                    </CardDescription>
                  </CardContent>
                </Card>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

