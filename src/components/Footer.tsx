import { Facebook, Twitter, Instagram, Youtube, Mail, Phone, MapPin } from "lucide-react";
import { Button } from "@/components/ui/button";

const Footer = () => {
  return (
    <footer className="bg-monastery-maroon text-prayer-cream">
      {/* Decorative Top Border */}
      <div className="h-2 bg-gradient-sunset" />
      
      <div className="container mx-auto px-6 py-16">
        <div className="grid lg:grid-cols-4 md:grid-cols-2 gap-8 mb-12">
          {/* Brand Section */}
          <div className="lg:col-span-2">
            <div className="mb-6">
              <h3 className="text-3xl font-bold mb-2">
                <span className="text-monastery-gold">Monastery</span>360
              </h3>
              <p className="text-prayer-cream/80 text-lg mb-4">
                Step inside the sacred monasteries of Sikkim
              </p>
              <p className="text-prayer-cream/70 leading-relaxed max-w-md">
                Preserving and sharing the spiritual heritage of the Himalayas through 
                immersive digital experiences, cultural education, and sustainable tourism.
              </p>
            </div>
            
            {/* Contact Info */}
            <div className="space-y-3">
              <div className="flex items-center text-prayer-cream/80">
                <Phone className="h-4 w-4 mr-3 text-monastery-gold" />
                <span>+91 3592 123 456</span>
              </div>
              <div className="flex items-center text-prayer-cream/80">
                <Mail className="h-4 w-4 mr-3 text-monastery-gold" />
                <span>info@monastery360.sikkim.gov.in</span>
              </div>
              <div className="flex items-center text-prayer-cream/80">
                <MapPin className="h-4 w-4 mr-3 text-monastery-gold" />
                <span>Tourism Department, Gangtok, Sikkim 737101</span>
              </div>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-lg font-semibold mb-6 text-monastery-gold">Explore</h4>
            <ul className="space-y-3">
              {[
                "Virtual Tours", "Monastery Profiles", "Cultural Calendar", 
                "Digital Archives", "AI Assistant", "Travel Guide"
              ].map((link, index) => (
                <li key={index}>
                  <a 
                    href="#" 
                    className="text-prayer-cream/80 hover:text-monastery-gold transition-colors hover:underline"
                  >
                    {link}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Resources */}
          <div>
            <h4 className="text-lg font-semibold mb-6 text-monastery-gold">Resources</h4>
            <ul className="space-y-3">
              {[
                "Travel Planning", "Accommodation", "Transportation", 
                "Cultural Guidelines", "Festival Calendar", "Research Papers"
              ].map((link, index) => (
                <li key={index}>
                  <a 
                    href="#" 
                    className="text-prayer-cream/80 hover:text-monastery-gold transition-colors hover:underline"
                  >
                    {link}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Cultural Pattern Divider */}
        <div className="py-8 my-8 border-y border-monastery-gold/20">
          <div className="flex justify-center items-center space-x-8 text-monastery-gold/60">
            <div className="w-16 h-0.5 bg-gradient-sunset" />
            <span className="text-sm tracking-widest font-medium">༄༅། །བོད་ཀྱི་ནང་བསྟན། །</span>
            <div className="w-16 h-0.5 bg-gradient-sunset" />
          </div>
          <p className="text-center text-prayer-cream/60 text-sm mt-4">
            "May all beings find peace and wisdom in the sacred teachings"
          </p>
        </div>

        {/* Social Media & Newsletter */}
        <div className="flex flex-col md:flex-row justify-between items-center gap-6">
          <div>
            <h4 className="text-lg font-semibold mb-4 text-monastery-gold">Stay Connected</h4>
            <div className="flex space-x-4">
              {[
                { icon: Facebook, label: "Facebook" },
                { icon: Twitter, label: "Twitter" },
                { icon: Instagram, label: "Instagram" },
                { icon: Youtube, label: "YouTube" },
              ].map((social, index) => (
                <Button
                  key={index}
                  variant="ghost"
                  size="sm"
                  className="text-prayer-cream/80 hover:text-monastery-gold hover:bg-monastery-gold/10 p-2"
                >
                  <social.icon className="h-5 w-5" />
                  <span className="sr-only">{social.label}</span>
                </Button>
              ))}
            </div>
          </div>

          <div className="text-center md:text-right">
            <h4 className="text-lg font-semibold mb-4 text-monastery-gold">Newsletter</h4>
            <div className="flex max-w-sm">
              <input
                type="email"
                placeholder="Your email address"
                className="flex-1 px-4 py-2 bg-prayer-cream/10 border border-monastery-gold/30 rounded-l-lg text-prayer-cream placeholder:text-prayer-cream/60 focus:outline-none focus:border-monastery-gold"
              />
              <Button className="bg-monastery-gold text-monastery-maroon hover:bg-monastery-gold/90 rounded-l-none">
                Subscribe
              </Button>
            </div>
          </div>
        </div>

        {/* Offline Mode Badge */}
        <div className="mt-12 text-center">
          <div className="inline-flex items-center bg-himalayan-blue/20 border border-monastery-gold/30 rounded-full px-6 py-2">
            <div className="w-2 h-2 bg-monastery-gold rounded-full mr-3 animate-pulse" />
            <span className="text-sm text-prayer-cream/80">
              Available offline for enhanced monastery exploration
            </span>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-monastery-gold/20 mt-12 pt-8 flex flex-col md:flex-row justify-between items-center text-sm text-prayer-cream/60">
          <div className="mb-4 md:mb-0">
            <p>&copy; 2024 Monastery360. A Government of Sikkim Initiative.</p>
          </div>
          <div className="flex space-x-6">
            <a href="#" className="hover:text-monastery-gold transition-colors">Privacy Policy</a>
            <a href="#" className="hover:text-monastery-gold transition-colors">Terms of Service</a>
            <a href="#" className="hover:text-monastery-gold transition-colors">Accessibility</a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;