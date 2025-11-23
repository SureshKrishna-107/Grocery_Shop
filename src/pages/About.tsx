import { Card, CardContent } from "@/components/ui/card";
import { Trophy, Users, Heart, Target } from "lucide-react";
import founderImage from "@/assets/appa.jpg";
import cofounderImage from "@/assets/amma.jpeg";

const About = () => {
  const values = [
    {
      icon: Heart,
      title: "Customer First",
      description: "We prioritize customer satisfaction in everything we do",
    },
    {
      icon: Trophy,
      title: "Quality Products",
      description: "Only the finest items make it to our shelves",
    },
    {
      icon: Users,
      title: "Community Focus",
      description: "Building lasting relationships with our customers",
    },
    {
      icon: Target,
      title: "Innovation",
      description: "Constantly improving and expanding our offerings",
    },
  ];

  return (
    <div className="min-h-screen pt-20">
      {/* Header */}
      <section className="gradient-hero py-20 text-white">
        <div className="container mx-auto px-4 text-center">
          <h1 className="text-5xl md:text-6xl font-bold mb-6 animate-fade-in">
            About CHERAN
          </h1>
          <p className="text-xl md:text-2xl max-w-3xl mx-auto opacity-90 animate-fade-in">
            Your trusted partner for quality products since 2000
          </p>
        </div>
      </section>

      {/* Story Section */}
      <section className="container mx-auto px-4 py-20">
        <div className="max-w-4xl mx-auto">
          <Card className="gradient-card border-2">
            <CardContent className="p-8 md:p-12">
              <h2 className="text-3xl md:text-4xl font-bold mb-6 text-center">Our Story</h2>
              <div className="space-y-4 text-lg text-muted-foreground">
                <p>
                  CHERAN was founded in 2000 with a clear and ambitious vision: to provide a unique shopping destination that offers premium stationery and elegant fancy items, all under one roof.
                </p>
                <p>
                 Since the very beginning, our focus has been on delivering the highest quality products. Each item is carefully curated to bring value, satisfaction, and style to our customers.
                </p>
                <p>
                  Over the years, we have grown from a small startup into a trusted and thriving business, thanks to the continuous support of our wonderful community. Our commitment remains strong—to provide only the best-quality goods and exceptional service that exceed expectations.
                </p>
              </div>
            </CardContent>
          </Card>
        </div>
      </section>

      {/* Founders Section */}
      <section className="container mx-auto px-4 py-20">
        <h2 className="text-4xl md:text-5xl font-bold text-center mb-16">Meet Our Team</h2>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 max-w-5xl mx-auto">
          {/* Founder */}
          <Card className="overflow-hidden border-2 hover:border-primary transition-smooth hover:shadow-lg animate-fade-in">
            <div className="aspect-square overflow-hidden">
              <img
                src={founderImage}
                alt="Founder"
                className="w-full h-full object-cover hover:scale-105 transition-smooth"
              />
            </div>
            <CardContent className="p-6">
              <h3 className="text-2xl font-bold mb-2">DEIVASIGAMANI K</h3>
              <p className="text-primary font-semibold mb-4">Founder & CEO</p>
              <p className="text-muted-foreground">
                With a passion for quality and customer service, DEIVASIGAMANI K envisioned CHERAN as a place where shopping becomes an experience. His expertise in retail management and dedication to excellence drive the company's success.
              </p>
            </CardContent>
          </Card>

          {/* Co-Founder */}
          <Card className="overflow-hidden border-2 hover:border-primary transition-smooth hover:shadow-lg animate-fade-in" style={{ animationDelay: "100ms" }}>
            <div className="aspect-square overflow-hidden">
              <img
                src={cofounderImage}
                alt="Co-Founder"
                className="w-full h-full object-cover hover:scale-105 transition-smooth"
              />
            </div>
            <CardContent className="p-6">
              <h3 className="text-2xl font-bold mb-2">SANGEETHA S</h3>
              <p className="text-secondary font-semibold mb-4">Co-Founder & Operations Head</p>
              <p className="text-muted-foreground">
                Sangeetha brings creativity and operational excellence to CHERAN. Her keen eye for product selection and commitment to innovation ensure that every item in our store meets the highest standards of quality and appeal.
              </p>
            </CardContent>
          </Card>
        </div>
      </section>

      {/* Mission & Values */}
      <section className="gradient-accent py-20">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold mb-6 text-white">Our Mission & Values</h2>
            <p className="text-lg text-white/90 max-w-3xl mx-auto">
              We strive to provide exceptional products and service while building lasting relationships with our community
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 max-w-6xl mx-auto">
            {values.map((value, index) => {
              const Icon = value.icon;
              return (
                <Card
                  key={index}
                  className="bg-white/95 backdrop-blur-sm border-2 hover:border-white transition-smooth hover:shadow-xl animate-fade-in"
                  style={{ animationDelay: `${index * 100}ms` }}
                >
                  <CardContent className="p-6 text-center">
                    <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-primary/10 text-primary mb-4">
                      <Icon size={32} />
                    </div>
                    <h3 className="text-xl font-bold mb-2">{value.title}</h3>
                    <p className="text-muted-foreground">{value.description}</p>
                  </CardContent>
                </Card>
              );
            })}
          </div>
        </div>
      </section>

      {/* Milestones */}
      <section className="container mx-auto px-4 py-20">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-4xl md:text-5xl font-bold text-center mb-16">Our Journey</h2>
          
          <div className="space-y-8">
            <Card className="border-l-4 border-l-primary">
              <CardContent className="p-6">
                <h3 className="text-2xl font-bold mb-2">2000 - The Beginning</h3>
                <p className="text-muted-foreground">
                  CHERAN opened its doors with a vision to revolutionize local shopping by combining three distinct product categories under one roof.
                </p>
              </CardContent>
            </Card>

            <Card className="border-l-4 border-l-secondary">
              <CardContent className="p-6">
                <h3 className="text-2xl font-bold mb-2">2010 - Expansion & Growth</h3>
                <p className="text-muted-foreground">
                  Doubled our product range and became a beloved destination for quality stationary and gifts in the community.
                </p>
              </CardContent>
            </Card>

            <Card className="border-l-4 border-l-accent">
              <CardContent className="p-6">
                <h3 className="text-2xl font-bold mb-2">2020 - Looking Ahead</h3>
                <p className="text-muted-foreground">
                  We increased the size of the shop and introduced various ice creams to our shop, continuing to innovate and meet the evolving needs of our customers.
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>
    </div>
  );
};

export default About;
