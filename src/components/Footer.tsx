import { Link } from "react-router-dom";
import { Facebook, Twitter, Linkedin, Mail, Phone } from "lucide-react";
import { Button } from "@/components/ui/button";
import logo from "@/assets/z2infinity-logo.png";
import logo3 from "@/images/logo3.png";

const Footer = () => {
  return (
    <footer className="bg-gradient-to-br from-muted via-muted/50 to-secondary/20 border-t border-border/50 relative overflow-hidden">
      {/* Background Pattern */}
      <div className="absolute inset-0 pattern-dots opacity-10"></div>

      <div className="container mx-auto px-4 py-16 relative">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          <div className="space-y-6 md:col-span-1">
            <div className="flex items-center space-x-0.01 group">
              <div className="relative">
                <img src={logo} alt="Z2Infinity" className="h-8 md:h-10 transition-transform group-hover:scale-105" />
                <div className="absolute -inset-1 bg-gradient-to-r from-primary/20 to-accent/20 rounded-lg opacity-0 group-hover:opacity-100 transition-opacity blur-sm"></div>
              </div>
              <img src={logo3} alt="Z2 Infinity Consultants" className="h-8 md:h-10 transition-transform group-hover:scale-105" />
            </div>
            <p className="text-muted-foreground leading-relaxed">
              Connecting talent with opportunities for growth and success. Building bridges between exceptional professionals and forward-thinking organizations.
            </p>
            <div className="flex space-x-4">
              <a
                href="#"
                className="w-10 h-10 bg-gradient-to-br from-primary/10 to-accent/10 rounded-full flex items-center justify-center hover:scale-110 hover:shadow-lg transition-all duration-300"
                aria-label="Facebook"
              >
                <Facebook className="h-5 w-5 text-primary hover:text-accent transition-colors" />
              </a>
              <a
                href="#"
                className="w-10 h-10 bg-gradient-to-br from-primary/10 to-accent/10 rounded-full flex items-center justify-center hover:scale-110 hover:shadow-lg transition-all duration-300"
                aria-label="Twitter"
              >
                <Twitter className="h-5 w-5 text-primary hover:text-accent transition-colors" />
              </a>
              <a
                href="#"
                className="w-10 h-10 bg-gradient-to-br from-primary/10 to-accent/10 rounded-full flex items-center justify-center hover:scale-110 hover:shadow-lg transition-all duration-300"
                aria-label="LinkedIn"
              >
                <Linkedin className="h-5 w-5 text-primary hover:text-accent transition-colors" />
              </a>
            </div>
          </div>

          <div className="space-y-4">
            <h3 className="font-semibold text-lg text-foreground mb-6 relative">
              Quick Links
              <div className="absolute -bottom-2 left-0 w-8 h-0.5 bg-gradient-to-r from-primary to-accent rounded-full"></div>
            </h3>
            <ul className="space-y-3">
              <li>
                <Link to="/" className="text-muted-foreground hover:text-primary hover:translate-x-1 transition-all duration-300 flex items-center group">
                  <span className="w-1.5 h-1.5 bg-primary/50 rounded-full mr-3 opacity-0 group-hover:opacity-100 transition-opacity"></span>
                  Home
                </Link>
              </li>
              <li>
                <Link to="/expertise" className="text-muted-foreground hover:text-primary hover:translate-x-1 transition-all duration-300 flex items-center group">
                  <span className="w-1.5 h-1.5 bg-primary/50 rounded-full mr-3 opacity-0 group-hover:opacity-100 transition-opacity"></span>
                  Expertise
                </Link>
              </li>
              <li>
                <Link to="/vision-mission" className="text-muted-foreground hover:text-primary hover:translate-x-1 transition-all duration-300 flex items-center group">
                  <span className="w-1.5 h-1.5 bg-primary/50 rounded-full mr-3 opacity-0 group-hover:opacity-100 transition-opacity"></span>
                  Vision & Mission
                </Link>
              </li>
              <li>
                <Link to="/consultants" className="text-muted-foreground hover:text-primary hover:translate-x-1 transition-all duration-300 flex items-center group">
                  <span className="w-1.5 h-1.5 bg-primary/50 rounded-full mr-3 opacity-0 group-hover:opacity-100 transition-opacity"></span>
                  Consultants
                </Link>
              </li>
            </ul>
          </div>

          <div className="space-y-4">
            <h3 className="font-semibold text-lg text-foreground mb-6 relative">
              Services
              <div className="absolute -bottom-2 left-0 w-8 h-0.5 bg-gradient-to-r from-primary to-accent rounded-full"></div>
            </h3>
            <ul className="space-y-3 text-muted-foreground">
              <li className="hover:text-primary transition-colors cursor-pointer">Talent Acquisition</li>
              <li className="hover:text-primary transition-colors cursor-pointer">Executive Search</li>
              <li className="hover:text-primary transition-colors cursor-pointer">Recruitment Insights</li>
              <li className="hover:text-primary transition-colors cursor-pointer">Employment Branding</li>
            </ul>
          </div>

          <div className="space-y-4">
            <h3 className="font-semibold text-lg text-foreground mb-6 relative">
              Connect
              <div className="absolute -bottom-2 left-0 w-8 h-0.5 bg-gradient-to-r from-primary to-accent rounded-full"></div>
            </h3>
            <p className="text-muted-foreground text-sm leading-relaxed">
              Ready to transform your team? Let's start a conversation about your talent needs.
            </p>
            <div className="space-y-3 pt-2">
              <a href="mailto:connect@z2infinityconsultants.net" className="flex items-center space-x-2 text-muted-foreground hover:text-primary transition-colors">
                <Mail className="h-4 w-4" />
                <span className="text-sm">connect@z2infinityconsultants.net</span>
              </a>
              <a href="tel:+919871418877" className="flex items-center space-x-2 text-muted-foreground hover:text-primary transition-colors">
                <Phone className="h-4 w-4" />
                <span className="text-sm">+91-9871418877</span>
              </a>
            </div>
          </div>
        </div>

        <div className="mt-16 pt-8 border-t border-border/50 text-center">
          <div className="flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0">
            <div className="space-y-1">
              <p className="text-sm text-muted-foreground">
                &copy; {new Date().getFullYear()} <span style={{ fontFamily: 'Candara, sans-serif' }}>Z2Infinity</span>. All rights reserved.
              </p>
              <p className="text-xs text-muted-foreground">
                GST: 07AAEFZ2254R1ZI
              </p>
            </div>
            <div className="flex items-center space-x-6 text-xs text-muted-foreground">
              <Link to="#" className="hover:text-primary transition-colors">Privacy Policy</Link>
              <Link to="#" className="hover:text-primary transition-colors">Terms of Service</Link>
              <Link to="#" className="hover:text-primary transition-colors">Cookie Policy</Link>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
