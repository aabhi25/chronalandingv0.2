import { Button } from "@/components/ui/button";
import { Sparkles, Brain, TrendingUp, Zap, MessageCircle } from "lucide-react";

export default function ChroneySection() {
  return (
    <section id="chroney" className="py-8 sm:py-12 lg:py-16 bg-gradient-to-br from-primary/5 via-accent/5 to-background">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12 items-center">
          {/* Content */}
          <div>
            <div className="inline-flex items-center bg-accent/10 text-accent px-3 py-1 rounded-full text-sm font-medium mb-4">
              <Sparkles className="w-4 h-4 mr-2" />
              Meet Chroney AI
            </div>
            <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-foreground mb-4">
              Your Intelligent School Assistant
            </h2>
            <p className="text-base sm:text-lg text-muted-foreground mb-6">
              Chroney is your AI-powered companion that understands your school's unique needs and provides instant, intelligent assistance across all management tasks.
            </p>
            
            <div className="space-y-4 sm:space-y-6">
              <div className="flex items-start">
                <div className="w-8 h-8 bg-accent/20 rounded-lg flex items-center justify-center mr-4 mt-1">
                  <Brain className="w-4 h-4 text-accent" />
                </div>
                <div>
                  <h4 className="text-base sm:text-lg font-semibold text-foreground mb-1 sm:mb-2">Smart Query Processing</h4>
                  <p className="text-sm sm:text-base text-muted-foreground">Ask questions in natural language and get instant, accurate answers about students, fees, schedules, and more.</p>
                </div>
              </div>
              
              <div className="flex items-start">
                <div className="w-8 h-8 bg-primary/20 rounded-lg flex items-center justify-center mr-4 mt-1">
                  <TrendingUp className="w-4 h-4 text-primary" />
                </div>
                <div>
                  <h4 className="text-base sm:text-lg font-semibold text-foreground mb-1 sm:mb-2">Predictive Insights</h4>
                  <p className="text-sm sm:text-base text-muted-foreground">Get proactive recommendations on student performance, attendance patterns, and operational improvements.</p>
                </div>
              </div>
              
              <div className="flex items-start">
                <div className="w-8 h-8 bg-accent/20 rounded-lg flex items-center justify-center mr-4 mt-1">
                  <Zap className="w-4 h-4 text-accent" />
                </div>
                <div>
                  <h4 className="text-base sm:text-lg font-semibold text-foreground mb-1 sm:mb-2">Automated Workflows</h4>
                  <p className="text-sm sm:text-base text-muted-foreground">Let Chroney handle routine tasks like fee reminders, attendance alerts, and report generation automatically.</p>
                </div>
              </div>
            </div>
            
            <Button 
              className="mt-6 bg-accent text-accent-foreground px-4 sm:px-6 py-2 sm:py-3 rounded-lg text-sm sm:text-base font-semibold hover:bg-accent/90 transition-colors duration-200 w-full sm:w-auto"
              data-testid="button-chat-chroney"
            >
              <MessageCircle className="inline-block w-5 h-5 mr-2" />
              Chat with Chroney
            </Button>
          </div>
          
          {/* Visual */}
          <div className="relative">
            <div className="bg-card rounded-xl sm:rounded-2xl p-4 sm:p-6 lg:p-8 border border-border shadow-xl" data-testid="chroney-chat-demo">
              <div className="space-y-4">
                {/* Chat bubbles demo */}
                <div className="flex justify-end">
                  <div className="bg-primary text-primary-foreground px-4 py-2 rounded-lg max-w-xs">
                    <p className="text-sm">Show me today's attendance for Class 5A</p>
                  </div>
                </div>
                
                <div className="flex justify-start">
                  <div className="bg-muted text-muted-foreground px-4 py-2 rounded-lg max-w-xs">
                    <div className="flex items-center mb-2">
                      <div className="w-6 h-6 bg-accent rounded-full flex items-center justify-center mr-2">
                        <span className="text-accent-foreground text-xs font-bold">C</span>
                      </div>
                      <span className="text-sm font-medium text-foreground">Chroney</span>
                    </div>
                    <p className="text-sm">Class 5A has 28/30 students present today. 2 students are absent: Rohit Sharma and Saina Ahuja. I've sent automatic notifications to their parents.</p>
                  </div>
                </div>
                
                <div className="flex justify-end">
                  <div className="bg-primary text-primary-foreground px-4 py-2 rounded-lg max-w-xs">
                    <p className="text-sm">Generate this month's fee collection report</p>
                  </div>
                </div>
                
                <div className="flex justify-start">
                  <div className="bg-muted text-muted-foreground px-4 py-2 rounded-lg max-w-xs">
                    <div className="flex items-center mb-2">
                      <div className="w-6 h-6 bg-accent rounded-full flex items-center justify-center mr-2">
                        <span className="text-accent-foreground text-xs font-bold">C</span>
                      </div>
                      <span className="text-sm font-medium text-foreground">Chroney</span>
                    </div>
                    <p className="text-sm">📊 Fee Collection Report for March 2024 is ready! 85% collection rate with ₹1,05,00,000 collected. I've identified 15 overdue accounts and can send reminder notifications.</p>
                  </div>
                </div>
              </div>
            </div>
            
            {/* Floating elements */}
            <div className="absolute -top-4 -right-4 w-12 h-12 bg-accent/20 rounded-full flex items-center justify-center">
              <Sparkles className="w-6 h-6 text-accent" />
            </div>
            <div className="absolute -bottom-4 -left-4 w-8 h-8 bg-primary/20 rounded-full flex items-center justify-center">
              <Brain className="w-4 h-4 text-primary" />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
