import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { ArrowRight, Sparkles, IceCream, BookOpen } from "lucide-react";
import { Link, useNavigate } from "react-router-dom";
import heroImage from "@/assets/back2.jpeg";
import stationaryImage from "@/assets/things.jpg";
import fancyImage from "@/assets/fancy-category.jpg";
import icecreamImage from "@/assets/arun.avif";
import xerox from "@/assets/xerox.webp";
import esevai from "@/assets/e-sevai.avif";
import moneytransfer from "@/assets/money tranfer.webp";
import ticketbooking from "@/assets/ticket booking.png";
import { title } from "process";

const Home = () => {
   const navigate=useNavigate();
  const categories = [
    {
      title: "Stationary Items",
      description: "Premium notebooks, pens, and office supplies for all your writing needs.",
      image: stationaryImage,
      icon: BookOpen,
    },
    {
      title: "Fancy Items",
      description: "Unique gifts and decorative items to add charm to any occasion.",
      image: fancyImage,
      icon: Sparkles,
    },
    {
      title: "Ice Cream",
      description: "Delicious flavors and creamy treats to satisfy your sweet cravings.",
      image: icecreamImage,
      icon: IceCream,
    },
    {
      title: "Xerox",
      description: "Color, Black & White Xerox",
      image: xerox,
      icon: Sparkles,
    },
    {
      title: "E-Sevai",
      description: "Color, Black & White Xerox",
      image: esevai,
      icon: Sparkles,
    },
    {
      title: "Money Transfer",
      description: "Secure and fast money transfer services",
      image: moneytransfer,
      icon: Sparkles,
    },
    {
      title: "Ticket Booking",
      description: "Train, Bus, Flight, Movie  Ticket Booking",
      image: ticketbooking,
      icon: Sparkles,
    }
  ];

  return (
   
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative h-[90vh] flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0">
          <img
            src={heroImage}
            alt="CHERAN Shop"
            // className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-background/95 via-background/70 to-background/30" />
        </div>
        
        <div className="container mx-auto px-4 relative z-10">
          <div className="max-w-2xl animate-fade-in">
            <h1 className="text-5xl md:text-7xl font-bold mb-6 text-foreground">
              Welcome to{" "}
              <span className="text-primary">CHERAN</span>
            </h1>
            <p className="text-xl md:text-2xl text-muted-foreground mb-8">
              Your destination for premium stationary, unique fancy items, and delightful ice cream treats
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <Button size="lg" className="text-lg shadow-lg hover:shadow-glow transition-smooth">
                Explore Products
                <ArrowRight className="ml-2" />
              </Button>
              <Button size="lg" variant="outline" className="text-lg" asChild>
                <Link to="/about">Learn More</Link>
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Categories Section */}
      <section className="container mx-auto px-4 py-20">
        <div className="text-center mb-16 animate-fade-in">
          <h2 className="text-4xl md:text-5xl font-bold mb-4">Our Collections</h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Discover our carefully curated selection of products designed to bring joy and functionality to your life
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {categories.map((category, index) => {
            const Icon = category.icon;
            return (
              <Card
                key={index}
                className="group overflow-hidden border-2 hover:border-primary transition-smooth hover:shadow-lg animate-fade-in cursor-pointer"
                style={{ animationDelay: `${index * 100}ms` }}
              >
                <div className="relative h-64 overflow-hidden">
                  <img
                    src={category.image}
                    alt={category.title}
                    className="w-full h-full object-cover group-hover:scale-110 transition-smooth"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
                  <div className="absolute bottom-4 left-4 text-white">
                    <Icon size={32} className="mb-2" />
                  </div>
                </div>
                <CardContent className="p-6">
                  <h3 className="text-2xl font-bold mb-2 group-hover:text-primary transition-smooth">
                    {category.title}
                  </h3>
                  <p className="text-muted-foreground">
                    {category.description}
                  </p>
                </CardContent>
              </Card>
            );
          })}
        </div>
      </section>

      {/* Special Offers Section */}
      <section className="gradient-hero py-20">
  <div className="container mx-auto px-4 text-center">
    <div className="max-w-3xl mx-auto text-white animate-fade-in">
      <h2 className="text-4xl md:text-5xl font-bold mb-6">
        Cheran – Since 2000
      </h2>
      <p className="text-lg mb-8 opacity-90">
        Bringing you the finest stationery and fancy items with a commitment to quality, creativity, and timeless elegance.
      </p>
      <Button
        size="lg"
        variant="secondary"
        className="text-lg shadow-lg"
        onClick={() => navigate('/gallery')}
      >
  Contact Us
</Button>

    </div>
  </div>
</section>


      {/* Call to Action */}
      <section className="container mx-auto px-4 py-20">
        <Card className="gradient-card border-2">
          <CardContent className="p-12 text-center">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              Visit Us Today
            </h2>
            <p className="text-lg text-muted-foreground mb-8 max-w-2xl mx-auto">
              Experience the perfect blend of quality products and excellent service. We're here to make your shopping delightful!
            </p>
            <Button size="lg" asChild>
              <Link to="/gallery">
                View Gallery
                <ArrowRight className="ml-2" />
              </Link>
            </Button>
          </CardContent>
        </Card>
      </section>
    </div>
  );
};

export default Home;
