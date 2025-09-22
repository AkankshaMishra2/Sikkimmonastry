import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Menu, X } from "lucide-react";
import { Link, useLocation } from "react-router-dom";

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const location = useLocation();

  const navLinks = [
    { name: "Home", path: "/" },
    { name: "Monasteries", path: "/monasteries" },
    { name: "Virtual Tour", path: "/virtual-tour" },
    { name: "Archives", path: "/archives" },
    { name: "Cultural Calendar", path: "/cultural-calendar" },
    { name: "AI Assistant", path: "/ai-assistant" },
    { name: "About Us", path: "/about" },
  ];

  return (
    <nav
      className="fixed top-0 w-full z-50 border-b border-monastery-gold/20
                 before:absolute before:inset-0 before:bg-gradient-monastery before:opacity-95 before:-z-10
                 backdrop-blur-md shadow-md"
      style={{ WebkitBackdropFilter: "blur(10px)" }}
    >
      <div className="container mx-auto px-6">
        <div className="flex items-center justify-between h-20">
          {/* Logo */}
          <Link to="/" className="flex items-center space-x-3 group">
            <div className="w-12 h-12 bg-gradient-sunset rounded-full flex items-center justify-center mandala-glow group-hover:scale-105 transition-transform">
              <span className="text-prayer-cream font-bold text-xl">M</span>
            </div>
            <div className="text-prayer-cream">
              <h1 className="text-2xl font-bold sacred-text">Monastery360</h1>
              <p className="text-xs text-monastery-gold">Sacred Heritage</p>
            </div>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden lg:flex items-center space-x-1">
            {navLinks.map((link) => (
              <Link
                key={link.path}
                to={link.path}
                className={`px-4 py-2 rounded-lg text-sm font-medium transition-all duration-300 focus:outline-none focus:ring-2 focus:ring-monastery-gold/60 focus:ring-offset-2 focus:ring-offset-transparent
                ${
                  location.pathname === link.path
                    ? "bg-monastery-gold text-monastery-maroon shadow-sm"
                    : "text-prayer-cream/90 hover:text-prayer-cream hover:bg-prayer-cream/10"
                }`}
              >
                {link.name}
              </Link>
            ))}
          </div>

          {/* Mobile Menu Button */}
          <Button
            variant="ghost"
            size="sm"
            className="lg:hidden text-prayer-cream hover:bg-prayer-cream/10"
            onClick={() => setIsOpen(!isOpen)}
          >
            {isOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </Button>
        </div>

        {/* Mobile Navigation */}
        {isOpen && (
          <div className="lg:hidden py-4 border-t border-monastery-gold/20 bg-monastery-maroon/95 backdrop-blur-sm rounded-b-xl">
            <div className="space-y-2">
              {navLinks.map((link) => (
                <Link
                  key={link.path}
                  to={link.path}
                  onClick={() => setIsOpen(false)}
                  className={`block px-4 py-3 rounded-lg text-sm font-medium transition-all duration-300 focus:outline-none focus:ring-2 focus:ring-monastery-gold/60 focus:ring-offset-2 focus:ring-offset-monastery-maroon/20
                  ${
                    location.pathname === link.path
                      ? "bg-monastery-gold text-monastery-maroon"
                      : "text-prayer-cream/90 hover:text-prayer-cream hover:bg-prayer-cream/10"
                  }`}
                >
                  {link.name}
                </Link>
              ))}
            </div>
          </div>
        )}
      </div>
    </nav>
  );
};

export default Navbar;