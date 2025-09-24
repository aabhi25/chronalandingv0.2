import { Brain, Users, UserCheck, GraduationCap, CalendarDays, ClipboardCheck, CreditCard, MessageCircle, Home, Truck, BookOpen, FileText, ClipboardList, Library, Package, UserCog, ChevronLeft, ChevronRight } from "lucide-react";
import useEmblaCarousel from 'embla-carousel-react';
import { useCallback } from 'react';

export default function FeaturesSection() {
  const [emblaRef, emblaApi] = useEmblaCarousel({ 
    align: 'start',
    dragFree: true,
    containScroll: 'trimSnaps'
  });

  const scrollPrev = useCallback(() => {
    if (emblaApi) emblaApi.scrollPrev();
  }, [emblaApi]);

  const scrollNext = useCallback(() => {
    if (emblaApi) emblaApi.scrollNext();
  }, [emblaApi]);

  const features = [
    {
      icon: Brain,
      title: "Chroney AI",
      description: "Intelligent AI assistant that automates routine tasks, provides instant insights, and helps with decision-making across all school operations.",
      color: "text-accent",
      bgColor: "bg-accent/10"
    },
    {
      icon: Users,
      title: "Private Social Media for School",
      description: "Secure, private social platform for school community to share achievements, announcements, and foster connections safely.",
      color: "text-primary",
      bgColor: "bg-primary/10"
    },
    {
      icon: UserCheck,
      title: "Smart Attendance",
      description: "Digital attendance tracking with real-time notifications to parents and automated absence alerts.",
      color: "text-accent",
      bgColor: "bg-accent/10"
    },
    {
      icon: GraduationCap,
      title: "Class Management",
      description: "Organize classes, subjects, and academic schedules with intelligent resource allocation.",
      color: "text-primary",
      bgColor: "bg-primary/10"
    },
    {
      icon: CalendarDays,
      title: "Smart Timetables",
      description: "Automated timetable generation with conflict detection and optimization algorithms.",
      color: "text-accent",
      bgColor: "bg-accent/10"
    },
    {
      icon: ClipboardCheck,
      title: "Exam Management",
      description: "Comprehensive exam scheduling, grading, and report card generation with analytics.",
      color: "text-primary",
      bgColor: "bg-primary/10"
    },
    {
      icon: CreditCard,
      title: "Fee Management",
      description: "Digital fee collection, automated reminders, and detailed financial reporting.",
      color: "text-accent",
      bgColor: "bg-accent/10"
    },
    {
      icon: MessageCircle,
      title: "Communication Hub",
      description: "Seamless communication between teachers, students, and parents with multi-channel messaging.",
      color: "text-primary",
      bgColor: "bg-primary/10"
    }
  ];

  return (
    <section id="features" className="py-8 sm:py-12 lg:py-16 bg-background">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-8">
          <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-foreground mb-3">
            Complete School Management Suite
          </h2>
          <p className="text-base sm:text-lg text-muted-foreground max-w-2xl mx-auto">
            Everything you need to run your educational institution efficiently, all in one comprehensive platform.
          </p>
        </div>
        
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4 sm:gap-6">
          {features.map((feature, index) => {
            const IconComponent = feature.icon;
            return (
              <div 
                key={index}
                className="bg-card rounded-lg p-4 border border-border hover:shadow-md transition-all duration-300 hover:border-primary/20"
                data-testid={`feature-card-${index}`}
              >
                <div className={`w-10 h-10 ${feature.bgColor} rounded-lg flex items-center justify-center mb-3`}>
                  <IconComponent className={`w-5 h-5 ${feature.color}`} />
                </div>
                <h3 className="text-lg font-semibold text-card-foreground mb-2">{feature.title}</h3>
                <p className="text-sm text-muted-foreground leading-relaxed">{feature.description}</p>
              </div>
            );
          })}
          
        </div>
        
        {/* Many More Features Carousel Section */}
        <div className="mt-8 sm:mt-12 bg-gradient-to-br from-muted/30 to-muted/10 rounded-xl sm:rounded-2xl p-4 sm:p-6 lg:p-8 border border-border/50">
          <div className="text-center mb-6">
            <h3 className="text-xl sm:text-2xl lg:text-3xl font-bold text-foreground mb-2">
              Comprehensive Feature Set
            </h3>
            <p className="text-sm sm:text-base text-muted-foreground max-w-3xl mx-auto">
              Beyond the core, discover a host of powerful tools designed for every aspect of your institution.
            </p>
          </div>
          
          <div className="relative">
            <div className="overflow-hidden" ref={emblaRef}>
              <div className="flex gap-3 sm:gap-4">
                {additionalFeatures.map((feature, index) => {
                  const IconComponent = feature.icon;
                  return (
                    <div 
                      key={index}
                      className="flex-none w-64 bg-card rounded-lg p-4 border border-border hover:shadow-md transition-all duration-300 hover:border-accent/30"
                    >
                      <div className={`w-10 h-10 ${feature.bgColor} rounded-lg flex items-center justify-center mb-3`}>
                        <IconComponent className={`w-5 h-5 ${feature.color}`} />
                      </div>
                      <h4 className="text-base font-semibold text-card-foreground mb-2">{feature.title}</h4>
                      <p className="text-sm text-muted-foreground leading-relaxed">{feature.description}</p>
                    </div>
                  );
                })}
              </div>
            </div>
            
            {/* Navigation Arrows */}
            <button
              onClick={scrollPrev}
              className="absolute left-0 top-1/2 -translate-y-1/2 -translate-x-4 w-10 h-10 bg-card border border-border rounded-full flex items-center justify-center hover:bg-accent/10 hover:border-accent/30 transition-all duration-300 shadow-lg"
              aria-label="Previous features"
            >
              <ChevronLeft className="w-5 h-5 text-foreground" />
            </button>
            
            <button
              onClick={scrollNext}
              className="absolute right-0 top-1/2 -translate-y-1/2 translate-x-4 w-10 h-10 bg-card border border-border rounded-full flex items-center justify-center hover:bg-accent/10 hover:border-accent/30 transition-all duration-300 shadow-lg"
              aria-label="Next features"
            >
              <ChevronRight className="w-5 h-5 text-foreground" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}

const additionalFeatures = [
  {
    icon: Home,
    title: "Hostel Management",
    description: "Complete hostel administration with room allocation, mess management, and student accommodation tracking.",
    color: "text-blue-600",
    bgColor: "bg-blue-100"
  },
  {
    icon: Truck,
    title: "Transport Management",
    description: "School bus routing, tracking, and transportation logistics with real-time GPS monitoring.",
    color: "text-green-600",
    bgColor: "bg-green-100"
  },
  {
    icon: BookOpen,
    title: "LMS (Learning Management)",
    description: "Digital classroom with course materials, online assignments, and interactive learning modules.",
    color: "text-purple-600",
    bgColor: "bg-purple-100"
  },
  {
    icon: FileText,
    title: "Digital Report Cards",
    description: "Automated report card generation with customizable templates and instant parent notifications.",
    color: "text-orange-600",
    bgColor: "bg-orange-100"
  },
  {
    icon: ClipboardList,
    title: "Assignments",
    description: "Digital assignment distribution, submission tracking, and automated grading workflows.",
    color: "text-red-600",
    bgColor: "bg-red-100"
  },
  {
    icon: Library,
    title: "Library Management",
    description: "Complete library system with book cataloging, issue tracking, and digital resource management.",
    color: "text-indigo-600",
    bgColor: "bg-indigo-100"
  },
  {
    icon: Package,
    title: "Inventory Tracking",
    description: "Asset management for school equipment, supplies, and resources with maintenance scheduling.",
    color: "text-cyan-600",
    bgColor: "bg-cyan-100"
  },
  {
    icon: UserCog,
    title: "Staff Management",
    description: "Human resource management with payroll, attendance, and performance tracking for all staff.",
    color: "text-pink-600",
    bgColor: "bg-pink-100"
  }
];
