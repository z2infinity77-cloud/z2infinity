import { useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { Menu, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import logo from "@/assets/z2infinity-logo.png";

const Navigation = () => {
  const [isOpen, setIsOpen] = useState(false);
  const location = useLocation();

  const navItems = [
    { name: "Home", path: "/" },
    { name: "Expertise", path: "/expertise" },
    { name: "Vision & Mission", path: "/vision-mission" },
    { name: "Consultants", path: "/consultants" },
  ];

  const isActive = (path: string) => location.pathname === path;

  return (
    <nav className="sticky top-0 z-50 bg-background backdrop-blur-lg supports-[backdrop-filter]:bg-background/90 border-b border-border/50 shadow-sm">
      <div className="container mx-auto px-8">
        <div className="flex items-center justify-between h-14 md:h-16">
          <Link to="/" className="flex items-center space-x-0.01 group">
            <div className="relative">
              <img src={logo} alt="Z2Infinity Logo" className="h-8 md:h-10 transition-transform group-hover:scale-105" />
              <div className="absolute -inset-1 bg-gradient-to-r from-primary/20 to-accent/20 rounded-lg opacity-0 group-hover:opacity-100 transition-opacity blur-sm"></div>
            </div>
            <div className="flex flex-col relative" style={{ lineHeight: '0.00' }}>
              <span className="text-xl md:text-2xl font-bold text-primary transition-all group-hover:scale-105" style={{ fontFamily: 'Candara, sans-serif' }}>
                Z<span className="font-bold" style={{ position: 'relative', top: '0.00em' }}>2</span> Infinity
              </span>
              <span
                className="text-[0.8rem] md:text-[0.9rem] font-bold text-primary"
                style={{
                  fontFamily: 'Candara',
                  marginLeft: '0.95em',
                  letterSpacing: '0.04em'
                }}
              >
                Consultants
              </span>
            </div>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center space-x-2">
            {navItems.map((item) => (
              <Link
                key={item.name}
                to={item.path}
                className={`relative px-4 py-2 rounded-lg text-base font-medium transition-all duration-300 ${
                  isActive(item.path)
                    ? "text-primary bg-gradient-to-r from-primary/10 to-accent/10 shadow-sm"
                    : "text-foreground hover:text-primary hover:bg-secondary/50 hover:scale-105"
                }`}
              >
                {item.name}
                {isActive(item.path) && (
                  <div className="absolute -bottom-1 left-1/2 transform -translate-x-1/2 w-4 h-0.5 bg-gradient-to-r from-primary to-accent rounded-full"></div>
                )}
              </Link>
            ))}
          </div>

          {/* Mobile Menu Button */}
          <Button
            variant="ghost"
            size="icon"
            className="md:hidden hover:bg-secondary/50 transition-colors"
            onClick={() => setIsOpen(!isOpen)}
            aria-label="Toggle menu"
          >
            {isOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </Button>
        </div>

        {/* Mobile Navigation */}
        {isOpen && (
          <div className="md:hidden py-4 animate-fade-in bg-gradient-to-b from-[hsl(var(--background)/0.95)] to-[hsl(var(--background)/0.75)] backdrop-blur-lg border-t border-border/50">
            <div className="flex flex-col space-y-2">
              {navItems.map((item) => (
                <Link
                  key={item.name}
                  to={item.path}
                  className={`px-4 py-3 mx-2 rounded-lg text-base font-medium transition-all duration-300 ${
                    isActive(item.path)
                      ? "text-primary bg-gradient-to-r from-primary/10 to-accent/10 shadow-sm"
                      : "text-foreground hover:text-primary hover:bg-secondary/50 hover:scale-105"
                  }`}
                  onClick={() => setIsOpen(false)}
                >
                  {item.name}
                </Link>
              ))}
            </div>
          </div>
        )}
      </div>
    </nav>
  );
};

export default Navigation;
