import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { ArrowRight, Target, Users, TrendingUp, Award } from "lucide-react";
import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import SubscribeForm from "@/components/SubscribeForm";

const Index = () => {
  const services = [
    {
      icon: Target,
      title: "Talent Acquisition",
      description: "Connecting organizations with exceptional talent that drives business transformation."
    },
    {
      icon: Users,
      title: "Executive Search",
      description: "Placing high-level leaders to strengthen your management team and accelerate growth."
    },
    {
      icon: TrendingUp,
      title: "Recruitment Insights",
      description: "Expert HR consulting for staffing and recruitment strategy optimization."
    },
    {
      icon: Award,
      title: "Employment Branding",
      description: "Building strong talent brands through strategic PR, advertising, and social media."
    }
  ];

  return (
    <div className="min-h-screen flex flex-col">
      <Navigation />
      
      <main className="flex-1">
        {/* Hero Section */}
        <section className="relative py-20 md:py-32 overflow-hidden">
          <div className="absolute inset-0 bg-gradient-to-br from-primary/5 via-accent/5 to-background"></div>
          <div className="container mx-auto px-4 relative">
            <div className="max-w-4xl mx-auto text-center space-y-8 animate-fade-up">
              <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold tracking-tight text-foreground">
                Connecting Talent With{" "}
                <span className="text-primary">Opportunities</span>
              </h1>
              <p className="text-xl md:text-2xl text-muted-foreground max-w-2xl mx-auto">
                We help in seamlessly connecting professionals with the right career opportunities for growth and success.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Button size="lg" asChild className="text-lg group">
                  <Link to="/expertise">
                    Learn More
                    <ArrowRight className="ml-2 h-5 w-5 group-hover:translate-x-1 transition-transform" />
                  </Link>
                </Button>
                <Button size="lg" variant="outline" asChild className="text-lg">
                  <Link to="/consultants">Meet Our Team</Link>
                </Button>
              </div>
            </div>
          </div>
        </section>

        {/* About Section */}
        <section className="py-16 md:py-24 bg-muted/30">
          <div className="container mx-auto px-4">
            <div className="max-w-3xl mx-auto text-center space-y-6">
              <h2 className="text-3xl md:text-4xl font-bold text-foreground">
                About Our Team and Approach
              </h2>
              <p className="text-lg text-muted-foreground leading-relaxed">
                At Z2Infinity, we blend deep industry insight, data-driven methodologies, and a keen understanding of cultural fit. 
                We're distinctively designed to meet the evolving demands of both corporates and startups, delivering candidates who 
                not only meet technical requirements but also accelerate business transformation.
              </p>
            </div>
          </div>
        </section>

        {/* Services Section */}
        <section className="py-16 md:py-24">
          <div className="container mx-auto px-4">
            <div className="text-center space-y-4 mb-12">
              <h2 className="text-3xl md:text-4xl font-bold text-foreground">
                Expertise In Talent Management
              </h2>
              <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
                Comprehensive solutions to help organizations build stronger and more adaptable teams
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mt-12">
              {services.map((service, index) => (
                <Card key={index} className="group hover:shadow-lg transition-all duration-300 hover:-translate-y-1">
                  <CardContent className="p-6 space-y-4">
                    <div className="h-12 w-12 rounded-lg bg-primary/10 flex items-center justify-center group-hover:bg-primary/20 transition-colors">
                      <service.icon className="h-6 w-6 text-primary" />
                    </div>
                    <h3 className="text-xl font-semibold text-foreground">{service.title}</h3>
                    <p className="text-muted-foreground">{service.description}</p>
                  </CardContent>
                </Card>
              ))}
            </div>

            <div className="text-center mt-12">
              <Button size="lg" asChild>
                <Link to="/expertise">View All Services</Link>
              </Button>
            </div>
          </div>
        </section>

        {/* Testimonial Section */}
        <section className="py-16 md:py-24 bg-secondary/30">
          <div className="container mx-auto px-4">
            <div className="max-w-3xl mx-auto">
              <Card className="shadow-xl">
                <CardContent className="p-8 md:p-12">
                  <div className="flex text-accent mb-4">
                    {[...Array(5)].map((_, i) => (
                      <svg key={i} className="h-6 w-6 fill-current" viewBox="0 0 20 20">
                        <path d="M10 15l-5.878 3.09 1.123-6.545L.489 6.91l6.572-.955L10 0l2.939 5.955 6.572.955-4.756 4.635 1.123 6.545z" />
                      </svg>
                    ))}
                  </div>
                  <blockquote className="text-xl md:text-2xl font-medium text-foreground mb-4">
                    "A fantastic experience! Their expertise in identifying top talent transformed our team. 
                    The hiring process was smooth and highly effective."
                  </blockquote>
                  <div className="text-muted-foreground">
                    — Client Testimonial
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>
        </section>

        <SubscribeForm />
      </main>

      <Footer />
    </div>
  );
};

export default Index;
