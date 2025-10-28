import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Leaf, Milk, Wheat, Download } from "lucide-react";

const categories = [
  {
    id: "mains",
    name: "Főételek (Main Dishes)",
    items: [
      { name: "Aloo Gobi", description: "Potato and cauliflower curry", price: "1 800 Ft", dietary: ["vegetarian", "vegan"] },
      { name: "Daal", description: "Spiced lentils", price: "1 800 Ft", dietary: ["vegetarian", "vegan"] },
      { name: "Chicken Tikka Masala", description: "Marinated chicken in creamy spiced sauce", price: "2 500 Ft", dietary: [] },
      { name: "Chicken Curry", description: "Traditional chicken curry", price: "2 500 Ft", dietary: [] },
      { name: "Chicken Biryani", description: "Basmati rice flavored with chicken and spices", price: "2 700 Ft", dietary: [] },
      { name: "Chapli Kebab", description: "Traditional spiced meat patty", price: "1 500 Ft", dietary: [] },
    ],
  },
  {
    id: "snacks",
    name: "Snack",
    items: [
      { name: "Csirke Croc", description: "Crispy spiced chicken bites", price: "1 200 Ft", dietary: [] },
      { name: "Burger", description: "Chicken-based burger", price: "1 500 Ft", dietary: [] },
      { name: "Krumpli", description: "French fries", price: "500 Ft", dietary: ["vegetarian", "vegan"] },
    ],
  },
  {
    id: "sides",
    name: "Köret (Sides)",
    items: [
      { name: "Rizs", description: "Steamed rice", price: "500 Ft", dietary: ["vegetarian", "vegan", "gluten-free"] },
      { name: "Naan", description: "Traditional flatbread", price: "500 Ft", dietary: ["vegetarian"] },
    ],
  },
  {
    id: "deals",
    name: "Deals",
    items: [
      { name: "Thali", description: "Naan + Chicken Tikka Masala + Salad", price: "3 000 Ft", dietary: [] },
      { name: "Snacky Tray", description: "Croc chicken + Potatoes + Burger + Sauce", price: "2 500 Ft", dietary: [] },
    ],
  },
  {
    id: "sauces",
    name: "Szószok (Sauces)",
    items: [
      { name: "Piros chili szósz", description: "Red chili sauce", price: "300 Ft", dietary: ["vegetarian", "vegan"] },
      { name: "Zöld chili szósz", description: "Green chili sauce", price: "300 Ft", dietary: ["vegetarian", "vegan"] },
      { name: "Majonéz", description: "Mayonnaise", price: "300 Ft", dietary: ["vegetarian"] },
      { name: "Ketchup", description: "Ketchup", price: "300 Ft", dietary: ["vegetarian", "vegan"] },
    ],
  },
  {
    id: "desserts",
    name: "Desszertek (Desserts)",
    items: [
      { name: "Gulab Jamun", description: "Sweet milk balls in flavored syrup", price: "800 Ft", dietary: ["vegetarian"] },
      { name: "Kheer", description: "Indian rice pudding", price: "800 Ft", dietary: ["vegetarian", "gluten-free"] },
    ],
  },
  {
    id: "beverages",
    name: "Italok (Beverages)",
    items: [
      { name: "Lassi", description: "Indian yogurt drink", price: "800 Ft", dietary: ["vegetarian", "gluten-free"] },
      { name: "Chai", description: "Indian tea", price: "800 Ft", dietary: ["vegetarian"] },
      { name: "Fanta", description: "Orange soda", price: "500 Ft", dietary: ["vegan"] },
      { name: "Sprite", description: "Lemon-lime soda", price: "500 Ft", dietary: ["vegan"] },
      { name: "Pepsi", description: "Cola", price: "500 Ft", dietary: ["vegan"] },
    ],
  },
];

export default function Menu() {
  const [activeCategory, setActiveCategory] = useState("mains");

  const getDietaryIcon = (type: string) => {
    switch (type) {
      case "vegetarian":
        return <Leaf className="w-4 h-4 text-green-600" />;
      case "vegan":
        return <Leaf className="w-4 h-4 text-green-700" />;
      case "gluten-free":
        return <Wheat className="w-4 h-4 text-amber-600" />;
      default:
        return null;
    }
  };

  return (
    <section id="menu" className="py-16 md:py-24 lg:py-32 bg-background">
      <div className="max-w-7xl mx-auto px-4 md:px-6">
        <div className="text-center mb-12">
          <h2 className="font-serif text-3xl md:text-4xl lg:text-5xl font-bold mb-4 text-foreground" data-testid="text-menu-title">
            Our Menu
          </h2>
          <p className="text-base md:text-lg text-muted-foreground max-w-2xl mx-auto mb-6">
            Explore our carefully crafted selection of traditional Indian dishes
          </p>
          <div className="flex flex-wrap justify-center gap-3 mb-8">
            {categories.map((category) => (
              <Button
                key={category.id}
                variant={activeCategory === category.id ? "default" : "outline"}
                onClick={() => setActiveCategory(category.id)}
                data-testid={`button-category-${category.id}`}
              >
                {category.name}
              </Button>
            ))}
          </div>
        </div>

        <div className="max-w-4xl mx-auto">
          {categories
            .filter((cat) => cat.id === activeCategory)
            .map((category) => (
              <div key={category.id} className="space-y-6">
                {category.items.map((item, index) => (
                  <div
                    key={index}
                    className="border-b border-border pb-6 last:border-b-0"
                    data-testid={`menu-item-${index}`}
                  >
                    <div className="flex items-start justify-between gap-4">
                      <div className="flex-1">
                        <div className="flex items-center gap-2 mb-2">
                          <h3 className="font-serif text-xl md:text-2xl font-semibold text-foreground">
                            {item.name}
                          </h3>
                          {item.dietary.length > 0 && (
                            <div className="flex gap-1">
                              {item.dietary.map((diet) => (
                                <span key={diet} title={diet}>
                                  {getDietaryIcon(diet)}
                                </span>
                              ))}
                            </div>
                          )}
                        </div>
                        <p className="text-sm md:text-base text-muted-foreground">
                          {item.description}
                        </p>
                      </div>
                      <div className="text-right">
                        <span className="text-lg md:text-xl font-semibold text-primary">
                          {item.price}
                        </span>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            ))}
        </div>

        <div className="text-center mt-12">
          <Button variant="outline" className="gap-2" data-testid="button-download-menu">
            <Download className="w-4 h-4" />
            Download Full Menu (PDF)
          </Button>
        </div>
      </div>
    </section>
  );
}
