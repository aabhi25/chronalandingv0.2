import { Button } from "@/components/ui/button";
import { Calendar, PlayCircle, ShieldCheck, Cloud, Smartphone } from "lucide-react";
import { Link } from "wouter";

export default function HeroSection() {
  return (
    <section className="relative overflow-hidden bg-gradient-to-br from-background via-background to-secondary/50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12 lg:py-16">
        <div className="text-center">
          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-foreground mb-4">
            Transform Your School with{" "}
            <span className="text-primary">AI-Powered</span> Management
          </h1>
          <p className="text-lg sm:text-xl text-muted-foreground mb-6 max-w-3xl mx-auto">
            Chrona streamlines school operations with intelligent automation, seamless communication, and our AI assistant, Chroney—making management effortless.
          </p>
          
          <div className="flex flex-col sm:flex-row gap-3 sm:gap-4 justify-center items-center mb-8">
            <Link href="/contact">
              <Button 
                size="lg"
                className="bg-primary text-primary-foreground px-6 sm:px-8 py-3 sm:py-4 rounded-lg text-base sm:text-lg font-semibold hover:bg-primary/90 transition-colors duration-200 shadow-lg w-full sm:w-auto"
                data-testid="button-book-demo-hero"
              >
                <Calendar className="inline-block w-5 h-5 mr-2" />
                Book a Demo
              </Button>
            </Link>
            <Button 
              variant="outline"
              size="lg"
              className="border border-border text-foreground px-6 sm:px-8 py-3 sm:py-4 rounded-lg text-base sm:text-lg font-medium hover:bg-muted transition-colors duration-200 w-full sm:w-auto"
              data-testid="button-watch-video"
            >
              <PlayCircle className="inline-block w-5 h-5 mr-2" />
              Watch Video
            </Button>
          </div>
          
          {/* Trust Indicators */}
          <div className="text-center">
            <div className="flex flex-col sm:flex-row items-center justify-center space-y-3 sm:space-y-0 sm:space-x-6 text-muted-foreground">
              <div className="flex items-center">
                <ShieldCheck className="w-4 h-4 mr-2" />
                <span className="text-sm">Secure & GDPR Compliant</span>
              </div>
              <div className="flex items-center">
                <Cloud className="w-4 h-4 mr-2" />
                <span className="text-sm">Cloud-Based</span>
              </div>
              <div className="flex items-center">
                <Smartphone className="w-4 h-4 mr-2" />
                <span className="text-sm">Mobile Optimized</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
