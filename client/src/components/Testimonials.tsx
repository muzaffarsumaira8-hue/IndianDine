import { Card } from "@/components/ui/card";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Star } from "lucide-react";

const testimonials = [
  {
    id: 1,
    name: "Sarah Johnson",
    rating: 5,
    comment: "The best Indian food I've had outside of India! The butter chicken is absolutely divine.",
    date: "2 weeks ago",
    initials: "SJ",
  },
  {
    id: 2,
    name: "Michael Chen",
    rating: 5,
    comment: "Amazing flavors and incredibly authentic. The staff is warm and welcoming. Highly recommend!",
    date: "1 month ago",
    initials: "MC",
  },
  {
    id: 3,
    name: "Priya Patel",
    rating: 5,
    comment: "Feels just like home! The biryani reminds me of my grandmother's recipe. Truly authentic.",
    date: "3 weeks ago",
    initials: "PP",
  },
  {
    id: 4,
    name: "David Martinez",
    rating: 5,
    comment: "Outstanding service and delicious food. The tandoori chicken is perfectly spiced!",
    date: "1 week ago",
    initials: "DM",
  },
  {
    id: 5,
    name: "Emily Thompson",
    rating: 5,
    comment: "Great vegetarian options! The palak paneer is my favorite. Always fresh and flavorful.",
    date: "2 months ago",
    initials: "ET",
  },
  {
    id: 6,
    name: "James Wilson",
    rating: 5,
    comment: "A hidden gem! Every dish we tried was exceptional. Can't wait to come back!",
    date: "3 weeks ago",
    initials: "JW",
  },
];

export default function Testimonials() {
  return (
    <section className="py-16 md:py-24 lg:py-32 bg-background">
      <div className="max-w-7xl mx-auto px-4 md:px-6">
        <div className="text-center mb-12">
          <h2 className="font-serif text-3xl md:text-4xl lg:text-5xl font-bold mb-4 text-foreground" data-testid="text-testimonials-title">
            What Our Guests Say
          </h2>
          <p className="text-base md:text-lg text-muted-foreground max-w-2xl mx-auto">
            Don't just take our word for it—hear from our delighted customers
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
          {testimonials.map((testimonial) => (
            <Card key={testimonial.id} className="p-6" data-testid={`testimonial-${testimonial.id}`}>
              <div className="flex items-center gap-1 mb-4">
                {Array.from({ length: testimonial.rating }).map((_, i) => (
                  <Star key={i} className="w-5 h-5 fill-primary text-primary" />
                ))}
              </div>
              <p className="text-sm md:text-base text-foreground mb-4 leading-relaxed">
                "{testimonial.comment}"
              </p>
              <div className="flex items-center gap-3">
                <Avatar>
                  <AvatarFallback className="bg-primary text-primary-foreground">
                    {testimonial.initials}
                  </AvatarFallback>
                </Avatar>
                <div>
                  <p className="font-semibold text-sm text-foreground">{testimonial.name}</p>
                  <p className="text-xs text-muted-foreground">{testimonial.date}</p>
                </div>
              </div>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
