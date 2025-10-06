import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Target, Users, LineChart, Sparkles, ArrowRight, CheckCircle, TrendingUp, Award } from "lucide-react";
import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import SubscribeForm from "@/components/SubscribeForm";

const Expertise = () => {
  const services = [
    {
      icon: Target,
      title: "Talent Acquisition",
      description: "At Z2Infinity, we are distinctively designed to meet the evolving demands of both corporates and startups. We blend deep industry insight, data-driven methodologies, and a keen understanding of cultural fit to deliver candidates who not only meet technical requirements but also accelerate business transformation.",
      features: ["Cultural fit assessment", "Data-driven selection", "Industry expertise"],
      results: "95% retention rate",
      clients: "200+ companies"
    },
    {
      icon: Users,
      title: "Executive Search",
      description: "Executive Search is our specialty. We take pride in having developed an extensive network of professionals serving in the mid-senior, senior and leadership positions.",
      features: ["Leadership placement", "Extensive network", "Strategic matching"],
      results: "98% success rate",
      clients: "150+ placements"
    },
    {
      icon: LineChart,
      title: "Recruitment Insights",
      description: "HR consulting for staffing and recruitment involves working with organizations to provide expert advice, guidance, and support in the areas of staffing and recruitment.",
      features: ["Expert consulting", "Process optimization", "Strategic guidance"],
      results: "40% faster hiring",
      clients: "300+ consultations"
    },
    {
      icon: Sparkles,
      title: "Employment Branding",
      description: "Employment Branding is as necessary as any other form of branding in today's age. We help our clients build a strong talent brand by way of using PR/Advertising/Social media.",
      features: ["Brand development", "Social media strategy", "Employer positioning"],
      results: "3x more applications",
      clients: "50+ brands built"
    }
  ];

  const stats = [
    { icon: Target, value: "500+", label: "Successful Projects" },
    { icon: Award, value: "98%", label: "Client Satisfaction" },
    { icon: TrendingUp, value: "15+", label: "Years Experience" }
  ];

  return (
    <div className="min-h-screen flex flex-col">
      <Navigation />
      
      <main className="flex-1">
        {/* Hero Section */}
        <section className="relative py-8 md:py-16 lg:py-20 overflow-hidden">
          {/* Background Elements */}
          <div className="absolute inset-0 pattern-dots opacity-30"></div>
          <div className="absolute inset-0 bg-gradient-to-br from-primary/10 via-accent/8 to-purple-500/5"></div>

          {/* Floating Elements */}
          <div className="absolute top-12 left-8 w-14 h-14 bg-gradient-to-br from-primary/20 to-accent/20 rounded-full animate-float"></div>
          <div className="absolute top-20 right-12 w-10 h-10 bg-gradient-to-br from-accent/20 to-purple-500/20 rounded-full animate-float" style={{animationDelay: '2s'}}></div>
          <div className="absolute bottom-12 left-1/4 w-8 h-8 bg-gradient-to-br from-purple-500/20 to-primary/20 rounded-full animate-float" style={{animationDelay: '4s'}}></div>

          <div className="container mx-auto px-4 relative">
            <div className="max-w-5xl mx-auto text-center space-y-8 animate-fade-in">
              <div className="inline-flex items-center px-4 py-2 rounded-full bg-gradient-to-r from-primary/10 to-accent/10 border border-primary/20 mb-6">
                <Target className="h-4 w-4 mr-2 text-primary" />
                <span className="text-sm font-medium gradient-text">Proven Expertise</span>
              </div>

              <h1 className="text-5xl md:text-7xl lg:text-8xl font-bold tracking-tight leading-tight">
                <span className="text-foreground">Our</span>
                <br />
                <span className="gradient-text">Expertise</span>
              </h1>

              <p className="text-xl md:text-2xl lg:text-3xl text-muted-foreground max-w-3xl mx-auto leading-relaxed font-light">
                Stay informed with industry trends and best practices in managing talent effectively.
                Our insights help companies build <span className="text-primary font-semibold">stronger</span> and more
                <span className="text-accent font-semibold"> adaptable teams</span>.
              </p>

              {/* Stats Section */}
              <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mt-16 pt-16 border-t border-border/50">
                {stats.map((stat, index) => (
                  <div key={index} className="space-y-2 animate-fade-in" style={{animationDelay: `${index * 0.2}s`}}>
                    <div className="flex items-center justify-center mb-2">
                      <stat.icon className="h-8 w-8 text-primary mr-3" />
                    </div>
                    <div className="text-3xl md:text-4xl font-bold gradient-text">{stat.value}</div>
                    <div className="text-muted-foreground">{stat.label}</div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* Services Section */}
        <section className="py-12 md:py-16 relative overflow-hidden">
          <div className="absolute inset-0 pattern-dots opacity-20"></div>

          <div className="container mx-auto px-4 relative">
            <div className="text-center space-y-6 mb-16 animate-fade-in">
              <div className="inline-flex items-center px-4 py-2 rounded-full bg-gradient-to-r from-accent/10 to-primary/10 border border-accent/20 mb-4">
                <span className="text-sm font-medium text-accent">Our Services</span>
              </div>

              <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold leading-tight">
                Comprehensive
                <span className="gradient-text"> Solutions</span>
              </h2>

              <p className="text-xl md:text-2xl text-muted-foreground max-w-3xl mx-auto leading-relaxed">
                From talent acquisition to employment branding, we offer end-to-end solutions for your HR needs
              </p>
            </div>

            <div className="space-y-12 max-w-6xl mx-auto">
              {services.map((service, index) => (
                <Card key={index} className="overflow-hidden hover-lift bg-gradient-to-br from-card via-card to-muted/20 border border-border/50 animate-slide-up" style={{animationDelay: `${index * 0.2}s`}}>
                  <div className="grid md:grid-cols-3 gap-0">
                    <div className="md:col-span-1 p-8 md:p-12 flex flex-col justify-center bg-gradient-to-br from-primary/5 to-accent/5">
                      <div className="text-center space-y-6">
                        <div className="w-20 h-20 bg-gradient-to-br from-primary to-accent rounded-2xl flex items-center justify-center mx-auto shadow-lg">
                          <service.icon className="h-10 w-10 text-white" />
                        </div>
                        <div className="space-y-2">
                          <h3 className="text-2xl font-bold gradient-text">{service.title}</h3>
                          <div className="space-y-1 text-sm text-muted-foreground">
                            <div className="font-semibold text-primary">{service.results}</div>
                            <div>{service.clients}</div>
                          </div>
                        </div>
                      </div>
                    </div>
                    <div className="md:col-span-2 p-8 md:p-12">
                      <CardContent className="p-0 space-y-6">
                        <p className="text-lg text-muted-foreground leading-relaxed">
                          {service.description}
                        </p>

                        <div className="space-y-4">
                          <h4 className="font-semibold text-foreground flex items-center">
                            <CheckCircle className="h-5 w-5 mr-2 text-primary" />
                            Key Features:
                          </h4>
                          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                            {service.features.map((feature, i) => (
                              <div key={i} className="flex items-center text-muted-foreground">
                                <div className="w-2 h-2 bg-primary rounded-full mr-3"></div>
                                <span>{feature}</span>
                              </div>
                            ))}
                          </div>
                        </div>

                        <Button className="bg-gradient-to-r from-primary to-accent hover:from-primary/90 hover:to-accent/90 shadow-lg hover:shadow-xl transition-all duration-300 group mt-6">
                          Learn More
                          <ArrowRight className="ml-2 h-5 w-5 group-hover:translate-x-1 transition-transform" />
                        </Button>
                      </CardContent>
                    </div>
                  </div>
                </Card>
              ))}
            </div>

            <div className="text-center mt-16 animate-fade-in" style={{animationDelay: '0.8s'}}>
              <Button size="lg" className="px-8 py-4 bg-gradient-to-r from-primary to-accent hover:from-primary/90 hover:to-accent/90 shadow-lg hover:shadow-xl transition-all duration-300 group">
                Get Started Today
                <ArrowRight className="ml-2 h-5 w-5 group-hover:translate-x-1 transition-transform" />
              </Button>
            </div>
          </div>
        </section>

        {/* Testimonial */}
        <section className="py-12 md:py-16 relative overflow-hidden">
          <div className="absolute inset-0 bg-gradient-to-br from-secondary/20 via-muted/20 to-primary/5"></div>
          <div className="absolute inset-0 pattern-dots opacity-10"></div>

          {/* Decorative Elements */}
          <div className="absolute top-8 left-8 w-24 h-24 bg-gradient-to-br from-accent/10 to-primary/10 rounded-full animate-float"></div>
          <div className="absolute bottom-8 right-8 w-20 h-20 bg-gradient-to-br from-primary/10 to-purple-500/10 rounded-full animate-float" style={{animationDelay: '3s'}}></div>

          <div className="container mx-auto px-4 relative">
            <div className="max-w-5xl mx-auto">
              <div className="text-center mb-16 animate-fade-in">
                <div className="inline-flex items-center px-4 py-2 rounded-full bg-gradient-to-r from-purple-500/10 to-accent/10 border border-purple-500/20 mb-4">
                  <span className="text-sm font-medium text-purple-600">Client Success</span>
                </div>
                <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-6">
                  What Our
                  <span className="gradient-text"> Clients Say</span>
                </h2>
                <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
                  Don't just take our word for it - hear from the organizations we've helped transform
                </p>
              </div>

              <Card className="overflow-hidden hover-lift bg-gradient-to-br from-card via-card to-secondary/20 border border-border/50 shadow-xl animate-slide-up">
                <CardContent className="p-8 md:p-12 space-y-6">
                  <div className="flex text-yellow-500 mb-6">
                    {[...Array(5)].map((_, i) => (
                      <svg key={i} className="h-8 w-8 fill-current" viewBox="0 0 20 20">
                        <path d="M10 15l-5.878 3.09 1.123-6.545L.489 6.91l6.572-.955L10 0l2.939 5.955 6.572.955-4.756 4.635 1.123 6.545z" />
                      </svg>
                    ))}
                  </div>

                  <blockquote className="text-2xl md:text-3xl font-medium text-foreground leading-relaxed mb-6">
                    "A fantastic experience! Their expertise in identifying top talent transformed our team.
                    The hiring process was smooth and highly effective."
                  </blockquote>

                  <div className="flex items-center gap-4">
                    <div className="w-12 h-12 bg-gradient-to-br from-primary to-accent rounded-full flex items-center justify-center">
                      <span className="text-white font-semibold text-lg">SC</span>
                    </div>
                    <div>
                      <div className="font-semibold text-foreground">Sarah Chen</div>
                      <div className="text-muted-foreground">CTO, TechCorp Inc.</div>
                    </div>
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
