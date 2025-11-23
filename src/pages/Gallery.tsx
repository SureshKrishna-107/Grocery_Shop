import { Card, CardContent } from "@/components/ui/card";
import { useState } from "react";
import stationaryImage from "@/assets/things.jpg";
import fancyImage from "@/assets/fancy-category.jpg";
import icecreamImage from "@/assets/arun.avif";
import heroImage from "@/assets/s1.jpeg";
import s2 from "@/assets/s2.jpeg";
import s3 from "@/assets/s3.jpeg";
import s4 from "@/assets/s4.jpeg";
import founderImage from "@/assets/appa.jpg";
import cofounderImage from "@/assets/amma.jpeg";
import esevai from "@/assets/e-sevai.avif";
import moneytransfer from "@/assets/money tranfer.webp";
import ticketbooking from "@/assets/ticket booking.png";
import { useEffect } from "react";

const Gallery = () => {
  const [selectedCategory, setSelectedCategory] = useState("all");

  const categories = [
    { id: "all", label: "All Photos" },
    { id: "shop", label: "Our Shop" },
    { id: "products", label: "Products" },
    { id: "team", label: "Our Team" },
  ];

  const galleryItems = [
    {
      image: heroImage,
      title: "Shop Interior",
      category: "shop",
      description: "Our modern and welcoming store layout",
    },
    {
      image: s2,
      title: "xerox",
      category: "shop",
      description: "Color, Black & White Xerox",
    },
    {
      image: s3,
      title: "computer and stationary things",
      category: "shop",
      description:
        "Wide range of office supplies and computer workstation setups",
    },
    {
      image: s4,
      title: "Front View",
      category: "shop",
      description: "Welcoming entrance to CHERAN",
    },
    {
      image: stationaryImage,
      title: "Stationary Collection",
      category: "products",
      description: "Premium notebooks, pens, and office supplies",
    },
    {
      image: fancyImage,
      title: "Fancy Items",
      category: "products",
      description: "Unique gifts and decorative pieces",
    },
    {
      image: icecreamImage,
      title: "Ice Cream Selection",
      category: "products",
      description: "Delicious flavors for every taste",
    },
    {
      image: founderImage,
      title: "DEIVASIGAMANI K",
      category: "team",
      description: "Founder & CEO",
    },
    {
      image: cofounderImage,
      title: "SANGEETHA S",
      category: "team",
      description: "Co-Founder & Operations Head",
    },
    {
      image: esevai,
      title: "E-Sevai",
      category: "products",
      description: "E-Sevai servies available",
    },
    {
      image: moneytransfer,
      title: "Money Transfer",
      category: "products",
      description: "Secure and fast money transfer services",
    },
    {
      image: ticketbooking,
      title: "Ticket Booking",
      category: "products",
      description: "Bus,Train,Flight,Movie  Ticket Booking",
    },
  ];

  const filteredItems =
    selectedCategory === "all"
      ? galleryItems
      : galleryItems.filter((item) => item.category === selectedCategory);

  return (
    <div className="min-h-screen pt-20">
      {/* Header */}
      <section className="gradient-hero py-20 text-white">
        <div className="container mx-auto px-4 text-center">
          <h1 className="text-5xl md:text-6xl font-bold mb-6 animate-fade-in">
            Gallery
          </h1>
          <p className="text-xl md:text-2xl max-w-3xl mx-auto opacity-90 animate-fade-in">
            Explore our shop, products, and the team behind CHERAN
          </p>
        </div>
      </section>

      {/* Filter Buttons */}
      <section className="container mx-auto px-4 py-12">
        <div className="flex flex-wrap justify-center gap-4 mb-12">
          {categories.map((category) => (
            <button
              key={category.id}
              onClick={() => setSelectedCategory(category.id)}
              className={`px-6 py-3 rounded-full font-medium transition-smooth ${
                selectedCategory === category.id
                  ? "bg-primary text-white shadow-lg"
                  : "bg-muted text-muted-foreground hover:bg-muted/80"
              }`}
            >
              {category.label}
            </button>
          ))}
        </div>

        {/* Gallery Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredItems.map((item, index) => (
            <Card
              key={index}
              className="group overflow-hidden border-2 hover:border-primary transition-smooth hover:shadow-lg animate-fade-in cursor-pointer"
              style={{ animationDelay: `${index * 50}ms` }}
            >
              <div className="aspect-square overflow-hidden">
                <img
                  src={item.image}
                  alt={item.title}
                  className="w-full h-full object-cover group-hover:scale-110 transition-smooth"
                />
              </div>
              <CardContent className="p-6">
                <h3 className="text-xl font-bold mb-2 group-hover:text-primary transition-smooth">
                  {item.title}
                </h3>
                <p className="text-muted-foreground">{item.description}</p>
              </CardContent>
            </Card>
          ))}
        </div>

        {filteredItems.length === 0 && (
          <div className="text-center py-20">
            <p className="text-xl text-muted-foreground">
              No items found in this category
            </p>
          </div>
        )}
      </section>

      {/* Call to Action */}
      <section className="container mx-auto px-4 py-20">
        <Card className="gradient-card border-2">
              <CardContent className="p-12 text-center">
                <h2 className="text-3xl md:text-4xl font-bold mb-4">
                  Experience CHERAN In Person
                </h2>
                <p className="text-lg text-muted-foreground mb-8 max-w-2xl mx-auto">
                  Visit our store to see our full collection and experience the
                  warm, welcoming atmosphere that makes CHERAN special
                </p>
                <section id="contact-section" className="py-20 text-center">
                  <div className="flex flex-col sm:flex-row gap-4 justify-center">
                    <a
                      href="tel:+919994814745"
                      className="inline-flex items-center justify-center px-6 py-3 bg-primary text-white font-medium rounded-lg hover:opacity-90 transition-smooth"
                    >
                      Call Us Now
                    </a>
                    <a
                      href="mailto:cheranstationary@gmail.com"
                      className="inline-flex items-center justify-center px-6 py-3 bg-secondary text-white font-medium rounded-lg hover:opacity-90 transition-smooth"
                    >
                      Send Email
                    </a>
                  </div>
                </section>
              </CardContent>
            </Card>
      </section>
    </div>
  );
};

export default Gallery;
