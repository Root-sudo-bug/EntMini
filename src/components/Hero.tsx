import { useEffect, useState } from "react";
import { ArrowRight, Play } from "lucide-react";
import { Button } from "@/components/ui/button";
import heroImage from "@/assets/hero-children.jpg";
import hero2 from "@/assets/hero-class.jpeg";
import hero3 from "@/assets/hero-prayer.jpeg";
import { Mail, Phone, MapPin, Facebook, Youtube, Instagram } from "lucide-react";
import { Link } from "react-router-dom";


const images = [heroImage, hero2, hero3];

const Hero = () => {
  const [current, setCurrent] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrent((prev) => (prev + 1) % images.length);
    }, 3000); // change every 3 seconds

    return () => clearInterval(interval);
  }, []);

  return (
    <section id="home" className="relative min-h-screen flex items-center pt-20 overflow-hidden">
      
      {/* Background Slider */}
      <div className="absolute inset-0 z-0">
        {images.map((img, index) => (
          <img
            key={index}
            src={img}
            alt="Hero background"
            className={`absolute inset-0 w-full h-full object-cover transition-opacity duration-1000 ${
              index === current ? "opacity-100" : "opacity-0"
            }`}
          />
        ))}

        {/* Overlay */}
        <div className="absolute inset-0 bg-gradient-to-r from-foreground/90 via-foreground/70 to-foreground/40" />
      
      {/* Top Social Media Bar */}
<div className="absolute top-24 right-6 z-20 hidden md:flex flex-col gap-3">
  <a
    href="https://www.facebook.com/share/1DYPjaVfyZ/"
    target="_blank"
    rel="noopener noreferrer"
    className="w-11 h-11 rounded-xl bg-primary-foreground/10 backdrop-blur-md border border-primary-foreground/20
               flex items-center justify-center text-primary-foreground
               hover:bg-accent hover:text-accent-foreground transition-all duration-300"
    aria-label="Facebook"
  >
    <Facebook className="w-5 h-5" />
  </a>

  <a
    href="https://youtube.com/@entministry2018"
    target="_blank"
    rel="noopener noreferrer"
    className="w-11 h-11 rounded-xl bg-primary-foreground/10 backdrop-blur-md border border-primary-foreground/20
               flex items-center justify-center text-primary-foreground
               hover:bg-accent hover:text-accent-foreground transition-all duration-300"
    aria-label="YouTube"
  >
    <Youtube className="w-5 h-5" />
  </a>

  <a
    href="https://www.instagram.com/entministry"
    target="_blank"
    rel="noopener noreferrer"
    className="w-11 h-11 rounded-xl bg-primary-foreground/10 backdrop-blur-md border border-primary-foreground/20
               flex items-center justify-center text-primary-foreground
               hover:bg-accent hover:text-accent-foreground transition-all duration-300"
    aria-label="Instagram"
  >
    <Instagram className="w-5 h-5" />
  </a>
</div>
      </div>

      {/* Content */}
      <div className="container mx-auto px-4 relative z-10">
        <div className="max-w-2xl">
          <div 
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-accent/20 border border-accent/30 mb-6"
            style={{ animationDelay: "0.2s" }}
          >
            <span className="w-2 h-2 rounded-full bg-accent animate-pulse" />
            <span className="text-accent text-sm font-medium">Transforming Lives Through God's Word</span>
          </div>

          <h1 
            className="font-serif text-4xl sm:text-5xl lg:text-6xl font-bold text-primary-foreground leading-tight mb-6 animate-fade-up"
          >
            Building Spiritual
            <span className="block text-accent">Literacy in Children</span>
          </h1>

          <p 
            className="text-lg text-primary-foreground/80 mb-8 max-w-lg animate-fade-up"
            style={{ animationDelay: "0.3s" }}
          >
            An interdenominational ministry dedicated to serving the body of Christ through 
            spiritual education and total development of children, teens, and adults.
          </p>

          <div 
            className="flex flex-wrap gap-4 animate-fade-up"
            style={{ animationDelay: "0.5s" }}
          >
           <a href="#programs">
  <Button
    size="lg"
    className="bg-gradient-gold hover:opacity-90 text-accent-foreground font-semibold px-8 group"
  >
    Join Our Programs
    <ArrowRight className="ml-2 h-4 w-4 group-hover:translate-x-1 transition-transform" />
  </Button>
</a>
           <a
  href="https://web.facebook.com/ENTMinistry/videos/448270687718409/?rdid=bmttYc1bNhnHJSfE#"
  target="_blank"
  rel="noopener noreferrer"
>
  <Button
    size="lg"
    variant="outline" 
              className="border-primary-foreground/30 text-primary-foreground bg-primary-foreground/10 hover:bg-primary-foreground/20 hover:text-primary-foreground"
            >
              <Play className="mr-2 h-4 w-4" />
     Watch Bible Club
    <ArrowRight className="ml-2 h-4 w-4 group-hover:translate-x-1 transition-transform" />
  </Button>
</a>

          </div>

          {/* Stats */}
          <div 
            className="flex flex-wrap gap-8 mt-12 pt-8 border-t border-primary-foreground/20 animate-fade-up"
            style={{ animationDelay: "0.7s" }}
          >
            <div>
              <p className="font-serif text-3xl font-bold text-accent">2012</p>
              <p className="text-sm text-primary-foreground/70">Founded</p>
            </div>
            <div>
              <p className="font-serif text-3xl font-bold text-accent">500+</p>
              <p className="text-sm text-primary-foreground/70">Children Reached</p>
            </div>
            <div>
              <p className="font-serif text-3xl font-bold text-accent">5+</p>
              <p className="text-sm text-primary-foreground/70">Programs</p>
            </div>
          </div>
        </div>
      </div>

      {/* Decorative Element */}
      <div className="absolute bottom-0 left-0 right-0 h-24 bg-gradient-to-t from-background to-transparent z-10" />
    </section>
  );
};

export default Hero;
