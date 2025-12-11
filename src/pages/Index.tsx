import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { ArrowRight, Target, Users, TrendingUp, Award, Package, Building, Car, Banknote, BookOpen, ShoppingBag, ShoppingCart, Microscope } from "lucide-react";
import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import SubscribeForm from "@/components/SubscribeForm";
import teamImage from "@/images/team 3.jpeg";
import backgroundImage from "@/images/home2.png";
import coreValuesImage from "@/images/core2.png";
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
      icon: Package,
      title: "FMCG",
      description: "Fast Moving Consumer Goods",
      route: "/industries/fmcg"
    },
    {
      icon: Microscope,
      title: "Pharma",
      description: "Pharmaceuticals & Healthcare",
      route: "/industries/pharma"
    },
    {
      icon: BookOpen,
      title: "Education",
      description: "Education & Training",
      route: "/industries/education"
    },
    {
      icon: ShoppingBag,
      title: "Consumer",
      description: "Consumer Products & Services",
      route: "/industries/consumer"
    },
    {
      icon: ShoppingCart,
      title: "Retail",
      description: "Retail & E-commerce",
      route: "/industries/retail"
    },
    {
      icon: Car,
      title: "Automobile",
      description: "Automotive & Manufacturing",
      route: "/industries/automobile"
    },
    {
      icon: Building,
      title: "Construction",
      description: "Construction & Infrastructure",
      route: "/industries/construction"
    },
    {
      icon: Banknote,
      title: "Financial Services",
      description: "Banking & Financial Services",
      route: "/industries/finance"
    }
  ];

  const values = [
    {
      title: "Integrity & Ethics",
      tagline: "Guided by honesty, driven by principles."
    },
    {
      title: "Innovation & Excellence",
      tagline: "Innovating with AI, excelling with purpose."
    },
    {
      title: "Diversity & Inclusion",
      tagline: "Strength in diversity, success through inclusion."
    },
    {
      title: "Client Satisfaction & Collaborative Approach",
      tagline: "Partnering with clients, delivering satisfaction through teamwork."
    }
  ];

  return (
    <div className="min-h-screen flex flex-col">
      <Navigation />

      <main className="flex-1">
        {/* Hero Section */}
        <section className="relative min-h-[65vh] flex items-center justify-center py-3 md:py-6 lg:py-8 overflow-hidden">
          {/* Background Image */}
          <div
            className="absolute inset-0 bg-cover bg-center bg-no-repeat"
            style={{
              backgroundImage: `url(${backgroundImage})`,
              backgroundPosition: "center 30%",
              backgroundSize: "cover"
            }}
          ></div>

          {/* Dark overlay for professional look and text readability */}
          <div className="absolute inset-0 bg-gradient-to-br from-black/50 via-slate-900/40 to-black/50"></div>
          <div className="absolute inset-0 bg-gradient-to-t from-black/30 via-transparent to-transparent"></div>

          {/* Background Elements */}
          <div className="absolute inset-0 pattern-dots opacity-5"></div>

          {/* Floating Elements */}
          <div className="absolute top-12 left-8 w-14 h-14 bg-gradient-to-br from-primary/20 to-accent/20 rounded-full animate-float"></div>
          <div className="absolute top-20 right-12 w-10 h-10 bg-gradient-to-br from-accent/20 to-primary/20 rounded-full animate-float" style={{ animationDelay: '2s' }}></div>
          <div className="absolute bottom-12 left-1/4 w-8 h-8 bg-gradient-to-br from-accent/20 to-primary/20 rounded-full animate-float" style={{ animationDelay: '4s' }}></div>

          <div className="container mx-auto px-4 relative z-10">
            <div className="max-w-5xl mx-auto text-center space-y-3 animate-fade-in">
              <div className="inline-flex items-center px-4 py-2 rounded-full bg-black/40 backdrop-blur-md border border-white/30 mb-2 shadow-lg">
                <span className="text-sm font-medium text-white drop-shadow-md">✨ Connecting Talent With Opportunities</span>
              </div>

              <h1 className="text-3xl md:text-4xl lg:text-5xl font-bold tracking-tight leading-tight">
                <span className="text-white drop-shadow-[0_4px_12px_rgba(0,0,0,1)] font-extrabold">Connecting</span>
                <br />
                <span className="text-white drop-shadow-[0_4px_12px_rgba(0,0,0,1)] font-extrabold [text-shadow:_0_0_40px_rgb(255_255_255_/_80%),_0_4px_12px_rgb(0_0_0)]">Talent</span>
                <br />
                <span className="text-white text-2xl md:text-3xl lg:text-4xl drop-shadow-[0_4px_12px_rgba(0,0,0,1)] font-extrabold">With</span>
                <br />
                <span className="text-white drop-shadow-[0_4px_12px_rgba(0,0,0,1)] font-extrabold [text-shadow:_0_0_40px_rgb(255_255_255_/_80%),_0_4px_12px_rgb(0_0_0)]">Opportunities</span>
              </h1>

              <p className="text-base md:text-lg lg:text-xl text-white max-w-3xl mx-auto leading-relaxed font-medium drop-shadow-[0_3px_8px_rgba(0,0,0,1)]">
                We help in seamlessly connecting professionals with the right career opportunities for
                <span className="text-white font-bold drop-shadow-[0_2px_6px_rgba(0,0,0,1)]"> growth</span> and
                <span className="text-white font-bold drop-shadow-[0_2px_6px_rgba(0,0,0,1)]"> success</span>.
              </p>

              <div className="flex justify-center pt-4">
                <Button size="default" asChild className="px-6 py-2 bg-gradient-to-r from-primary to-accent hover:from-primary/90 hover:to-accent/90 shadow-lg hover:shadow-xl transition-all duration-300 group">
                  <Link to="/expertise">
                    Learn More
                    <ArrowRight className="ml-2 h-4 w-4 group-hover:translate-x-1 transition-transform" />
                  </Link>
                </Button>
              </div>

              {/* Stats Section */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-4 pt-6 border-t border-white/20">
                <div className="space-y-2">
                  <div className="text-3xl md:text-4xl lg:text-5xl font-extrabold text-white drop-shadow-lg" style={{ textShadow: '0 0 10px rgba(255, 255, 255, 0.5), 0 0 10px rgba(255, 255, 255, 0.3)' }}>50+</div>
                  <div className="text-sm text-white font-medium drop-shadow-md">Partner Companies</div>
                </div>
                <div className="space-y-2">
                  <div className="text-3xl md:text-4xl lg:text-5xl font-extrabold text-white drop-shadow-lg" style={{ textShadow: '0 0 10px rgba(255, 255, 255, 0.5), 0 0 20px rgba(255, 255, 255, 0.3)' }}>98%</div>
                  <div className="text-sm text-white font-medium drop-shadow-md">Client Satisfaction</div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* About Section */}
        <section className="py-8 md:py-12 relative overflow-hidden">
          <div className="absolute inset-0 pattern-grid opacity-20"></div>
          <div className="absolute inset-0 bg-gradient-to-r from-transparent via-muted/20 to-transparent"></div>

          <div className="container mx-auto px-4 relative">
            <div className="max-w-5xl mx-auto">
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
                <div className="space-y-8">
                  <div className="space-y-4">
                    <h2 className="text-2xl md:text-3xl lg:text-4xl font-bold leading-tight">
                      About Our
                      <span className="gradient-text"> Team</span> and
                      <span className="gradient-text"> Approach</span>
                    </h2>
                    <div className="w-20 h-1 bg-gradient-to-r from-primary to-accent rounded-full"></div>
                  </div>

                  <p className="text-base md:text-lg text-muted-foreground leading-relaxed">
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
                      <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent rounded-2xl"></div>
                      <div className="absolute bottom-6 left-6 right-6 text-center space-y-2">
                        <div className="text-xl font-bold text-white drop-shadow-lg">Expert Team</div>
                        <div className="text-sm text-white/95 drop-shadow-lg">15+ Years Experience</div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Industry Specialisations Section */}
        <section className="py-6 md:py-8 relative overflow-hidden">
          <div className="absolute inset-0 pattern-dots opacity-5"></div>

          <div className="container mx-auto px-4 relative">
            <div className="text-center space-y-3 mb-8 animate-fade-in">
              <div className="inline-flex items-center px-3 py-1.5 rounded-full badge-cool mb-3">
                <span className="text-xs font-medium gradient-text">Industry Expertise</span>
              </div>

              <h2 className="text-xl md:text-2xl lg:text-3xl font-bold leading-tight">
                Industry
                <span className="gradient-text"> Specialization</span>
              </h2>

              <p className="text-sm md:text-base text-muted-foreground max-w-4xl mx-auto leading-relaxed">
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
                <CarouselContent className="-ml-2 md:-ml-3">
                  {industrySpecializations.map((industry, index) => (
                    <CarouselItem key={index} className="pl-2 md:pl-3 basis-1/2 md:basis-1/3 lg:basis-1/4">
                      <Link to={industry.route}>
                        <Card
                          className="h-full hover-lift bg-gradient-to-br from-card via-card to-muted/20 border border-border/50 animate-slide-up group cursor-pointer"
                          style={{ animationDelay: `${index * 0.1}s` }}
                        >
                          <CardContent className="p-4 md:p-5 text-center space-y-3 flex flex-col items-center justify-center min-h-[150px] md:min-h-[160px] relative">
                            <div className="w-12 h-12 md:w-14 md:h-14 bg-gradient-to-br from-primary/20 to-accent/20 rounded-full flex items-center justify-center group-hover:scale-110 group-hover:shadow-lg group-hover:shadow-primary/25 transition-all duration-300">
                              <industry.icon className="h-6 w-6 md:h-7 md:w-7 text-primary group-hover:text-accent transition-colors" />
                            </div>

                            <div className="space-y-1">
                              <h3 className="text-base md:text-lg font-bold text-foreground group-hover:gradient-text transition-all duration-300">
                                {industry.title}
                              </h3>
                              <p className="text-muted-foreground group-hover:text-foreground/80 transition-colors text-xs md:text-sm">
                                {industry.description}
                              </p>
                            </div>

                            {/* Click indicator */}
                            <div className="absolute bottom-3 right-3 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                              <div className="w-5 h-5 bg-gradient-to-br from-primary to-accent rounded-full flex items-center justify-center shadow-lg">
                                <ArrowRight className="h-2.5 w-2.5 text-white" />
                              </div>
                            </div>
                          </CardContent>
                        </Card>
                      </Link>
                    </CarouselItem>
                  ))}
                </CarouselContent>
                <CarouselPrevious className="-left-3 md:-left-4" />
                <CarouselNext className="-right-3 md:-right-4" />
              </Carousel>
            </div>
          </div>
        </section>


        {/* Services Section */}
        <section className="py-8 md:py-12 relative overflow-hidden">
          <div className="absolute inset-0 pattern-dots opacity-5"></div>

          <div className="container mx-auto px-4 relative">
            <div className="text-center space-y-4 mb-12 animate-fade-in">
              <div className="inline-flex items-center px-4 py-2 rounded-full bg-gradient-to-r from-accent/10 to-primary/10 border border-accent/20 mb-4">
                <span className="text-sm font-medium text-accent">Our Services</span>
              </div>

              <h2 className="text-2xl md:text-3xl lg:text-4xl font-bold leading-tight">
                Expertise In
                <span className="gradient-text"> Talent Management</span>
              </h2>

              <p className="text-base md:text-lg text-muted-foreground max-w-3xl mx-auto leading-relaxed">
                Comprehensive solutions to help organizations build stronger and more adaptable teams
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mt-12">
              {services.map((service, index) => (
                <Card key={index} className="group hover-lift bg-gradient-to-br from-card via-card to-muted/20 border border-border/50 hover:border-primary/30 animate-slide-up overflow-hidden cursor-pointer" style={{ animationDelay: `${index * 0.1}s` }}>
                  <Link to={`/expertise#${service.title.toLowerCase().replace(/\s+/g, '-')}`}>
                    <CardContent className="p-6 space-y-4 relative">
                      <div className="absolute top-0 right-0 w-16 h-16 bg-gradient-to-bl from-primary/5 to-transparent rounded-bl-full"></div>

                      <div className="relative z-10">
                        <div className="h-12 w-12 rounded-xl bg-gradient-to-br from-primary/20 to-accent/20 flex items-center justify-center group-hover:scale-110 transition-all duration-300 group-hover:shadow-lg group-hover:shadow-primary/25">
                          <service.icon className="h-6 w-6 text-primary group-hover:text-accent transition-colors" />
                        </div>

                        <h3 className="text-lg font-bold text-foreground mt-4 mb-3 group-hover:gradient-text transition-all duration-300">
                          {service.title}
                        </h3>

                        <p className="text-sm text-muted-foreground leading-relaxed group-hover:text-foreground/80 transition-colors">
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

            <div className="text-center mt-12 animate-fade-in" style={{ animationDelay: '0.6s' }}>
              <Button size="default" asChild className="px-6 py-2 bg-gradient-to-r from-primary to-accent hover:from-primary/90 hover:to-accent/90 shadow-lg hover:shadow-xl transition-all duration-300 group">
                <Link to="/expertise">
                  View All Services
                  <ArrowRight className="ml-2 h-4 w-4 group-hover:translate-x-1 transition-transform" />
                </Link>
              </Button>
            </div>
          </div>
        </section>

        {/* Values Section */}
        <section className="py-12 md:py-16 relative overflow-hidden bg-gradient-to-b from-background to-muted/20">
          <div className="absolute inset-0 pattern-dots opacity-5"></div>

          <div className="container mx-auto px-4 relative">
            <div className="max-w-7xl mx-auto">
              {/* Header */}
              <div className="text-center space-y-4 mb-12 animate-fade-in">
                <div className="inline-flex items-center px-4 py-2 rounded-full badge-cool mb-4">
                  <Award className="h-4 w-4 mr-2 text-primary" />
                  <span className="text-sm font-medium gradient-text">Our Values</span>
                </div>

                <h2 className="text-2xl md:text-3xl lg:text-4xl font-bold leading-tight">
                  Core
                  <span className="gradient-text"> Values</span>
                </h2>

                <p className="text-lg md:text-xl text-muted-foreground max-w-3xl mx-auto leading-relaxed">
                  The principles that guide every decision and action we take
                </p>
              </div>

              {/* Main Content */}
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
                {/* Core Values Image */}
                <div className="relative animate-slide-up order-2 lg:order-1">
                  <div className="relative rounded-2xl overflow-hidden bg-gradient-to-br from-primary/10 via-accent/5 to-primary/10 p-8 md:p-12">
                    <img
                      src={coreValuesImage}
                      alt="Core Values - Integrity, Innovation, Diversity, Client Satisfaction"
                      className="w-full h-auto object-contain drop-shadow-2xl"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-background/20 to-transparent pointer-events-none"></div>
                  </div>

                  {/* Decorative elements */}
                  <div className="absolute -top-4 -left-4 w-20 h-20 bg-gradient-to-br from-primary/20 to-accent/20 rounded-full blur-2xl"></div>
                  <div className="absolute -bottom-4 -right-4 w-20 h-20 bg-gradient-to-br from-accent/20 to-primary/20 rounded-full blur-2xl"></div>
                </div>

                {/* Values List */}
                <div className="space-y-6 animate-slide-up order-1 lg:order-2" style={{ animationDelay: '0.2s' }}>
                  {values.map((value, index) => (
                    <Card
                      key={index}
                      className="group hover-lift bg-gradient-to-br from-card via-card to-muted/20 border border-border/50 hover:border-primary/30 transition-all duration-300 overflow-hidden"
                      style={{ animationDelay: `${index * 0.1}s` }}
                    >
                      <CardContent className="p-6 relative">
                        {/* Background decoration */}
                        <div className="absolute top-0 right-0 w-24 h-24 bg-gradient-to-bl from-primary/5 to-transparent rounded-bl-full opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>

                        <div className="relative space-y-2">
                          <div className="flex items-start gap-3">
                            <div className="w-2 h-2 bg-gradient-to-r from-primary to-accent rounded-full mt-2 flex-shrink-0"></div>
                            <div className="flex-1 space-y-2">
                              <h3 className="text-lg md:text-xl font-bold text-foreground group-hover:gradient-text transition-all duration-300">
                                {value.title}
                              </h3>
                              <p className="text-sm md:text-base text-muted-foreground leading-relaxed group-hover:text-foreground/80 transition-colors italic">
                                "{value.tagline}"
                              </p>
                            </div>
                          </div>
                        </div>

                        {/* Hover indicator */}
                        <div className="absolute bottom-4 right-4 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                          <div className="w-8 h-8 bg-gradient-to-br from-primary to-accent rounded-full flex items-center justify-center shadow-lg">
                            <Award className="h-4 w-4 text-white" />
                          </div>
                        </div>
                      </CardContent>
                    </Card>
                  ))}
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
