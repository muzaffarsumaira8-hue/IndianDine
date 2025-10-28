import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Flame } from "lucide-react";

import biryaniImage from "@assets/generated_images/Chicken_biryani_dish_bbbc0a42.png";
import butterChickenImage from "@assets/generated_images/Butter_chicken_curry_18153cc6.png";
import naanImage from "@assets/generated_images/Assorted_naan_breads_a536ff1e.png";
import palakPaneerImage from "@assets/generated_images/Palak_paneer_curry_17608484.png";
import tandooriImage from "@assets/generated_images/Tandoori_chicken_platter_79a7e005.png";
import samosaImage from "@assets/generated_images/Samosas_with_chutneys_4a899d04.png";

const dishes = [
  {
    id: 1,
    name: "Chicken Biryani",
    description: "Aromatic basmati rice layered with tender chicken, saffron, and traditional spices",
    image: biryaniImage,
    spiceLevel: 2,
  },
  {
    id: 2,
    name: "Butter Chicken",
    description: "Tender chicken in a rich, creamy tomato-based sauce with aromatic spices",
    image: butterChickenImage,
    spiceLevel: 1,
  },
  {
    id: 3,
    name: "Assorted Naan",
    description: "Freshly baked in our tandoor oven, including garlic, plain, and butter varieties",
    image: naanImage,
    spiceLevel: 0,
  },
  {
    id: 4,
    name: "Palak Paneer",
    description: "Fresh cottage cheese cubes in a vibrant spinach curry with cream and spices",
    image: palakPaneerImage,
    spiceLevel: 1,
  },
  {
    id: 5,
    name: "Tandoori Chicken",
    description: "Marinated chicken cooked to perfection in our traditional clay tandoor oven",
    image: tandooriImage,
    spiceLevel: 3,
  },
  {
    id: 6,
    name: "Vegetable Samosas",
    description: "Crispy pastries filled with spiced potatoes and peas, served with chutneys",
    image: samosaImage,
    spiceLevel: 1,
  },
];

export default function FeaturedDishes() {
  const scrollToMenu = () => {
    const element = document.getElementById("menu");
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <section className="py-16 md:py-24 lg:py-32 bg-card">
      <div className="max-w-7xl mx-auto px-4 md:px-6">
        <div className="text-center mb-12">
          <h2 className="font-serif text-3xl md:text-4xl lg:text-5xl font-bold mb-4 text-foreground" data-testid="text-featured-title">
            Signature Dishes
          </h2>
          <p className="text-base md:text-lg text-muted-foreground max-w-2xl mx-auto">
            Discover our most beloved creations, each prepared with authentic recipes and the finest ingredients
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8 mb-12">
          {dishes.map((dish) => (
            <Card
              key={dish.id}
              className="overflow-hidden hover-elevate transition-all duration-300"
              data-testid={`card-dish-${dish.id}`}
            >
              <div className="aspect-square overflow-hidden">
                <img
                  src={dish.image}
                  alt={dish.name}
                  className="w-full h-full object-cover transition-transform duration-300 hover:scale-105"
                />
              </div>
              <div className="p-6">
                <div className="flex items-start justify-between mb-2">
                  <h3 className="font-serif text-xl md:text-2xl font-semibold text-foreground">
                    {dish.name}
                  </h3>
                  {dish.spiceLevel > 0 && (
                    <div className="flex gap-1" data-testid={`spice-level-${dish.id}`}>
                      {Array.from({ length: dish.spiceLevel }).map((_, i) => (
                        <Flame key={i} className="w-4 h-4 text-primary fill-primary" />
                      ))}
                    </div>
                  )}
                </div>
                <p className="text-sm md:text-base text-muted-foreground leading-relaxed">
                  {dish.description}
                </p>
              </div>
            </Card>
          ))}
        </div>

        <div className="text-center">
          <Button
            size="lg"
            onClick={scrollToMenu}
            className="px-8 md:px-10 py-3 md:py-4 text-base md:text-lg rounded-full"
            data-testid="button-explore-menu"
          >
            Explore Full Menu
          </Button>
        </div>
      </div>
    </section>
  );
}
