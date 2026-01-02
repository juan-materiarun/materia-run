"use client";

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Zap, Brain, Shield } from "lucide-react";
import { motion } from "framer-motion";

const features = [
  {
    icon: Zap,
    title: "Velocidad sin Precedentes",
    description: "MVPs de grado bancario en solo 14 días. Validación y despliegue que supera las expectativas.",
  },
  {
    icon: Brain,
    title: "Inteligencia Robusta",
    description: "Arquitecturas de IA customizadas, no 'wrappers'. Optimizamos tu stack con motores propios.",
  },
  {
    icon: Shield,
    title: "Calidad Auditada",
    description: "Cada línea de código validada. Infraestructura QA automatizada con estándares de producción.",
  },
];

export function DifferenceSection() {
  return (
    <section className="py-24 px-4 relative -mt-32 dark:bg-gradient-to-b dark:from-[#0A0A0A]/0 dark:via-background dark:to-background bg-gradient-to-b from-white/0 via-white to-white">
      <div className="max-w-7xl mx-auto">
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-4xl font-bold text-center mb-16"
        >
          No somos una agencia. Somos tu unidad de despliegue.
        </motion.h2>

        <div className="grid md:grid-cols-3 gap-8">
          {features.map((feature, index) => {
            const Icon = feature.icon;
            return (
              <motion.div
                key={feature.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
              >
                <Card className="h-full hover:border-emerald/50 transition-colors group">
                  <CardHeader>
                    <div className="w-12 h-12 rounded-lg bg-emerald/10 flex items-center justify-center mb-4 group-hover:bg-emerald/20 transition-colors">
                      <Icon className="w-6 h-6 text-emerald" />
                    </div>
                    <CardTitle>{feature.title}</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <CardDescription className="text-base">
                      {feature.description}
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

