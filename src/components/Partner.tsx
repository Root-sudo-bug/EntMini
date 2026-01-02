import { Heart, HandHeart, Users, Gift } from "lucide-react";
import { Button } from "@/components/ui/button";

const partnerOptions = [
  {
    icon: Heart,
    title: "Pray With Us",
    description: "Join our prayer network and intercede for the children and ministry.",
  },
  {
    icon: HandHeart,
    title: "Volunteer",
    description: "Give your time and skills to support our programs and outreach.",
  },
  {
    icon: Gift,
    title: "Donate",
    description: "Support our mission financially to reach more children with God's word.",
  },
  {
    icon: Users,
    title: "Sponsor a Child",
    description: "Provide educational and spiritual support for a child in need.",
  },
];

const Partner = () => {
  return (
    <section id="partner" className="py-24 bg-card relative overflow-hidden">
      {/* Background decoration */}
      <div className="absolute inset-0 opacity-5">
        <div className="absolute top-1/4 left-0 w-72 h-72 bg-primary rounded-full blur-3xl" />
        <div className="absolute bottom-1/4 right-0 w-96 h-96 bg-accent rounded-full blur-3xl" />
      </div>

      <div className="container mx-auto px-4 relative z-10">
        {/* Section Header */}
        <div className="text-center mb-16">
          <span className="inline-block text-sm font-semibold text-accent uppercase tracking-wider mb-3">
            Join Our Mission
          </span>
          <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-bold text-foreground mb-4">
            Partner With Us
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            Together, we can make a lasting impact in the lives of children and 
            preserve the Christian heritage for generations to come.
          </p>
          <div className="w-20 h-1 bg-gradient-gold mx-auto rounded-full mt-6" />
        </div>

        {/* Partner Options */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
          {partnerOptions.map((option, index) => (
            <div 
              key={option.title}
              className="group text-center p-8 rounded-2xl bg-background border border-border hover:border-accent/50 transition-all duration-500 hover:shadow-card"
            >
              <div className="w-16 h-16 mx-auto rounded-full bg-gradient-gold flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300 shadow-glow">
                <option.icon className="w-8 h-8 text-accent-foreground" />
              </div>
              <h3 className="font-serif text-xl font-semibold text-foreground mb-3">
                {option.title}
              </h3>
              <p className="text-muted-foreground text-sm leading-relaxed">
                {option.description}
              </p>
            </div>
          ))}
        </div>

       {/* CTA */}
<div className="text-center">
  <a
    href="https://wa.me/201272093613"
    target="_blank"
    rel="noopener noreferrer"
  >
    <Button
      size="lg"
      className="bg-gradient-hero hover:opacity-90 px-12 font-semibold"
    >
      Become a Partner Today
    </Button>
  </a>
  </div>
</div>
    </section>
  );
};
export default Partner;
