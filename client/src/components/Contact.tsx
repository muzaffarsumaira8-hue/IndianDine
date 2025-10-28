import { MapPin, Phone, Mail, Clock, Instagram, Facebook } from "lucide-react";

export default function Contact() {

  return (
    <section id="contact" className="py-16 md:py-24 lg:py-32 bg-card">
      <div className="max-w-7xl mx-auto px-4 md:px-6">
        <div className="text-center mb-12">
          <h2 className="font-serif text-3xl md:text-4xl lg:text-5xl font-bold mb-4 text-foreground" data-testid="text-contact-title">
            Visit Us
          </h2>
          <p className="text-base md:text-lg text-muted-foreground max-w-2xl mx-auto">
            Come visit us and experience authentic Indian cuisine
          </p>
        </div>

        <div className="max-w-5xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-12">
          <div>
            <div className="aspect-video rounded-lg bg-muted mb-6 overflow-hidden">
              <iframe
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3022.9476519598093!2d-73.99185368459395!3d40.74844097932847!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x89c259a9b3117469%3A0xd134e199a405a163!2sEmpire%20State%20Building!5e0!3m2!1sen!2sus!4v1234567890123!5m2!1sen!2sus"
                width="100%"
                height="100%"
                style={{ border: 0 }}
                allowFullScreen
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                title="Restaurant Location"
              />
            </div>

            <div className="space-y-6">
              <div className="flex items-start gap-4">
                <MapPin className="w-6 h-6 text-primary flex-shrink-0 mt-1" />
                <div>
                  <h3 className="font-semibold mb-1 text-foreground">Address</h3>
                  <p className="text-sm md:text-base text-muted-foreground">
                    123 Curry Lane<br />
                    New York, NY 10001
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <Clock className="w-6 h-6 text-primary flex-shrink-0 mt-1" />
                <div>
                  <h3 className="font-semibold mb-1 text-foreground">Hours</h3>
                  <div className="text-sm md:text-base text-muted-foreground space-y-1">
                    <p>Monday - Thursday: 11:00 AM - 10:00 PM</p>
                    <p>Friday - Saturday: 11:00 AM - 11:00 PM</p>
                    <p>Sunday: 12:00 PM - 9:00 PM</p>
                  </div>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <Phone className="w-6 h-6 text-primary flex-shrink-0 mt-1" />
                <div>
                  <h3 className="font-semibold mb-1 text-foreground">Phone</h3>
                  <a
                    href="tel:+15551234567"
                    className="text-sm md:text-base text-primary hover:underline"
                  >
                    (555) 123-4567
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <Mail className="w-6 h-6 text-primary flex-shrink-0 mt-1" />
                <div>
                  <h3 className="font-semibold mb-1 text-foreground">Email</h3>
                  <a
                    href="mailto:info@spiceofindia.com"
                    className="text-sm md:text-base text-primary hover:underline"
                  >
                    info@spiceofindia.com
                  </a>
                </div>
              </div>

              <div className="pt-4">
                <h3 className="font-semibold mb-3 text-foreground">Follow Us</h3>
                <div className="flex gap-4">
                  <a
                    href="#"
                    className="hover-elevate p-2 rounded-md"
                    aria-label="Instagram"
                    data-testid="link-instagram"
                  >
                    <Instagram className="w-6 h-6 text-foreground" />
                  </a>
                  <a
                    href="#"
                    className="hover-elevate p-2 rounded-md"
                    aria-label="Facebook"
                    data-testid="link-facebook"
                  >
                    <Facebook className="w-6 h-6 text-foreground" />
                  </a>
                </div>
              </div>
            </div>
          </div>

          <div className="space-y-8">
            <div className="text-center lg:text-left">
              <h3 className="font-serif text-2xl md:text-3xl font-semibold mb-4 text-foreground">
                Get In Touch
              </h3>
              <p className="text-base md:text-lg text-muted-foreground">
                We'd love to hear from you! Call us to place an order or inquire about our menu.
              </p>
            </div>
            
            <div className="flex flex-col gap-4">
              <a
                href="tel:+15551234567"
                className="inline-flex items-center justify-center gap-3 px-6 py-4 bg-primary text-primary-foreground rounded-lg hover-elevate active-elevate-2 transition-all font-semibold text-lg"
                data-testid="button-call-now"
              >
                <Phone className="w-5 h-5" />
                Call to Order: (555) 123-4567
              </a>
              
              <a
                href="mailto:info@spiceofindia.com"
                className="inline-flex items-center justify-center gap-3 px-6 py-4 bg-card border border-border text-foreground rounded-lg hover-elevate active-elevate-2 transition-all font-semibold"
                data-testid="button-email"
              >
                <Mail className="w-5 h-5" />
                Email Us
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
