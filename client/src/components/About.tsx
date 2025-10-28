import chefImage from "@assets/generated_images/Indian_chef_portrait_11add98a.png";

export default function About() {
  return (
    <section id="about" className="py-16 md:py-24 lg:py-32 bg-background">
      <div className="max-w-7xl mx-auto px-4 md:px-6">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <div className="order-2 lg:order-1">
            <img
              src={chefImage}
              alt="Our chef preparing traditional Indian cuisine"
              className="rounded-lg w-full aspect-[4/3] object-cover"
              data-testid="img-chef"
            />
          </div>
          <div className="order-1 lg:order-2">
            <h2 className="font-serif text-3xl md:text-4xl lg:text-5xl font-bold mb-6 text-foreground" data-testid="text-about-title">
              Our Story
            </h2>
            <div className="space-y-4 text-base md:text-lg leading-relaxed text-foreground">
              <p>
                For over 25 years, Spice of India has been serving authentic Indian cuisine
                that brings the vibrant flavors of India to your table. Our recipes have been
                passed down through generations, preserving the traditional cooking methods
                that make each dish unique.
              </p>
              <p className="text-muted-foreground">
                Our master chef, trained in the culinary traditions of Mumbai and Delhi,
                carefully selects the finest spices and freshest ingredients to create
                dishes that are both authentic and memorable. From our tandoor-baked breads
                to our slow-cooked curries, every meal is prepared with dedication and love.
              </p>
              <p className="text-muted-foreground">
                We believe that food is more than sustenance—it's a celebration of culture,
                family, and togetherness. When you dine with us, you're not just enjoying a meal;
                you're experiencing the warmth of Indian hospitality.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
