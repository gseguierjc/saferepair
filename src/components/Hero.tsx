import { Phone, MessageCircle, Facebook } from "lucide-react";
import { Button } from "@/components/ui/button";
import bannerImage from "@/assets/safe-repairs-banner.jpeg";

// TikTok Icon Component
const TikTokIcon = ({ className }: { className?: string }) => (
  <svg className={className} viewBox="0 0 24 24" fill="currentColor" xmlns="http://www.w3.org/2000/svg">
    <path d="M19.59 6.69a4.83 4.83 0 0 1-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 0 1-5.2 1.74 2.89 2.89 0 0 1 2.31-4.64 2.93 2.93 0 0 1 .88.13V9.4a6.84 6.84 0 0 0-1-.05A6.33 6.33 0 0 0 5 20.1a6.34 6.34 0 0 0 10.86-4.43v-7a8.16 8.16 0 0 0 4.77 1.52v-3.4a4.85 4.85 0 0 1-1-.1z"/>
  </svg>
);

const Hero = () => {
  const handleWhatsApp = (number: string) => {
    window.open(`https://wa.me/51${number}`, "_blank");
  };

  const handleFacebook = () => {
    window.open("https://www.facebook.com/saferepairsperu/", "_blank");
  };

  const handleTikTok = () => {
    window.open("https://www.tiktok.com/@safa_repairs_lavadora?_t=ZS-90m57T0BUcD&_r=1", "_blank");
  };

  return (
    <section className="relative min-h-[90vh] flex items-center justify-center overflow-hidden bg-gradient-primary">
      <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNjAiIGhlaWdodD0iNjAiIHZpZXdCb3g9IjAgMCA2MCA2MCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48ZyBmaWxsPSJub25lIiBmaWxsLXJ1bGU9ImV2ZW5vZGQiPjxnIGZpbGw9IiNmZmYiIGZpbGwtb3BhY2l0eT0iMC4wNSI+PHBhdGggZD0iTTM2IDE4YzMuMzE0IDAgNi0yLjY4NiA2LTZzLTIuNjg2LTYtNi02LTYgMi42ODYtNiA2IDIuNjg2IDYgNiA2em0wIDEyYzMuMzE0IDAgNi0yLjY4NiA2LTZzLTIuNjg2LTYtNi02LTYgMi42ODYtNiA2IDIuNjg2IDYgNiA2em0wIDEyYzMuMzE0IDAgNi0yLjY4NiA2LTZzLTIuNjg2LTYtNi02LTYgMi42ODYtNiA2IDIuNjg2IDYgNiA2ek0xMiAxOGMzLjMxNCAwIDYtMi42ODYgNi02cy0yLjY4Ni02LTYtNi02IDIuNjg2LTYgNiAyLjY4NiA2IDYgNnptMCAxMmMzLjMxNCAwIDYtMi42ODYgNi02cy0yLjY4Ni02LTYtNi02IDIuNjg2LTYgNiAyLjY4NiA2IDYgNnptMCAxMmMzLjMxNCAwIDYtMi42ODYgNi02cy0yLjY4Ni02LTYtNi02IDIuNjg2LTYgNiAyLjY4NiA2IDYgNnoiLz48L2c+PC9nPjwvc3ZnPg==')] opacity-10" />
      
      <div className="container mx-auto px-4 relative z-10">
        <div className="grid lg:grid-cols-2 gap-8 lg:gap-12 items-center">
          <div className="text-primary-foreground animate-fade-in order-2 lg:order-1">
            <div className="inline-block mb-4 px-4 py-2 bg-accent/20 backdrop-blur-sm rounded-full">
              <span className="text-accent font-semibold">+10 Años de Experiencia</span>
            </div>
            
            <h1 className="text-4xl sm:text-5xl lg:text-7xl font-bold mb-6 leading-tight">
              Safe Repairs
            </h1>
            
            <p className="text-xl sm:text-2xl lg:text-3xl mb-4 text-primary-foreground/90 font-semibold">
              Especialistas en Línea Blanca
            </p>
            
            <p className="text-base sm:text-lg lg:text-xl mb-8 text-primary-foreground/80 leading-relaxed">
              Reparación y mantenimiento de lavadoras, secadoras, cocinas, hornos y microondas de todas las marcas. 
              Venta de repuestos originales.
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 mb-8">
              <Button 
                size="lg"
                className="bg-accent text-accent-foreground hover:bg-accent/90 shadow-glow font-semibold text-base sm:text-lg group w-full"
                onClick={() => handleWhatsApp("991266983")}
              >
                <MessageCircle className="mr-2 h-5 w-5 group-hover:scale-110 transition-transform" />
                WhatsApp
              </Button>
              
              <Button 
                size="lg"
                className="bg-accent text-accent-foreground hover:bg-accent/90 shadow-glow font-semibold text-base sm:text-lg group w-full"
                onClick={() => window.location.href = "tel:+51991266983"}
              >
                <Phone className="mr-2 h-5 w-5 group-hover:scale-110 transition-transform" />
                Llamar
              </Button>

              <Button 
                size="lg"
                className="bg-accent text-accent-foreground hover:bg-accent/90 shadow-glow font-semibold text-base sm:text-lg group w-full"
                onClick={handleFacebook}
              >
                <Facebook className="mr-2 h-5 w-5 group-hover:scale-110 transition-transform" />
                Facebook
              </Button>

              <Button 
                size="lg"
                className="bg-accent text-accent-foreground hover:bg-accent/90 shadow-glow font-semibold text-base sm:text-lg group w-full"
                onClick={handleTikTok}
              >
                <TikTokIcon className="mr-2 h-5 w-5 group-hover:scale-110 transition-transform" />
                TikTok
              </Button>
            </div>

            <div className="flex flex-wrap gap-6 text-sm text-primary-foreground/70">
              <div className="flex items-center gap-2">
                <div className="w-2 h-2 rounded-full bg-accent animate-pulse" />
                <span>Servicio Inmediato</span>
              </div>
              <div className="flex items-center gap-2">
                <div className="w-2 h-2 rounded-full bg-accent animate-pulse" />
                <span>Todas las Marcas</span>
              </div>
              <div className="flex items-center gap-2">
                <div className="w-2 h-2 rounded-full bg-accent animate-pulse" />
                <span>Garantía Asegurada</span>
              </div>
            </div>
          </div>

          <div className="relative animate-fade-in order-1 lg:order-2">
            <div className="relative rounded-2xl overflow-hidden shadow-2xl">
              <img 
                src={bannerImage} 
                alt="Safe Repairs - Técnicos especializados en reparación de línea blanca"
                className="w-full h-auto"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-primary/30 to-transparent" />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;