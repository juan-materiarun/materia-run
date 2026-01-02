"use client";

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { motion } from "framer-motion";

const tools = [
  {
    title: "Quartz-AI: Auditoría de Infraestructura y Negocio",
    description:
      "Nuestro motor de QA automatizado detecta vulnerabilidades de seguridad, errores de rendimiento y oportunidades de impacto de negocio. Precisión de grado bancario.",
    buttonText: "Ver Demo de Quartz",
    href: "#", // Replace with actual Quartz URL
  },
  {
    title: "Huma-IO: Inteligencia Estratégica en Tiempo Real",
    description:
      "El cerebro que procesa datos de mercado, genera insights de ventas y personaliza mensajes para tu crecimiento.",
    buttonText: "Ver Demo de Huma",
    href: "#", // Replace with actual Huma URL
  },
];

export function ToolsSection() {
  return (
    <section className="py-24 px-4 bg-muted/30">
      <div className="max-w-7xl mx-auto">
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-4xl font-bold text-center mb-4"
        >
          Construimos la tecnología que tus proyectos necesitan.
        </motion.h2>
        
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="text-lg text-muted-foreground mt-2 text-center mb-12"
        >
          Desarrollamos motores propios para garantizar precisión y rendimiento.
        </motion.p>

        <div className="grid md:grid-cols-2 gap-8">
          {tools.map((tool, index) => (
            <motion.div
              key={tool.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
            >
              <Card className="h-full hover:border-emerald/50 transition-all group hover:shadow-lg">
                <CardHeader>
                  <CardTitle className="text-2xl">{tool.title}</CardTitle>
                </CardHeader>
                <CardContent>
                  <CardDescription className="text-base mb-6">
                    {tool.description}
                  </CardDescription>
                  <Button
                    variant="outline"
                    className="border-electric text-electric hover:bg-electric/10"
                    asChild
                  >
                    <a href={tool.href} target="_blank" rel="noopener noreferrer">
                      {tool.buttonText}
                    </a>
                  </Button>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

