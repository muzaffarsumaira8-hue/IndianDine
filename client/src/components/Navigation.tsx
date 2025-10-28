import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Menu, X, Phone } from "lucide-react";

export default function Navigation() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
      setIsMobileMenuOpen(false);
    }
  };

  return (
    <>
      <nav
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
          isScrolled ? "bg-background/95 backdrop-blur-md shadow-md" : "bg-transparent"
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 md:px-6">
          <div className="flex items-center justify-between h-16 md:h-20">
            <div className="flex items-center gap-2">
              <h1 className="font-serif text-2xl md:text-3xl font-bold text-primary">
                Spice of India
              </h1>
            </div>

            <div className="hidden md:flex items-center gap-8">
              <button
                onClick={() => scrollToSection("about")}
                className="text-foreground hover:text-primary transition-colors"
                data-testid="link-about"
              >
                About
              </button>
              <button
                onClick={() => scrollToSection("menu")}
                className="text-foreground hover:text-primary transition-colors"
                data-testid="link-menu"
              >
                Menu
              </button>
              <button
                onClick={() => scrollToSection("gallery")}
                className="text-foreground hover:text-primary transition-colors"
                data-testid="link-gallery"
              >
                Gallery
              </button>
              <button
                onClick={() => scrollToSection("contact")}
                className="text-foreground hover:text-primary transition-colors"
                data-testid="link-contact"
              >
                Contact
              </button>
            </div>

            <div className="hidden md:flex items-center gap-4">
              <a href="tel:+15551234567" className="flex items-center gap-2 text-sm text-muted-foreground hover:text-primary transition-colors">
                <Phone className="w-4 h-4" />
                <span>(555) 123-4567</span>
              </a>
              <Button onClick={() => scrollToSection("contact")} data-testid="button-order-now">
                Order Now
              </Button>
            </div>

            <button
              className="md:hidden"
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              data-testid="button-mobile-menu"
            >
              {isMobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </nav>

      {isMobileMenuOpen && (
        <div className="fixed inset-0 z-40 bg-background md:hidden pt-16">
          <div className="flex flex-col items-center justify-center gap-8 p-8">
            <button
              onClick={() => scrollToSection("about")}
              className="text-2xl text-foreground hover:text-primary transition-colors"
              data-testid="link-mobile-about"
            >
              About
            </button>
            <button
              onClick={() => scrollToSection("menu")}
              className="text-2xl text-foreground hover:text-primary transition-colors"
              data-testid="link-mobile-menu"
            >
              Menu
            </button>
            <button
              onClick={() => scrollToSection("gallery")}
              className="text-2xl text-foreground hover:text-primary transition-colors"
              data-testid="link-mobile-gallery"
            >
              Gallery
            </button>
            <button
              onClick={() => scrollToSection("contact")}
              className="text-2xl text-foreground hover:text-primary transition-colors"
              data-testid="link-mobile-contact"
            >
              Contact
            </button>
            <a href="tel:+15551234567" className="flex items-center gap-2 text-xl text-muted-foreground">
              <Phone className="w-5 h-5" />
              <span>(555) 123-4567</span>
            </a>
            <Button size="lg" onClick={() => scrollToSection("contact")} data-testid="button-mobile-order">
              Order Now
            </Button>
          </div>
        </div>
      )}
    </>
  );
}
