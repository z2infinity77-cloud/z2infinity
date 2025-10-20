import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { ArrowRight, Target, Users, TrendingUp, Award, ShoppingCart, HardHat, Car, DollarSign, GraduationCap, ShoppingBag, Store, Pill } from "lucide-react";
import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import SubscribeForm from "@/components/SubscribeForm";
import teamImage from "@/assets/team meeting -1.png";
import { Carousel, CarouselContent, CarouselItem, CarouselNext, CarouselPrevious } from "@/components/ui/carousel";
import Autoplay from "embla-carousel-autoplay";
import { useRef } from "react";

const Index = () => {
  const autoplayRef = useRef(
    Autoplay({ delay: 3000, stopOnInteraction: true, stopOnMouseEnter: true })
  );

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

  const industrySpecializations = [
    {
      icon: ShoppingCart,
      title: "FMCG",
      description: "Fast Moving Consumer Goods"
    },
    {
      icon: HardHat,
      title: "Construction",
      description: "Construction & Infrastructure"
    },
    {
      icon: Car,
      title: "Automobile",
      description: "Automotive & Manufacturing"
    },
    {
      icon: DollarSign,
      title: "Finance",
      description: "Banking & Financial Services"
    },
    {
      icon: GraduationCap,
      title: "Education",
      description: "Education & Training"
    },
    {
      icon: ShoppingBag,
      title: "Consumer",
      description: "Consumer Products & Services"
    },
    {
      icon: Store,
      title: "Retail",
      description: "Retail & E-commerce"
    },
    {
      icon: Pill,
      title: "Pharma",
      description: "Pharmaceuticals & Healthcare"
    }
  ];

  return (
    <div className="min-h-screen flex flex-col">
      <Navigation />
      
      <main className="flex-1">
        {/* Hero Section */}
        <section className="relative py-4 md:py-8 lg:py-10 overflow-hidden">
          {/* Background Elements */}
          <div className="absolute inset-0 pattern-dots opacity-5"></div>
          <div className="absolute inset-0 bg-gradient-to-br from-primary/10 via-accent/8 to-primary/5"></div>

          {/* Floating Elements */}
          <div className="absolute top-12 left-8 w-14 h-14 bg-gradient-to-br from-primary/20 to-accent/20 rounded-full animate-float"></div>
          <div className="absolute top-20 right-12 w-10 h-10 bg-gradient-to-br from-accent/20 to-primary/20 rounded-full animate-float" style={{animationDelay: '2s'}}></div>
          <div className="absolute bottom-12 left-1/4 w-8 h-8 bg-gradient-to-br from-accent/20 to-primary/20 rounded-full animate-float" style={{animationDelay: '4s'}}></div>

          <div className="container mx-auto px-4 relative">
            <div className="max-w-5xl mx-auto text-center space-y-4 animate-fade-in">
              <div className="inline-flex items-center px-4 py-2 rounded-full badge-cool mb-2">
                <span className="text-sm font-medium gradient-text">✨ Connecting Talent With Opportunities</span>
              </div>

              <h1 className="text-5xl md:text-7xl lg:text-8xl font-bold tracking-tight leading-tight">
                <span className="text-foreground">Connecting</span>
                <br />
                <span className="gradient-text">Talent</span>
                <br />
                <span className="text-foreground text-4xl md:text-6xl lg:text-7xl">With</span>
                <br />
                <span className="gradient-text">Opportunities</span>
              </h1>

              <p className="text-xl md:text-2xl lg:text-3xl text-muted-foreground max-w-3xl mx-auto leading-relaxed font-light">
                We help in seamlessly connecting professionals with the right career opportunities for
                <span className="text-primary font-semibold"> growth</span> and
                <span className="text-accent font-semibold"> success</span>.
              </p>

              <div className="flex flex-col sm:flex-row gap-4 justify-center pt-8">
                <Button size="lg" asChild className="text-lg px-8 py-4 bg-gradient-to-r from-primary to-accent hover:from-primary/90 hover:to-accent/90 shadow-lg hover:shadow-xl transition-all duration-300 group">
                  <Link to="/expertise">
                    Learn More
                    <ArrowRight className="ml-2 h-5 w-5 group-hover:translate-x-1 transition-transform" />
                  </Link>
                </Button>
                <Button size="lg" variant="outline" asChild className="text-lg px-8 py-4 border-2 hover:bg-secondary/50 transition-all duration-300">
                  <Link to="/consultants">Meet Our Team</Link>
                </Button>
              </div>

              {/* Stats Section */}
              <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mt-16 pt-16 border-t border-border/50">
                <div className="space-y-2">
                  <div className="text-3xl md:text-4xl font-bold gradient-text">500+</div>
                  <div className="text-muted-foreground">Successful Placements</div>
                </div>
                <div className="space-y-2">
                  <div className="text-3xl md:text-4xl font-bold gradient-text">50+</div>
                  <div className="text-muted-foreground">Partner Companies</div>
                </div>
                <div className="space-y-2">
                  <div className="text-3xl md:text-4xl font-bold gradient-text">98%</div>
                  <div className="text-muted-foreground">Client Satisfaction</div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* About Section */}
        <section className="py-12 md:py-16 relative overflow-hidden">
          <div className="absolute inset-0 pattern-grid opacity-20"></div>
          <div className="absolute inset-0 bg-gradient-to-r from-transparent via-muted/20 to-transparent"></div>

          <div className="container mx-auto px-4 relative">
            <div className="max-w-5xl mx-auto">
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
                <div className="space-y-8">
                  <div className="space-y-4">
                    <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold leading-tight">
                      About Our
                      <span className="gradient-text"> Team</span> and
                      <span className="gradient-text"> Approach</span>
                    </h2>
                    <div className="w-24 h-1 bg-gradient-to-r from-primary to-accent rounded-full"></div>
                  </div>

                  <p className="text-lg md:text-xl text-muted-foreground leading-relaxed">
                    At Z2Infinity, we blend deep industry insight, data-driven methodologies, and a keen understanding of cultural fit.
                    We're distinctively designed to meet the evolving demands of both corporates and startups, delivering candidates who
                    not only meet technical requirements but also accelerate business transformation.
                  </p>

                  <div className="flex flex-wrap gap-4 pt-4">
                    <div className="flex items-center gap-2 px-4 py-2 bg-primary/10 rounded-full">
                      <div className="w-2 h-2 bg-primary rounded-full"></div>
                      <span className="text-sm font-medium text-primary">Industry Experts</span>
                    </div>
                    <div className="flex items-center gap-2 px-4 py-2 bg-accent/10 rounded-full">
                      <div className="w-2 h-2 bg-accent rounded-full"></div>
                      <span className="text-sm font-medium text-accent">Data-Driven</span>
                    </div>
                    <div className="flex items-center gap-2 px-4 py-2 bg-accent/10 rounded-full">
                      <div className="w-2 h-2 bg-accent rounded-full"></div>
                      <span className="text-sm font-medium text-accent">Cultural Fit</span>
                    </div>
                  </div>
                </div>

                <div className="relative">
                  <div className="aspect-square bg-gradient-to-br from-primary/20 via-accent/20 to-primary/20 rounded-3xl p-8 animate-pulse-glow">
                    <div className="w-full h-full bg-gradient-to-br from-primary/10 to-accent/10 rounded-2xl flex items-center justify-center overflow-hidden">
                      <img
                        src={teamImage}
                        alt="Expert Team - 15+ Years Experience"
                        className="w-full h-full object-cover rounded-2xl"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent rounded-2xl"></div>
                      <div className="absolute bottom-6 left-6 right-6 text-center space-y-2">
                        <div className="text-2xl font-bold text-white drop-shadow-lg">Expert Team</div>
                        <div className="text-sm text-white/90 drop-shadow">15+ Years Experience</div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Industry Specialisations Section */}
        <section className="py-12 md:py-16 relative overflow-hidden">
          <div className="absolute inset-0 pattern-dots opacity-5"></div>

          <div className="container mx-auto px-4 relative">
            <div className="text-center space-y-6 mb-16 animate-fade-in">
              <div className="inline-flex items-center px-4 py-2 rounded-full badge-cool mb-4">
                <span className="text-sm font-medium gradient-text">Industry Expertise</span>
              </div>

              <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold leading-tight">
                Industry
                <span className="gradient-text"> Specialisations</span>
              </h2>

              <p className="text-xl md:text-2xl text-muted-foreground max-w-4xl mx-auto leading-relaxed">
                We recognize that each industry has its own nuances in terms of management style, hiring practices and compensation norms.
                To provide clients with specialized search solutions, Z2Infinity has developed expertise in the following industries
              </p>
            </div>

            <div className="max-w-6xl mx-auto">
              <Carousel
                opts={{
                  align: "start",
                  loop: true,
                }}
                plugins={[autoplayRef.current]}
                className="w-full"
              >
                <CarouselContent className="-ml-4">
                  {industrySpecializations.map((industry, index) => (
                    <CarouselItem key={index} className="pl-4 md:basis-1/2 lg:basis-1/3 xl:basis-1/4">
                      <Card className="h-full hover-lift bg-gradient-to-br from-card via-card to-muted/20 border border-border/50 animate-slide-up group cursor-pointer" style={{animationDelay: `${index * 0.1}s`}}>
                        <CardContent className="p-8 text-center space-y-6 flex flex-col items-center justify-center min-h-[200px]">
                          <div className="w-20 h-20 bg-gradient-to-br from-primary/20 to-accent/20 rounded-full flex items-center justify-center group-hover:scale-110 group-hover:shadow-lg group-hover:shadow-primary/25 transition-all duration-300">
                            <industry.icon className="h-10 w-10 text-primary group-hover:text-accent transition-colors" />
                          </div>

                          <div className="space-y-2">
                            <h3 className="text-2xl font-bold text-foreground group-hover:gradient-text transition-all duration-300">
                              {industry.title}
                            </h3>
                            <p className="text-muted-foreground group-hover:text-foreground/80 transition-colors text-sm">
                              {industry.description}
                            </p>
                          </div>
                        </CardContent>
                      </Card>
                    </CarouselItem>
                  ))}
                </CarouselContent>
                <CarouselPrevious className="-left-4" />
                <CarouselNext className="-right-4" />
              </Carousel>
            </div>
          </div>
        </section>

        {/* Services Section */}
        <section className="py-12 md:py-16 relative overflow-hidden">
          <div className="absolute inset-0 pattern-dots opacity-5"></div>

          <div className="container mx-auto px-4 relative">
            <div className="text-center space-y-6 mb-16 animate-fade-in">
              <div className="inline-flex items-center px-4 py-2 rounded-full bg-gradient-to-r from-accent/10 to-primary/10 border border-accent/20 mb-4">
                <span className="text-sm font-medium text-accent">Our Services</span>
              </div>

              <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold leading-tight">
                Expertise In
                <span className="gradient-text"> Talent Management</span>
              </h2>

              <p className="text-xl md:text-2xl text-muted-foreground max-w-3xl mx-auto leading-relaxed">
                Comprehensive solutions to help organizations build stronger and more adaptable teams
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mt-16">
              {services.map((service, index) => (
                <Card key={index} className="group hover-lift bg-gradient-to-br from-card via-card to-muted/20 border border-border/50 hover:border-primary/30 animate-slide-up overflow-hidden cursor-pointer" style={{animationDelay: `${index * 0.1}s`}}>
                  <Link to={`/expertise#${service.title.toLowerCase().replace(/\s+/g, '-')}`}>
                    <CardContent className="p-8 space-y-6 relative">
                      <div className="absolute top-0 right-0 w-20 h-20 bg-gradient-to-bl from-primary/5 to-transparent rounded-bl-full"></div>

                      <div className="relative z-10">
                        <div className="h-16 w-16 rounded-2xl bg-gradient-to-br from-primary/20 to-accent/20 flex items-center justify-center group-hover:scale-110 transition-all duration-300 group-hover:shadow-lg group-hover:shadow-primary/25">
                          <service.icon className="h-8 w-8 text-primary group-hover:text-accent transition-colors" />
                        </div>

                        <h3 className="text-2xl font-bold text-foreground mt-6 mb-4 group-hover:gradient-text transition-all duration-300">
                          {service.title}
                        </h3>

                        <p className="text-muted-foreground leading-relaxed group-hover:text-foreground/80 transition-colors">
                          {service.description}
                        </p>
                      </div>

                      <div className="absolute bottom-4 right-4 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                        <div className="w-8 h-8 bg-gradient-to-br from-primary to-accent rounded-full flex items-center justify-center">
                          <ArrowRight className="h-4 w-4 text-white" />
                        </div>
                      </div>
                    </CardContent>
                  </Link>
                </Card>
              ))}
            </div>

            <div className="text-center mt-16 animate-fade-in" style={{animationDelay: '0.6s'}}>
              <Button size="lg" asChild className="px-8 py-4 bg-gradient-to-r from-primary to-accent hover:from-primary/90 hover:to-accent/90 shadow-lg hover:shadow-xl transition-all duration-300 group">
                <Link to="/expertise">
                  View All Services
                  <ArrowRight className="ml-2 h-5 w-5 group-hover:translate-x-1 transition-transform" />
                </Link>
              </Button>
            </div>
          </div>
        </section>

        {/* Testimonial Section */}
        <section className="py-12 md:py-16 relative overflow-hidden">
          <div className="absolute inset-0 bg-gradient-to-br from-secondary/20 via-muted/20 to-primary/5"></div>
          <div className="absolute inset-0 pattern-dots opacity-5"></div>

          {/* Decorative Elements */}
          <div className="absolute top-6 left-8 w-20 h-20 bg-gradient-to-br from-accent/10 to-primary/10 rounded-full animate-float"></div>
          <div className="absolute bottom-6 right-8 w-16 h-16 bg-gradient-to-br from-primary/10 to-accent/10 rounded-full animate-float" style={{animationDelay: '3s'}}></div>

          <div className="container mx-auto px-4 relative">
            <div className="max-w-5xl mx-auto">
              <div className="text-center mb-16 animate-fade-in">
                <div className="inline-flex items-center px-4 py-2 rounded-full badge-cool mb-4">
                  <span className="text-sm font-medium gradient-text">Client Success</span>
                </div>
                <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-6">
                  What Our
                  <span className="gradient-text"> Clients Say</span>
                </h2>
                <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
                  Don't just take our word for it - hear from the organizations we've helped transform
                </p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                {/* Main Testimonial */}
                <Card className="md:col-span-2 lg:col-span-2 hover-lift bg-gradient-to-br from-card via-card to-secondary/20 border border-border/50 shadow-xl animate-slide-up">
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

                {/* Additional Testimonials */}
                <div className="space-y-6">
                  <Card className="hover-lift bg-gradient-to-br from-card to-muted/20 border border-border/50 animate-slide-up" style={{animationDelay: '0.2s'}}>
                    <CardContent className="p-6 space-y-4">
                      <div className="flex text-yellow-500 mb-3">
                        {[...Array(5)].map((_, i) => (
                          <svg key={i} className="h-5 w-5 fill-current" viewBox="0 0 20 20">
                            <path d="M10 15l-5.878 3.09 1.123-6.545L.489 6.91l6.572-.955L10 0l2.939 5.955 6.572.955-4.756 4.635 1.123 6.545z" />
                          </svg>
                        ))}
                      </div>
                      <blockquote className="text-lg text-foreground">
                        "Outstanding results and professional service. Highly recommend!"
                      </blockquote>
                      <div className="text-sm text-muted-foreground">— Michael Rodriguez, StartupXYZ</div>
                    </CardContent>
                  </Card>

                  <Card className="hover-lift bg-gradient-to-br from-card to-muted/20 border border-border/50 animate-slide-up" style={{animationDelay: '0.4s'}}>
                    <CardContent className="p-6 space-y-4">
                      <div className="flex text-yellow-500 mb-3">
                        {[...Array(5)].map((_, i) => (
                          <svg key={i} className="h-5 w-5 fill-current" viewBox="0 0 20 20">
                            <path d="M10 15l-5.878 3.09 1.123-6.545L.489 6.91l6.572-.955L10 0l2.939 5.955 6.572.955-4.756 4.635 1.123 6.545z" />
                          </svg>
                        ))}
                      </div>
                      <blockquote className="text-lg text-foreground">
                        "Game-changing partnership. Found perfect candidates quickly."
                      </blockquote>
                      <div className="text-sm text-muted-foreground">— Emily Watson, GrowthCo</div>
                    </CardContent>
                  </Card>
                </div>
              </div>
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
