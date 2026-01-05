import { Phone, Mail, MapPin, Facebook } from "lucide-react";

const Footer = () => {
  return (
    <footer className="bg-primary text-primary-foreground py-12">
      <div className="container mx-auto px-4">
        <div className="grid md:grid-cols-3 gap-8">
          <div>
            <h3 className="text-2xl font-bold mb-4">Safe Repairs</h3>
            <p className="text-primary-foreground/80 mb-4">
              Especialistas en reparación y mantenimiento de línea blanca con más de 10 años de experiencia en Lima.
            </p>
          </div>

          <div>
            <h4 className="font-bold text-lg mb-4">Contacto</h4>
            <div className="space-y-3 text-primary-foreground/80">
              <div className="flex items-start gap-2">
                <Phone className="w-5 h-5 flex-shrink-0 mt-0.5" />
                <div>
                  <a href="tel:991703303" className="hover:text-accent transition-colors">
                    991 703 303
                  </a>
                  <br />
                  <a href="tel:946801418" className="hover:text-accent transition-colors">
                    946 801 418
                  </a>
                </div>
              </div>
              <div className="flex items-start gap-2">
                <Mail className="w-5 h-5 flex-shrink-0 mt-0.5" />
                <a href="mailto:reparaciones.seguras.2013@gmail.com" className="hover:text-accent transition-colors">
                  reparaciones.seguras.2013@gmail.com
                </a>
              </div>
              <div className="flex items-start gap-2">
                <MapPin className="w-5 h-5 flex-shrink-0 mt-0.5" />
                <span>Jr. Santa Beatriz 418, Urb. José Carlos Mariátegui, Villa María del Triunfo</span>
              </div>
            </div>
          </div>

          <div>
            <h4 className="font-bold text-lg mb-4">Síguenos</h4>
            <a
              href="https://www.facebook.com/saferepairsperu/?viewas=100000686899395"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-4 py-2 bg-primary-foreground/10 hover:bg-primary-foreground/20 rounded-lg transition-colors"
            >
              <Facebook className="w-5 h-5" />
              <span>SAFE REPAIRS</span>
            </a>
            <p className="text-sm text-primary-foreground/60 mt-4">
              Especialista en Línea Blanca
            </p>
          </div>
        </div>

        <div className="border-t border-primary-foreground/20 mt-8 pt-8 text-center text-primary-foreground/60">
          <p>&copy; {new Date().getFullYear()} Safe Repairs. Todos los derechos reservados.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;