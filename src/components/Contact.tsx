import { Phone, Mail, MapPin, MessageCircle, Facebook } from "lucide-react";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";

const Contact = () => {
  const handleWhatsApp = (number: string) => {
    window.open(`https://wa.me/51${number}`, "_blank");
  };

  const handleFacebook = () => {
    window.open("https://www.facebook.com/saferepairsperu/?viewas=100000686899395", "_blank");
  };

  return (
    <section id="contacto" className="py-20 bg-gradient-primary relative overflow-hidden">
      <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNjAiIGhlaWdodD0iNjAiIHZpZXdCb3g9IjAgMCA2MCA2MCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48ZyBmaWxsPSJub25lIiBmaWxsLXJ1bGU9ImV2ZW5vZGQiPjxnIGZpbGw9IiNmZmYiIGZpbGwtb3BhY2l0eT0iMC4wNSI+PHBhdGggZD0iTTM2IDE4YzMuMzE0IDAgNi0yLjY4NiA2LTZzLTIuNjg2LTYtNi02LTYgMi42ODYtNiA2IDIuNjg2IDYgNiA2em0wIDEyYzMuMzE0IDAgNi0yLjY4NiA2LTZzLTIuNjg2LTYtNi02LTYgMi42ODYtNiA2IDIuNjg2IDYgNiA2em0wIDEyYzMuMzE0IDAgNi0yLjY4NiA2LTZzLTIuNjg2LTYtNi02LTYgMi42ODYtNiA2IDIuNjg2IDYgNiA2ek0xMiAxOGMzLjMxNCAwIDYtMi42ODYgNi02cy0yLjY4Ni02LTYtNi02IDIuNjg2LTYgNiAyLjY4NiA2IDYgNnptMCAxMmMzLjMxNCAwIDYtMi42ODYgNi02cy0yLjY4Ni02LTYtNi02IDIuNjg2LTYgNiAyLjY4NiA2IDYgNnptMCAxMmMzLjMxNCAwIDYtMi42ODYgNi02cy0yLjY4Ni02LTYtNi02IDIuNjg2LTYgNiAyLjY4NiA2IDYgNnoiLz48L2c+PC9nPjwvc3ZnPg==')] opacity-10" />
      
      <div className="container mx-auto px-4 relative z-10">
        <div className="text-center mb-16 animate-fade-in">
          <h2 className="text-4xl lg:text-5xl font-bold mb-4 text-primary-foreground">
            Contáctanos
          </h2>
          <p className="text-xl text-primary-foreground/80 max-w-2xl mx-auto">
            Estamos listos para atender tu emergencia las 24 horas
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 max-w-6xl mx-auto">
          <Card className="p-6 hover:shadow-card transition-all duration-300 hover:-translate-y-1 animate-fade-in bg-background/95 backdrop-blur-sm">
            <div className="w-12 h-12 rounded-xl bg-gradient-accent flex items-center justify-center mb-4">
              <Phone className="w-6 h-6 text-accent-foreground" />
            </div>
            <h3 className="font-bold text-lg mb-2 text-foreground">Teléfonos</h3>
            <div className="space-y-2">
              <a href="tel:991703303" className="block text-foreground/70 hover:text-primary transition-colors">
                991 703 303
              </a>
              <a href="tel:946801418" className="block text-foreground/70 hover:text-primary transition-colors">
                946 801 418
              </a>
            </div>
          </Card>

          <Card className="p-6 hover:shadow-card transition-all duration-300 hover:-translate-y-1 animate-fade-in bg-background/95 backdrop-blur-sm" style={{ animationDelay: "100ms" }}>
            <div className="w-12 h-12 rounded-xl bg-gradient-accent flex items-center justify-center mb-4">
              <MessageCircle className="w-6 h-6 text-accent-foreground" />
            </div>
            <h3 className="font-bold text-lg mb-2 text-foreground">WhatsApp</h3>
            <div className="space-y-2">
              <button 
                onClick={() => handleWhatsApp("991703303")}
                className="block text-foreground/70 hover:text-primary transition-colors text-left"
              >
                991 703 303
              </button>
              <button 
                onClick={() => handleWhatsApp("946801418")}
                className="block text-foreground/70 hover:text-primary transition-colors text-left"
              >
                946 801 418
              </button>
            </div>
          </Card>

          <Card className="p-6 hover:shadow-card transition-all duration-300 hover:-translate-y-1 animate-fade-in bg-background/95 backdrop-blur-sm" style={{ animationDelay: "200ms" }}>
            <div className="w-12 h-12 rounded-xl bg-gradient-accent flex items-center justify-center mb-4">
              <Mail className="w-6 h-6 text-accent-foreground" />
            </div>
            <h3 className="font-bold text-lg mb-2 text-foreground">Email</h3>
            <a 
              href="mailto:reparaciones.seguras.2013@gmail.com" 
              className="text-foreground/70 hover:text-primary transition-colors break-all"
            >
              reparaciones.seguras.2013@gmail.com
            </a>
          </Card>

          <Card className="p-6 hover:shadow-card transition-all duration-300 hover:-translate-y-1 animate-fade-in bg-background/95 backdrop-blur-sm" style={{ animationDelay: "300ms" }}>
            <div className="w-12 h-12 rounded-xl bg-gradient-accent flex items-center justify-center mb-4">
              <MapPin className="w-6 h-6 text-accent-foreground" />
            </div>
            <h3 className="font-bold text-lg mb-2 text-foreground">Dirección</h3>
            <p className="text-foreground/70">
              Jr. Santa Beatriz 418<br />
              Urb. José Carlos Mariátegui<br />
              Villa María del Triunfo
            </p>
          </Card>
        </div>

        <div className="mt-12 text-center">
          <Button
            size="lg"
            className="bg-accent text-accent-foreground hover:bg-accent/90 shadow-glow font-semibold group"
            onClick={handleFacebook}
          >
            <Facebook className="mr-2 h-5 w-5 group-hover:scale-110 transition-transform" />
            Síguenos en Facebook
          </Button>
          <p className="mt-4 text-primary-foreground/70 font-medium">
            SAFE REPAIRS - ESPECIALISTA EN LÍNEA BLANCA
          </p>
        </div>
      </div>
    </section>
  );
};

export default Contact;