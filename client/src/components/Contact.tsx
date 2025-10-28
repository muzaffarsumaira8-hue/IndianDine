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
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d2725.3744857461524!2d21.2777!3d46.6464!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x47448e3c9e3b5b5b%3A0x1234567890abcdef!2sGyula%2C%20V%C3%A1rosh%C3%A1z%20u.%2017-19%2C%205700!5e0!3m2!1sen!2shu!4v1234567890123!5m2!1sen!2shu"
                width="100%"
                height="100%"
                style={{ border: 0 }}
                allowFullScreen
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                title="Lajawab étterem helye"
              />
            </div>

            <div className="space-y-6">
              <div className="flex items-start gap-4">
                <MapPin className="w-6 h-6 text-primary flex-shrink-0 mt-1" />
                <div>
                  <h3 className="font-semibold mb-1 text-foreground">Cím (Address)</h3>
                  <p className="text-sm md:text-base text-muted-foreground">
                    5700 Gyula<br />
                    Városház u. 17-19
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <Clock className="w-6 h-6 text-primary flex-shrink-0 mt-1" />
                <div>
                  <h3 className="font-semibold mb-1 text-foreground">Nyitvatartás (Hours)</h3>
                  <div className="text-sm md:text-base text-muted-foreground space-y-1">
                    <p>Hétfő - Csütörtök: 11:00 - 22:00</p>
                    <p>Péntek - Szombat: 11:00 - 23:00</p>
                    <p>Vasárnap: 12:00 - 21:00</p>
                  </div>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <Phone className="w-6 h-6 text-primary flex-shrink-0 mt-1" />
                <div>
                  <h3 className="font-semibold mb-1 text-foreground">Telefon (Phone)</h3>
                  <a
                    href="tel:+36300918401"
                    className="text-sm md:text-base text-primary hover:underline"
                  >
                    +36 30 091 8401
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <Mail className="w-6 h-6 text-primary flex-shrink-0 mt-1" />
                <div>
                  <h3 className="font-semibold mb-1 text-foreground">Email</h3>
                  <a
                    href="mailto:info@lajawab.hu"
                    className="text-sm md:text-base text-primary hover:underline"
                  >
                    info@lajawab.hu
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
                href="tel:+36300918401"
                className="inline-flex items-center justify-center gap-3 px-6 py-4 bg-primary text-primary-foreground rounded-lg hover-elevate active-elevate-2 transition-all font-semibold text-lg"
                data-testid="button-call-now"
              >
                <Phone className="w-5 h-5" />
                Hívjon rendeléshez: +36 30 091 8401
              </a>
              
              <a
                href="mailto:info@lajawab.hu"
                className="inline-flex items-center justify-center gap-3 px-6 py-4 bg-card border border-border text-foreground rounded-lg hover-elevate active-elevate-2 transition-all font-semibold"
                data-testid="button-email"
              >
                <Mail className="w-5 h-5" />
                Email küldése
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
