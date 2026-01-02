import { BookOpen, Users, GraduationCap, MessageCircle, Calendar, Video } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";

const programs = [
  {
    icon: BookOpen,
    title: "Devotionals",
    description: "Daily spiritual nourishment through guided devotionals for personal growth and reflection.",
    color: "primary",
  },
  {
    icon: Video,
    title: "Bible Club",
    description: "Physical and virtual Bible clubs for children to learn God's word in an engaging way.",
    color: "accent",
  },
  {
    icon: MessageCircle,
    title: "Mentoring & Counselling",
    description: "One-on-one guidance and support for spiritual and personal development.",
    color: "primary",
  },
  {
    icon: GraduationCap,
    title: "Tutorial Classes",
    description: "Educational support to help children excel academically alongside spiritual growth.",
    color: "accent",
  },
  {
    icon: Users,
    title: "Teachers' Training",
    description: "Equipping educators with tools and knowledge to teach righteousness effectively.",
    color: "primary",
  },
  {
    icon: Calendar,
    title: "Conferences",
    description: "Gatherings and events for fellowship, networking, and deeper learning.",
    color: "accent",
  },
];

const Programs = () => {
  return (
    <section id="programs" className="py-24 bg-card">
      <div className="container mx-auto px-4">
        {/* Section Header */}
        <div className="text-center mb-16">
          <span className="inline-block text-sm font-semibold text-accent uppercase tracking-wider mb-3">
            What We Do
          </span>
          <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-bold text-foreground mb-4">
            Our Programs
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            We offer a variety of programs designed to nurture spiritual growth and 
            total development in children, teens, and adults.
          </p>
          <div className="w-20 h-1 bg-gradient-gold mx-auto rounded-full mt-6" />
        </div>

        {/* Programs Grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {programs.map((program, index) => (
            <Card 
              key={program.title}
              className="group border-border hover:border-primary/30 transition-all duration-500 hover:shadow-card overflow-hidden"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              <CardContent className="p-8">
                <div 
                  className={`w-14 h-14 rounded-xl flex items-center justify-center mb-6 transition-transform duration-300 group-hover:scale-110 ${
                    program.color === "primary" 
                      ? "bg-ent-green-light" 
                      : "bg-ent-gold-light"
                  }`}
                >
                  <program.icon 
                    className={`w-7 h-7 ${
                      program.color === "primary" ? "text-primary" : "text-accent"
                    }`} 
                  />
                </div>
                <h3 className="font-serif text-xl font-semibold text-foreground mb-3">
                  {program.title}
                </h3>
                <p className="text-muted-foreground leading-relaxed">
                  {program.description}
                </p>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Programs;
