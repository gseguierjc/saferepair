import { Phone, MessageCircle, Facebook } from "lucide-react";
import { Button } from "@/components/ui/button";
import backgroundImage from "@/assets/fondo.jpg";
import logo from "@/assets/logo_3.png";

// TikTok Icon Component
const TikTokIcon = ({ className }: { className?: string }) => (
  <svg className={className} viewBox="0 0 24 24" fill="currentColor" xmlns="http://www.w3.org/2000/svg">
    <path d="M19.59 6.69a4.83 4.83 0 0 1-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 0 1-5.2 1.74a2.89 2.89 0 0 1 2.31-4.64a2.93 2.93 0 0 1 .88.13V9.4a6.84 6.84 0 0 0-1-.05A6.33 6.33 0 0 0 5 20.1a6.34 6.34 0 0 0 10.86-4.43v-7a8.16 8.16 0 0 0 4.77 1.52v-3.4a4.85 4.85 0 0 1-1-.1z"/>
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
    <div 
      className="relative bg-cover bg-center text-white flex items-center justify-center min-h-screen py-20 px-4 sm:px-6 lg:px-8 overflow-x-hidden"
      style={{ backgroundImage: `url(${backgroundImage})` }}
    >
      <div className="absolute inset-0 bg-blue-950/40 backdrop-blur-sm"></div>
      
      <div className="container mx-auto relative z-10 lg:pl-64">
        <div className="flex flex-col lg:grid lg:grid-cols-2 gap-8 items-center">
          
          {/* Text Content */}
          <div className="text-center lg:text-left">
            <div className="inline-block mb-4 px-5 py-2 bg-yellow-500/90 rounded-md">
              <span className="text-black font-bold text-base">+10 Años de Experiencia</span>
            </div>
            
            <h1 className="text-5xl sm:text-6xl lg:text-8xl font-extrabold leading-tight text-white tracking-tighter">
              Reparaciones seguras
            </h1>
            <p className="text-3xl lg:text-4xl mt-3 font-semibold text-gray-200">
              Especialistas en Línea Blanca
            </p>

            <div className="mt-8 text-lg text-gray-200 space-y-3 max-w-lg mx-auto">
              <p>
                Reparación y mantenimiento de lavadoras, secadoras, cocinas, hornos y microondas. Venta de repuestos originales.
              </p>
              <ul className="space-y-1 font-medium text-gray-100">
                <li><span className="text-yellow-400 mr-2">•</span>Lavadoras <span className="text-yellow-400 mx-2">•</span> Secadoras</li>
                <li><span className="text-yellow-400 mr-2">•</span>Refrigeradoras <span className="text-yellow-400 mx-2">•</span> Cocinas</li>
                <li><span className="text-yellow-400 mr-2">•</span>Microondas y más</li>
              </ul>
            </div>
          </div>

          {/* Logo */}
          <div className="flex justify-center items-center mt-8 lg:mt-0">
            <img src={logo} alt="Safe Repairs Logo" className="w-64 h-64 md:w-72 md:h-72 lg:w-[400px] lg:h-[400px]"/>
          </div>
        </div>

        {/* Bottom Section */}
        <div className="mt-16 text-center">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 max-w-4xl mx-auto mb-10">
            <Button 
              size="lg"
              className="bg-yellow-500 text-black hover:bg-yellow-400 font-bold text-lg py-6 group w-full rounded-xl shadow-lg transition-transform hover:scale-105"
              onClick={() => handleWhatsApp("991703303")}
            >
              <MessageCircle className="mr-2 h-5 w-5" />
              WhatsApp
            </Button>
            
            <Button 
              size="lg"
              className="bg-yellow-500 text-black hover:bg-yellow-400 font-bold text-lg py-6 group w-full rounded-xl shadow-lg transition-transform hover:scale-105"
              onClick={() => window.location.href = "tel:991703303"}
            >
              <Phone className="mr-2 h-5 w-5" />
              Llamar
            </Button>

            <Button 
              size="lg"
              className="bg-yellow-500 text-black hover:bg-yellow-400 font-bold text-lg py-6 group w-full rounded-xl shadow-lg transition-transform hover:scale-105"
              onClick={handleFacebook}
            >
              <Facebook className="mr-2 h-5 w-5" />
              Facebook
            </Button>

            <Button 
              size="lg"
              className="bg-yellow-500 text-black hover:bg-yellow-400 font-bold text-lg py-6 group w-full rounded-xl shadow-lg transition-transform hover:scale-105"
              onClick={handleTikTok}
            >
              <TikTokIcon className="mr-2 h-5 w-5" />
              TikTok
            </Button>
          </div>

          <div className="flex flex-wrap justify-center items-center gap-x-10 gap-y-2 text-lg font-semibold tracking-wide">
            <div className="flex items-center gap-3">
              <span className="w-3.5 h-3.5 rounded-full bg-yellow-500"></span>
              <span>Servicio Inmediato</span>
            </div>
            <div className="flex items-center gap-3">
              <span className="w-3.5 h-3.5 rounded-full bg-yellow-500"></span>
              <span>Servicio a Domicilio</span>
            </div>
            <div className="flex items-center gap-3">
              <span className="w-3.5 h-3.5 rounded-full bg-yellow-500"></span>
              <span>Todas las Marcas</span>
            </div>
            <div className="flex items-center gap-3">
              <span className="w-3.5 h-3.5 rounded-full bg-yellow-500"></span>
              <span>Garantía Asegurada</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Hero;
