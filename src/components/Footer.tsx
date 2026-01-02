import { Heart } from "lucide-react";

const Footer = () => {
  return (
    <footer className="py-8 bg-foreground text-primary-foreground">
      <div className="container mx-auto px-4">
        <div className="flex flex-col md:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-full bg-gradient-gold flex items-center justify-center">
              <span className="font-serif font-bold text-accent-foreground">E</span>
            </div>
            <div>
              <p className="font-serif font-semibold">ENT Ministry International</p>
              <p className="text-xs text-primary-foreground/60">CAC/IT/NO 105348</p>
            </div>
          </div>

          <p className="text-sm text-primary-foreground/70 flex items-center gap-1">
            Made with <Heart className="w-4 h-4 text-accent fill-accent" /> for God's Kingdom
          </p>

          <p className="text-sm text-primary-foreground/60">
            © {new Date().getFullYear()} ENT Ministry. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
