import { Brush, Image, Palette, Eye, Users, Sparkles } from "lucide-react";

const BenefitsSection = () => {
  const benefits = [
    {
      icon: Brush,
      title: "Turn Artwork into Interior-Ready Visuals",
      description:
        "Transform flat motifs into styled room scenes and product mockups, helping buyers instantly understand how designs will look in real interior settings."
    },
    {
      icon: Image,
      title: "Enhance and Refine Artwork Quality",
      description:
        "Clean scanned artwork, refine hand-drawn motifs, and improve tonal balance to ensure patterns look sharp and professional in both close-up and room-scale views."
    },
    {
      icon: Palette,
      title: "Explore Colors, Textures, and Mood Variations",
      description:
        "Quickly experiment with different colorways, lighting moods, and textures to align collections with seasonal trends and target markets."
    },
    {
      icon: Eye,
      title: "Create Realistic Product and Room Visualizations",
      description:
        "Build lifelike interiors and product views that reduce ambiguity and help teams make faster, more confident design and merchandising decisions."
    },
    {
      icon: Users,
      title: "Align Design, Product, and Marketing Teams",
      description:
        "Enable all teams to work from the same visual assets, ensuring consistency across product development, catalogs, and marketing campaigns."
    },
    {
      icon: Sparkles,
      title: "Stronger Brand Storytelling and Presentations",
      description:
        "Create cohesive, high-quality visuals for buyer presentations, catalogs, and digital channels, helping collections stand out in competitive markets."
    }
  ];

  return (
    <section className="py-16 bg-gray-50">
      <div className="container mx-auto px-4">
        <h2 className="text-3xl md:text-4xl font-bold text-center mb-4 text-green-600">
          Benefits of REACH Mirvex
        </h2>
        <p className="text-center text-muted-foreground mb-12 max-w-2xl mx-auto">
          Create refined artwork, build realistic interiors, and present collections with clarity and impact.
        </p>
        
        <div className="grid md:grid-cols-2 gap-8 max-w-4xl mx-auto">
          {benefits.map((benefit, index) => (
            <div
              key={index}
              className="bg-gray-100 p-8 rounded-lg shadow-lg hover:shadow-xl transition-shadow duration-300"
            >
              <div className="flex items-start space-x-4">
                <div className="bg-green-35 p-3 rounded-lg flex-shrink-0">
                  <benefit.icon className="w-8 h-8 text-black" />
                </div>
                <div>
                  <h3 className="text-xl font-bold text-green-600 mb-3">
                    {benefit.title}
                  </h3>
                  <p className="text-muted-foreground leading-relaxed">
                    {benefit.description}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default BenefitsSection;