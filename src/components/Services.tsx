import { Shirt, Wind, Flame, Microwave, CheckCircle2, Wrench } from "lucide-react";
import { Card } from "@/components/ui/card";

const services = [
  {
    icon: Shirt,
    title: "Lavadoras",
    description: "Domésticas e Industriales",
    features: ["Todas las marcas", "Reparación completa", "Mantenimiento preventivo"],
  },
  {
    icon: Wind,
    title: "Secadoras",
    description: "Domésticas e Industriales",
    features: ["Sistema de secado", "Cambio de partes", "Diagnóstico técnico"],
  },
  {
    icon: Flame,
    title: "Cocinas y Hornos",
    description: "Domésticas e Industriales",
    features: ["Sistema eléctrico", "Sistema a gas", "Hornos eléctricos"],
  },
  {
    icon: Microwave,
    title: "Microondas",
    description: "Todas las marcas",
    features: ["Reparación rápida", "Repuestos originales", "Garantía incluida"],
  },
  {
    icon: Wrench,
    title: "Refrigeradoras",
    description: "Domésticas e Industriales",
    features: ["Sistema de enfriamiento", "Termostatos", "Compresores"],
  },
  {
    icon: CheckCircle2,
    title: "Repuestos",
    description: "Venta de repuestos originales",
    features: ["Todas las marcas", "Entrega inmediata", "Garantía de calidad"],
  },
];

const Services = () => {
  return (
    <section id="servicios" className="py-20 bg-background">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16 animate-fade-in">
          <h2 className="text-4xl lg:text-5xl font-bold mb-4 text-foreground">
            Nuestros Servicios
          </h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Reparación y mantenimiento especializado para todos tus electrodomésticos
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service, index) => (
            <Card 
              key={index}
              className="p-8 hover:shadow-card transition-all duration-300 hover:-translate-y-1 group animate-fade-in border-2"
              style={{ animationDelay: `${index * 100}ms` }}
            >
              <div className="mb-6">
                <div className="w-16 h-16 rounded-2xl bg-gradient-primary flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
                  <service.icon className="w-8 h-8 text-primary-foreground" />
                </div>
                <h3 className="text-2xl font-bold mb-2 text-foreground">{service.title}</h3>
                <p className="text-muted-foreground font-medium">{service.description}</p>
              </div>

              <ul className="space-y-3">
                {service.features.map((feature, idx) => (
                  <li key={idx} className="flex items-start gap-3">
                    <CheckCircle2 className="w-5 h-5 text-accent flex-shrink-0 mt-0.5" />
                    <span className="text-foreground/80">{feature}</span>
                  </li>
                ))}
              </ul>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Services;