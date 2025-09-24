import { Mail, Phone, MapPin } from "lucide-react";
import { Link } from "wouter";
import logoUrl from "@assets/chronaa logo_1758612735303.png";

export default function Footer() {
  return (
    <footer id="contact" className="bg-muted py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {/* Company Info */}
          <div className="lg:col-span-2">
            <Link to="/">
              <div className="flex items-center mb-4 cursor-pointer hover:opacity-80 transition-opacity">
                <img 
                  src={logoUrl}
                  alt=""
                  role="presentation"
                  className="w-9 h-9 mr-2"
                  width="36"
                  height="36"
                  loading="lazy"
                  decoding="async"
                  data-testid="img-logo-footer"
                />
                <span className="text-xl font-bold text-foreground">Chrona</span>
              </div>
            </Link>
            <p className="text-muted-foreground mb-6 max-w-md">
              Empowering educational institutions with AI-powered school management solutions. Transform your school's operations with Chrona and Chroney AI.
            </p>
            <div className="space-y-2">
              <div className="flex items-center text-muted-foreground">
                <Mail className="w-4 h-4 mr-3" />
                <span>hello@chrona.in</span>
              </div>
              <div className="flex items-center text-muted-foreground">
                <Phone className="w-4 h-4 mr-3" />
                <a 
                  href="https://wa.me/919999080825"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-foreground transition-colors"
                >
                  +91-9999-0808-25
                </a>
              </div>
              <div className="flex items-center text-muted-foreground">
                <MapPin className="w-4 h-4 mr-3" />
                <span>B1/3, Sector 18, Noida</span>
              </div>
            </div>
          </div>
          
          {/* Portal Access */}
          <div>
            <h3 className="text-base sm:text-lg font-semibold text-foreground mb-3 sm:mb-4">Access Portal</h3>
            <ul className="space-y-2 text-sm sm:text-base text-muted-foreground">
              <li>
                <a 
                  href="https://portal.chrona.in"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-foreground transition-colors duration-200"
                  data-testid="footer-link-portal"
                >
                  Chrona Portal
                </a>
              </li>
            </ul>
          </div>
        </div>
        
        <div className="border-t border-border mt-8 pt-6 flex flex-col md:flex-row justify-between items-center">
          <p className="text-muted-foreground text-sm" data-testid="text-copyright">
            © 2024 Chrona. All rights reserved.
          </p>
          <div className="flex flex-wrap justify-center gap-4 sm:space-x-6 mt-4 md:mt-0">
            <a href="#" className="text-muted-foreground hover:text-foreground transition-colors duration-200 text-sm" data-testid="footer-link-privacy">Privacy Policy</a>
            <a href="#" className="text-muted-foreground hover:text-foreground transition-colors duration-200 text-sm" data-testid="footer-link-terms">Terms of Service</a>
            <a href="#" className="text-muted-foreground hover:text-foreground transition-colors duration-200 text-sm" data-testid="footer-link-cookies">Cookie Policy</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
