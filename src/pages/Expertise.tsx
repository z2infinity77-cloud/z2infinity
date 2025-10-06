import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Target, Users, LineChart, Sparkles } from "lucide-react";
import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import SubscribeForm from "@/components/SubscribeForm";

const Expertise = () => {
  const services = [
    {
      icon: Target,
      title: "Talent Acquisition",
      description: "At Z2Infinity, we are distinctively designed to meet the evolving demands of both corporates and startups. We blend deep industry insight, data-driven methodologies, and a keen understanding of cultural fit to deliver candidates who not only meet technical requirements but also accelerate business transformation.",
      features: ["Cultural fit assessment", "Data-driven selection", "Industry expertise"]
    },
    {
      icon: Users,
      title: "Executive Search",
      description: "Executive Search is our specialty. We take pride in having developed an extensive network of professionals serving in the mid-senior, senior and leadership positions.",
      features: ["Leadership placement", "Extensive network", "Strategic matching"]
    },
    {
      icon: LineChart,
      title: "Recruitment Insights",
      description: "HR consulting for staffing and recruitment involves working with organizations to provide expert advice, guidance, and support in the areas of staffing and recruitment.",
      features: ["Expert consulting", "Process optimization", "Strategic guidance"]
    },
    {
      icon: Sparkles,
      title: "Employment Branding",
      description: "Employment Branding is as necessary as any other form of branding in today's age. We help our clients build a strong talent brand by way of using PR/Advertising/Social media.",
      features: ["Brand development", "Social media strategy", "Employer positioning"]
    }
  ];

  return (
    <div className="min-h-screen flex flex-col">
      <Navigation />
      
      <main className="flex-1">
        {/* Hero Section */}
        <section className="py-16 md:py-24 bg-gradient-to-br from-primary/5 via-accent/5 to-background">
          <div className="container mx-auto px-4">
            <div className="max-w-3xl mx-auto text-center space-y-6 animate-fade-up">
              <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-foreground">
                Our Expertise
              </h1>
              <p className="text-xl text-muted-foreground">
                Stay informed with industry trends and best practices in managing talent effectively. 
                Our insights help companies build stronger and more adaptable teams.
              </p>
            </div>
          </div>
        </section>

        {/* Services Section */}
        <section className="py-16 md:py-24">
          <div className="container mx-auto px-4">
            <h2 className="text-3xl md:text-4xl font-bold text-center mb-12 text-foreground">
              Our Services
            </h2>
            
            <div className="space-y-8 max-w-5xl mx-auto">
              {services.map((service, index) => (
                <Card key={index} className="overflow-hidden hover:shadow-lg transition-all duration-300">
                  <CardHeader className="bg-secondary/30">
                    <div className="flex items-start gap-4">
                      <div className="h-12 w-12 rounded-lg bg-primary/10 flex items-center justify-center flex-shrink-0">
                        <service.icon className="h-6 w-6 text-primary" />
                      </div>
                      <div>
                        <CardTitle className="text-2xl mb-2">{service.title}</CardTitle>
                      </div>
                    </div>
                  </CardHeader>
                  <CardContent className="pt-6">
                    <p className="text-muted-foreground mb-4 leading-relaxed">
                      {service.description}
                    </p>
                    <div className="flex flex-wrap gap-2">
                      {service.features.map((feature, i) => (
                        <span key={i} className="px-3 py-1 bg-primary/10 text-primary text-sm rounded-full">
                          {feature}
                        </span>
                      ))}
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>

            <div className="text-center mt-12">
              <Button size="lg" asChild>
                <a href="#subscribe">Get Started</a>
              </Button>
            </div>
          </div>
        </section>

        {/* Testimonial */}
        <section className="py-16 bg-muted/30">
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
                    — Satisfied Client
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>
        </section>

        <div id="subscribe">
          <SubscribeForm />
        </div>
      </main>

      <Footer />
    </div>
  );
};

export default Expertise;
