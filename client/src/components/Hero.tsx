import { Button } from "@/components/ui/button";
import { ChevronDown } from "lucide-react";
import heroImage from "@assets/generated_images/Indian_feast_spread_overhead_9c455f80.png";

export default function Hero() {
  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
      <div
        className="absolute inset-0 bg-cover bg-center"
        style={{ backgroundImage: `url(${heroImage})` }}
      />
      <div className="absolute inset-0 bg-gradient-to-b from-black/60 via-black/50 to-black/70" />

      <div className="relative z-10 max-w-4xl mx-auto px-4 md:px-6 text-center text-white">
        <h1 className="font-serif text-5xl md:text-6xl lg:text-7xl font-bold mb-6" data-testid="text-hero-title">
          Authentic Indian Cuisine
        </h1>
        <p className="text-lg md:text-xl lg:text-2xl mb-8 md:mb-12 text-white/90 leading-relaxed max-w-2xl mx-auto">
          Experience the rich flavors and aromatic spices of traditional Indian cooking,
          crafted with passion and served with warmth
        </p>
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
          <Button
            size="lg"
            className="px-8 md:px-10 py-3 md:py-4 text-base md:text-lg rounded-full"
            onClick={() => scrollToSection("menu")}
            data-testid="button-view-menu"
          >
            View Menu
          </Button>
          <Button
            size="lg"
            variant="outline"
            className="px-8 md:px-10 py-3 md:py-4 text-base md:text-lg rounded-full bg-white/10 backdrop-blur-md border-white/30 text-white hover:bg-white/20"
            onClick={() => scrollToSection("contact")}
            data-testid="button-reserve-table"
          >
            Reserve Table
          </Button>
        </div>
      </div>

      <button
        onClick={() => scrollToSection("about")}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 animate-bounce text-white"
        data-testid="button-scroll-down"
      >
        <ChevronDown className="w-8 h-8" />
      </button>
    </section>
  );
}
