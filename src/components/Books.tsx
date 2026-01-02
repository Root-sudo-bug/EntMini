import { ExternalLink } from "lucide-react";
import { Button } from "@/components/ui/button";

const books = [
  {
    title: "Children's Bible Stories",
    description: "Engaging stories for young readers to learn about faith and righteousness.",
    amazonLink: "https://www.amazon.com/dp/B0BTC7ZDK3",
    selarLink: "https://selar.co/13uw9r",
  },
  {
    title: "The Other Side",
    description: "A thought-provoking book exploring deeper aspects of Christian living.",
    amazonLink: "https://www.amazon.com/dp/B0BT5LRG51",
    selarLink: "https://selar.co/13uw9r",
  },
];

const Books = () => {
  return (
    <section id="books" className="py-24 bg-gradient-soft">
      <div className="container mx-auto px-4">
        {/* Section Header */}
        <div className="text-center mb-16">
          <span className="inline-block text-sm font-semibold text-accent uppercase tracking-wider mb-3">
            Our Publications
          </span>
          <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-bold text-foreground mb-4">
            Books & Resources
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            Explore our collection of books available on Amazon and Selar, 
            designed to support spiritual growth and learning.
          </p>
          <div className="w-20 h-1 bg-gradient-gold mx-auto rounded-full mt-6" />
        </div>

        {/* Books Grid */}
        <div className="grid md:grid-cols-2 gap-8 max-w-4xl mx-auto">
          {books.map((book, index) => (
            <div 
              key={book.title}
              className="group relative p-8 rounded-2xl bg-card border border-border hover:border-primary/30 transition-all duration-500 shadow-soft hover:shadow-card"
            >
              {/* Decorative corner */}
              <div className="absolute top-0 right-0 w-20 h-20 overflow-hidden">
                <div className="absolute top-4 right-4 w-full h-full bg-gradient-gold rotate-45 transform origin-bottom-left opacity-20" />
              </div>

              <div className="relative z-10">
                <div className="w-12 h-12 rounded-xl bg-gradient-gold flex items-center justify-center mb-6">
                  <span className="font-serif text-xl font-bold text-accent-foreground">
                    {index + 1}
                  </span>
                </div>
                
                <h3 className="font-serif text-2xl font-semibold text-foreground mb-3">
                  {book.title}
                </h3>
                <p className="text-muted-foreground mb-6">
                  {book.description}
                </p>

                <div className="flex flex-wrap gap-3">
                  <Button 
                    asChild
                    className="bg-gradient-hero hover:opacity-90"
                  >
                    <a href={book.amazonLink} target="_blank" rel="noopener noreferrer">
                      Buy on Amazon
                      <ExternalLink className="ml-2 h-4 w-4" />
                    </a>
                  </Button>
                  <Button 
                    asChild
                    variant="outline"
                    className="border-primary text-primary hover:bg-primary hover:text-primary-foreground"
                  >
                    <a href={book.selarLink} target="_blank" rel="noopener noreferrer">
                      Buy on Selar
                      <ExternalLink className="ml-2 h-4 w-4" />
                    </a>
                  </Button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Books;
