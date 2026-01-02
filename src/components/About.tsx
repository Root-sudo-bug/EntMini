import { Heart, BookOpen, Users } from "lucide-react";

const About = () => {
  return (
    <section id="about" className="py-24 bg-gradient-soft">
      <div className="container mx-auto px-4">
        {/* Section Header */}
        <div className="text-center mb-16">
          <span className="inline-block text-sm font-semibold text-accent uppercase tracking-wider mb-3">
            Who We Are
          </span>
          <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-bold text-foreground mb-4">
            About ENT Ministry
          </h2>
          <div className="w-20 h-1 bg-gradient-gold mx-auto rounded-full" />
        </div>

        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Story */}
          <div className="space-y-6">
            <p className="text-lg text-muted-foreground leading-relaxed">
              We are an <strong className="text-foreground">Interdenominational ministry</strong> and a registered 
              Non-Governmental Organisation (CAC/IT/NO 105348) with the aim to serve the body of Christ 
              (children, teens and adults) in spiritual literacy and total development.
            </p>
            <p className="text-muted-foreground leading-relaxed">
              On 8th February 2012, during our service unto God as a missionary to the children on Koma Hills 
              Adamawa state Nigeria, we received <strong className="text-foreground">Eden Networking Transfiguration (ENT) Ministry</strong> with 
              the mandate to transmit life to people spiritually and educationally which will influence every 
              other aspect of their lives.
            </p>
            <p className="text-muted-foreground leading-relaxed">
              We commenced ministry on 18th August, 2018 with house-to-house publicity of Children's Bible Club.
            </p>

            {/* Features */}
            <div className="grid sm:grid-cols-3 gap-4 pt-6">
              <div className="flex items-center gap-3 p-4 rounded-xl bg-card shadow-soft">
                <div className="w-10 h-10 rounded-full bg-ent-green-light flex items-center justify-center">
                  <Heart className="w-5 h-5 text-primary" />
                </div>
                <span className="font-medium text-foreground">Faith-Based</span>
              </div>
              <div className="flex items-center gap-3 p-4 rounded-xl bg-card shadow-soft">
                <div className="w-10 h-10 rounded-full bg-ent-gold-light flex items-center justify-center">
                  <BookOpen className="w-5 h-5 text-accent" />
                </div>
                <span className="font-medium text-foreground">Educational</span>
              </div>
              <div className="flex items-center gap-3 p-4 rounded-xl bg-card shadow-soft">
                <div className="w-10 h-10 rounded-full bg-ent-green-light flex items-center justify-center">
                  <Users className="w-5 h-5 text-primary" />
                </div>
                <span className="font-medium text-foreground">Community</span>
              </div>
            </div>
          </div>

          {/* Vision & Mission Cards */}
          <div className="space-y-6">
            <div className="relative p-8 rounded-2xl bg-gradient-hero text-primary-foreground overflow-hidden shadow-card">
              <div className="absolute top-0 right-0 w-32 h-32 bg-primary-foreground/10 rounded-full -translate-y-1/2 translate-x-1/2" />
              <span className="inline-block text-sm font-semibold uppercase tracking-wider text-accent mb-3">
                Our Vision
              </span>
              <p className="text-lg leading-relaxed relative z-10">
                To preserve the Christian heritage by teaching about the righteousness of Jesus on all 
                issues of life that the Church of God might be built up.
              </p>
            </div>

            <div className="relative p-8 rounded-2xl bg-card border border-border overflow-hidden shadow-card">
              <div className="absolute top-0 right-0 w-32 h-32 bg-accent/10 rounded-full -translate-y-1/2 translate-x-1/2" />
              <span className="inline-block text-sm font-semibold uppercase tracking-wider text-accent mb-3">
                Our Mission
              </span>
              <p className="text-muted-foreground leading-relaxed relative z-10">
                To make God's word known in all righteousness of Jesus through teachings, fellowships, 
                trainings and conferences which result in personal spiritual literacy and total development, 
                church networking and sustained godly virtues.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
