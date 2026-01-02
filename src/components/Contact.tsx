import { Mail, Phone, MapPin, Facebook, Youtube, Instagram } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";

const Contact = () => {
  return (
    <section id="contact" className="py-24 bg-gradient-hero text-primary-foreground">
      <div className="container mx-auto px-4">
        <div className="grid lg:grid-cols-2 gap-16">

          {/* ================= CONTACT INFO ================= */}
          <div>
            <span className="inline-block text-sm font-semibold text-accent uppercase tracking-wider mb-3">
              Get In Touch
            </span>

            <h2 className="font-serif text-3xl sm:text-4xl font-bold mb-6">
              Contact Us
            </h2>

            <p className="text-primary-foreground/80 mb-8 max-w-md">
              Have questions or want to learn more about our ministry? 
              We'd love to hear from you. Reach out today!
            </p>

            <div className="space-y-6 mb-10">
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 rounded-xl bg-primary-foreground/10 flex items-center justify-center flex-shrink-0">
                  <MapPin className="w-5 h-5 text-accent" />
                </div>
                <div>
                  <h4 className="font-semibold mb-1">Location</h4>
                  <p className="text-primary-foreground/70 text-sm">
                    Lagos State, Nigeria
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="w-12 h-12 rounded-xl bg-primary-foreground/10 flex items-center justify-center flex-shrink-0">
                  <Mail className="w-5 h-5 text-accent" />
                </div>
                <div>
                  <h4 className="font-semibold mb-1">Email</h4>
                  <p className="text-primary-foreground/70 text-sm">
                    info@entministryintl.org
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="w-12 h-12 rounded-xl bg-primary-foreground/10 flex items-center justify-center flex-shrink-0">
                  <Phone className="w-5 h-5 text-accent" />
                </div>
                <div>
                  <h4 className="font-semibold mb-1">Phone</h4>
                  <p className="text-primary-foreground/70 text-sm">
                    Contact us via social media
                  </p>
                </div>
              </div>
            </div>

            {/* Social Links */}
            <div>
              <h4 className="font-semibold mb-4">Follow Us</h4>
              <div className="flex gap-4">
                <a
                  href="https://www.facebook.com/share/1DYPjaVfyZ/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-12 h-12 rounded-xl bg-primary-foreground/10 flex items-center justify-center
                             hover:bg-accent hover:text-accent-foreground transition-colors duration-300"
                  aria-label="Facebook"
                >
                  <Facebook className="w-5 h-5" />
                </a>

                <a
                  href="https://youtube.com/@entministry2018"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-12 h-12 rounded-xl bg-primary-foreground/10 flex items-center justify-center
                             hover:bg-accent hover:text-accent-foreground transition-colors duration-300"
                  aria-label="YouTube"
                >
                  <Youtube className="w-5 h-5" />
                </a>

                <a
                  href="https://www.instagram.com/entministry"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-12 h-12 rounded-xl bg-primary-foreground/10 flex items-center justify-center
                             hover:bg-accent hover:text-accent-foreground transition-colors duration-300"
                  aria-label="Instagram"
                >
                  <Instagram className="w-5 h-5" />
                </a>
              </div>
            </div>
          </div>

          {/* ================= CONTACT FORM ================= */}
          <div className="bg-card text-card-foreground rounded-2xl p-8 shadow-card">
            <h3 className="font-serif text-2xl font-semibold mb-6">
              Send Us a Message
            </h3>

            <form
              action="https://formspree.io/f/xdakgwll"
              method="POST"
              className="space-y-5"
            >
              {/* Hidden subject (optional but professional) */}
              <input
                type="hidden"
                name="_subject"
                value="New Contact Message - ENT Ministry Website"
              />

              <div className="grid sm:grid-cols-2 gap-4">
                <Input
                  name="name"
                  placeholder="Your Name"
                  required
                  className="bg-muted border-border focus:border-primary"
                />

                <Input
                  type="email"
                  name="email"
                  placeholder="Email Address"
                  required
                  className="bg-muted border-border focus:border-primary"
                />
              </div>

              <Input
                name="subject"
                placeholder="Subject"
                required
                className="bg-muted border-border focus:border-primary"
              />

              <Textarea
                name="message"
                placeholder="Your Message"
                rows={5}
                required
                className="bg-muted border-border focus:border-primary resize-none"
              />

              <Button
                type="submit"
                className="w-full bg-gradient-hero hover:opacity-90 font-semibold"
              >
                Send Message
              </Button>
            </form>
          </div>

        </div>
      </div>
    </section>
  );
};

export default Contact;
