import { Button } from "@/components/ui/button";
import { Calendar, Phone } from "lucide-react";
import { Link } from "wouter";

export default function CtaSection() {
  return (
    <section className="py-8 sm:py-12 lg:py-16 bg-gradient-to-br from-primary/10 via-accent/5 to-background">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-foreground mb-4">
          Ready to Transform Your School?
        </h2>
        <p className="text-base sm:text-lg text-muted-foreground mb-6">
          Join thousands of educational institutions already using Chrona to streamline operations and enhance learning outcomes.
        </p>
        
        <div className="flex flex-col sm:flex-row gap-3 sm:gap-4 justify-center">
          <Link href="/contact">
            <Button 
              size="lg"
              className="bg-primary text-primary-foreground px-6 sm:px-8 py-3 sm:py-4 rounded-lg text-base sm:text-lg font-semibold hover:bg-primary/90 transition-colors duration-200 shadow-lg w-full sm:w-auto"
              data-testid="button-book-demo-cta"
            >
              <Calendar className="inline-block w-5 h-5 mr-2" />
              Book Free Demo
            </Button>
          </Link>
          <a 
            href="https://wa.me/919999080825"
            target="_blank"
            rel="noopener noreferrer"
          >
            <Button 
              variant="outline"
              size="lg"
              className="border border-border text-foreground px-6 sm:px-8 py-3 sm:py-4 rounded-lg text-base sm:text-lg font-medium hover:bg-muted transition-colors duration-200 w-full sm:w-auto"
              data-testid="button-call-sales"
            >
              <Phone className="inline-block w-5 h-5 mr-2" />
              WhatsApp: +91-9999-0808-25
            </Button>
          </a>
        </div>
        
        <p className="text-muted-foreground text-sm mt-4" data-testid="text-cta-disclaimer">
          No setup fees • 30-day free trial • Cancel anytime
        </p>
      </div>
    </section>
  );
}
