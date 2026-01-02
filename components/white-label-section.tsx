"use client";

import { Button } from "@/components/ui/button";
import { motion } from "framer-motion";

export function WhiteLabelSection() {
  return (
    <section className="py-24 px-4 bg-background">
      <div className="max-w-4xl mx-auto text-center">
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-4xl font-bold mb-4"
        >
          Expande tu oferta. Impulsa tu negocio.
        </motion.h2>
        
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="text-lg text-muted-foreground mt-2 mb-6"
        >
          Ofrece soluciones de IA de Materia.run bajo tu propia marca a tus clientes.
        </motion.p>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="text-base text-muted-foreground mb-8 max-w-2xl mx-auto"
        >
          Ideal para agencias de desarrollo, consultoras y estudios de diseño que desean agregar un valor inigualable sin el costo ni el tiempo de desarrollo.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.3 }}
        >
          <Button
            variant="outline"
            size="lg"
            className="border-electric text-electric hover:bg-electric/10"
          >
            Explorar Oportunidades de Partner
          </Button>
        </motion.div>
      </div>
    </section>
  );
}

