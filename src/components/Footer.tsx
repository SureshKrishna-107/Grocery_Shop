import { Facebook, Instagram, Mail, MapPin, Phone } from "lucide-react";

const Footer = () => {
  return (
    <footer className="bg-muted/30 border-t border-border mt-20">
      <div className="container mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {/* Brand */}
          <div>
            <h3 className="text-2xl font-bold text-primary mb-4">CHERAN</h3>
            <p className="text-muted-foreground mb-4">
              Your one-stop shop for premium stationary, fancy items, and
              delicious ice cream.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-semibold text-foreground mb-4">Quick Links</h4>
            <ul className="space-y-2">
              <li>
                <a
                  href="/"
                  className="text-muted-foreground hover:text-primary transition-smooth"
                >
                  Home
                </a>
              </li>
              <li>
                <a
                  href="/about"
                  className="text-muted-foreground hover:text-primary transition-smooth"
                >
                  About Us
                </a>
              </li>
              <li>
                <a
                  href="/gallery"
                  className="text-muted-foreground hover:text-primary transition-smooth"
                >
                  Gallery
                </a>
              </li>
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h4 className="font-semibold text-foreground mb-4">Contact Us</h4>
            <ul className="space-y-3">
              <li className="flex items-start gap-2 text-muted-foreground">
                <MapPin
                  size={20}
                  className="text-primary mt-0.5 flex-shrink-0"
                />
                <span>
                  340, Gobi Main Road Opp Govt. Hr. Sec School
                  Cheyur,Avinashi,641-655
                </span>
              </li>
              <li className="flex items-center gap-2 text-muted-foreground">
                <Phone size={20} className="text-primary flex-shrink-0" />
                <span>7904897136</span>
              </li>
              <li className="flex items-center gap-2 text-muted-foreground">
                <Mail size={20} className="text-primary flex-shrink-0" />
                <span>Sureshkrishna0765@gmail.com</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-border mt-8 pt-8 text-center text-muted-foreground text-sm">
          <p>&copy; {new Date().getFullYear()} CHERAN. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
