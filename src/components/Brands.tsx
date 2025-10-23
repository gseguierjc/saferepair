import { Card } from "@/components/ui/card";

const brands = [
  "LG", "Samsung", "Whirlpool", "Electrolux", "Mabe", "GE",
  "Bosch", "Frigidaire", "Maytag", "Daewoo", "Indurama", "Miray"
];

const Brands = () => {
  return (
    <section className="py-20 bg-muted/30">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16 animate-fade-in">
          <h2 className="text-4xl lg:text-5xl font-bold mb-4 text-foreground">
            Marcas que Reparamos
          </h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Trabajamos con todas las marcas reconocidas, tanto nacionales como americanas
          </p>
        </div>

        <Card className="p-8 shadow-card">
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-6 gap-6">
            {brands.map((brand, index) => (
              <div
                key={index}
                className="flex items-center justify-center p-6 rounded-xl bg-background hover:bg-primary/5 transition-colors duration-300 border-2 border-border hover:border-primary/20 animate-fade-in group"
                style={{ animationDelay: `${index * 50}ms` }}
              >
                <span className="text-lg font-bold text-foreground/80 group-hover:text-primary transition-colors">
                  {brand}
                </span>
              </div>
            ))}
          </div>

          <div className="mt-8 text-center">
            <p className="text-muted-foreground font-medium">
              ...y muchas más marcas. ¡Consulta por tu marca específica!
            </p>
          </div>
        </Card>
      </div>
    </section>
  );
};

export default Brands;