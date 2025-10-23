import { Shield, Clock, Award, Wrench } from "lucide-react";
import { Card } from "@/components/ui/card";

const features = [
  {
    icon: Shield,
    title: "Garantía Asegurada",
    description: "Todos nuestros trabajos incluyen garantía por escrito para tu tranquilidad.",
  },
  {
    icon: Clock,
    title: "Servicio Rápido",
    description: "Atención inmediata y diagnóstico en el mismo día. Disponibles 24/7.",
  },
  {
    icon: Award,
    title: "+10 Años de Experiencia",
    description: "Técnicos certificados con más de una década reparando electrodomésticos.",
  },
  {
    icon: Wrench,
    title: "Repuestos Originales",
    description: "Trabajamos con repuestos originales de todas las marcas reconocidas.",
  },
];

const WhyChooseUs = () => {
  return (
    <section className="py-20 bg-background">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16 animate-fade-in">
          <h2 className="text-4xl lg:text-5xl font-bold mb-4 text-foreground">
            ¿Por Qué Elegirnos?
          </h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Somos expertos en reparación de línea blanca con el mejor servicio de Lima
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {features.map((feature, index) => (
            <Card
              key={index}
              className="p-8 text-center hover:shadow-card transition-all duration-300 hover:-translate-y-1 group animate-fade-in border-2"
              style={{ animationDelay: `${index * 100}ms` }}
            >
              <div className="w-16 h-16 rounded-2xl bg-gradient-accent mx-auto mb-6 flex items-center justify-center group-hover:scale-110 transition-transform">
                <feature.icon className="w-8 h-8 text-accent-foreground" />
              </div>
              <h3 className="text-xl font-bold mb-3 text-foreground">{feature.title}</h3>
              <p className="text-muted-foreground leading-relaxed">{feature.description}</p>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
};

export default WhyChooseUs;