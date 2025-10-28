import biryaniImage from "@assets/generated_images/Chicken_biryani_dish_bbbc0a42.png";
import butterChickenImage from "@assets/generated_images/Butter_chicken_curry_18153cc6.png";
import naanImage from "@assets/generated_images/Assorted_naan_breads_a536ff1e.png";
import palakPaneerImage from "@assets/generated_images/Palak_paneer_curry_17608484.png";
import tandooriImage from "@assets/generated_images/Tandoori_chicken_platter_79a7e005.png";
import samosaImage from "@assets/generated_images/Samosas_with_chutneys_4a899d04.png";
import interiorImage from "@assets/generated_images/Restaurant_interior_ambiance_b6efd4ce.png";
import lassiImage from "@assets/generated_images/Mango_lassi_beverage_47f2daaa.png";
import heroImage from "@assets/generated_images/Indian_feast_spread_overhead_9c455f80.png";

const images = [
  { src: biryaniImage, alt: "Chicken Biryani" },
  { src: butterChickenImage, alt: "Butter Chicken" },
  { src: interiorImage, alt: "Restaurant Interior" },
  { src: tandooriImage, alt: "Tandoori Chicken" },
  { src: naanImage, alt: "Assorted Naan" },
  { src: palakPaneerImage, alt: "Palak Paneer" },
  { src: lassiImage, alt: "Mango Lassi" },
  { src: samosaImage, alt: "Samosas" },
  { src: heroImage, alt: "Indian Feast Spread" },
];

export default function Gallery() {
  return (
    <section id="gallery" className="py-16 md:py-24 lg:py-32 bg-card">
      <div className="max-w-7xl mx-auto px-4 md:px-6">
        <div className="text-center mb-12">
          <h2 className="font-serif text-3xl md:text-4xl lg:text-5xl font-bold mb-4 text-foreground" data-testid="text-gallery-title">
            Gallery
          </h2>
          <p className="text-base md:text-lg text-muted-foreground max-w-2xl mx-auto">
            A visual journey through our culinary creations and dining experience
          </p>
        </div>

        <div className="columns-1 md:columns-2 lg:columns-3 gap-4 md:gap-6">
          {images.map((image, index) => (
            <div
              key={index}
              className="break-inside-avoid mb-4 md:mb-6"
              data-testid={`gallery-image-${index}`}
            >
              <div className="rounded-lg overflow-hidden hover-elevate transition-all duration-300">
                <img
                  src={image.src}
                  alt={image.alt}
                  className="w-full h-auto transition-transform duration-300 hover:scale-105"
                />
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
