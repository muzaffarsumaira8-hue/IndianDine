import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Leaf, Milk, Wheat, Download } from "lucide-react";

const categories = [
  {
    id: "appetizers",
    name: "Appetizers",
    items: [
      { name: "Vegetable Samosas", description: "Crispy pastries filled with spiced potatoes and peas", price: "$6.99", dietary: ["vegan"] },
      { name: "Chicken Tikka", description: "Marinated chicken pieces grilled in tandoor", price: "$9.99", dietary: [] },
      { name: "Paneer Pakora", description: "Cottage cheese fritters with mint chutney", price: "$7.99", dietary: ["vegetarian"] },
      { name: "Onion Bhaji", description: "Crispy onion fritters with tangy tamarind sauce", price: "$5.99", dietary: ["vegan"] },
    ],
  },
  {
    id: "mains",
    name: "Main Courses",
    items: [
      { name: "Butter Chicken", description: "Tender chicken in creamy tomato sauce", price: "$15.99", dietary: ["gluten-free"] },
      { name: "Lamb Rogan Josh", description: "Slow-cooked lamb in aromatic spice blend", price: "$17.99", dietary: ["gluten-free"] },
      { name: "Palak Paneer", description: "Cottage cheese in fresh spinach curry", price: "$13.99", dietary: ["vegetarian", "gluten-free"] },
      { name: "Chicken Biryani", description: "Fragrant basmati rice with spiced chicken", price: "$14.99", dietary: ["gluten-free"] },
      { name: "Dal Makhani", description: "Black lentils slow-cooked with cream and butter", price: "$11.99", dietary: ["vegetarian", "gluten-free"] },
      { name: "Vegetable Korma", description: "Mixed vegetables in rich cashew cream sauce", price: "$12.99", dietary: ["vegetarian", "gluten-free"] },
    ],
  },
  {
    id: "breads",
    name: "Breads",
    items: [
      { name: "Garlic Naan", description: "Tandoor-baked bread with garlic and butter", price: "$3.99", dietary: [] },
      { name: "Plain Naan", description: "Classic tandoor-baked flatbread", price: "$2.99", dietary: [] },
      { name: "Roti", description: "Whole wheat flatbread", price: "$2.49", dietary: ["vegan"] },
      { name: "Cheese Naan", description: "Naan stuffed with mozzarella cheese", price: "$4.99", dietary: ["vegetarian"] },
    ],
  },
  {
    id: "desserts",
    name: "Desserts",
    items: [
      { name: "Gulab Jamun", description: "Sweet milk dumplings in rose-flavored syrup", price: "$5.99", dietary: ["vegetarian"] },
      { name: "Rasmalai", description: "Cottage cheese patties in sweet milk sauce", price: "$6.99", dietary: ["vegetarian", "gluten-free"] },
      { name: "Kheer", description: "Traditional rice pudding with cardamom", price: "$4.99", dietary: ["vegetarian", "gluten-free"] },
    ],
  },
  {
    id: "beverages",
    name: "Beverages",
    items: [
      { name: "Mango Lassi", description: "Refreshing yogurt drink with mango", price: "$4.99", dietary: ["vegetarian", "gluten-free"] },
      { name: "Masala Chai", description: "Spiced Indian tea with milk", price: "$3.49", dietary: ["vegetarian", "gluten-free"] },
      { name: "Sweet Lassi", description: "Traditional yogurt drink", price: "$3.99", dietary: ["vegetarian", "gluten-free"] },
      { name: "Soft Drinks", description: "Coke, Sprite, Fanta", price: "$2.49", dietary: ["vegan", "gluten-free"] },
    ],
  },
];

export default function Menu() {
  const [activeCategory, setActiveCategory] = useState("appetizers");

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
