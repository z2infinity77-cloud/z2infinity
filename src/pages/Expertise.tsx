import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Target, Users, LineChart, Sparkles, ArrowRight, CheckCircle, TrendingUp, Award } from "lucide-react";
import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import SubscribeForm from "@/components/SubscribeForm";
import expertImage from "@/images/experties 15.png";
import talentAcquisitionImage from "@/images/talent aq.png";
import executiveSearchImage from "@/images/executive search.png";
import recruitmentInsightsImage from "@/images/requ.png";
import employmentBrandingImage from "@/images/emplyer brand.png";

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
        <section className="relative min-h-[85vh] flex items-center justify-center py-3 md:py-6 lg:py-8 overflow-hidden">
          {/* Background Image */}
          <div
            className="absolute inset-0 bg-cover bg-center bg-no-repeat"
            style={{
              backgroundImage: `url(${expertImage})`,
              backgroundPosition: "center top",
              backgroundSize: "cover"
            }}
          ></div>
          {/* Subtle overlay for text readability */}
          <div className="absolute inset-0 bg-gradient-to-b from-black/40 via-black/30 to-black/40"></div>

          {/* Background Elements */}
          <div className="absolute inset-0 pattern-dots opacity-5"></div>

          {/* Floating Elements */}
          <div className="absolute top-12 left-8 w-14 h-14 bg-gradient-to-br from-primary/20 to-accent/20 rounded-full animate-float"></div>
          <div className="absolute top-20 right-12 w-10 h-10 bg-gradient-to-br from-accent/20 to-primary/20 rounded-full animate-float" style={{animationDelay: '2s'}}></div>
          <div className="absolute bottom-12 left-1/4 w-8 h-8 bg-gradient-to-br from-accent/20 to-primary/20 rounded-full animate-float" style={{animationDelay: '4s'}}></div>

          <div className="container mx-auto px-4 relative">
            <div className="max-w-5xl mx-auto text-center space-y-4 animate-fade-in">
              <div className="inline-flex items-center px-4 py-2 rounded-full bg-black/30 backdrop-blur-md border border-white/20 mb-2 shadow-lg">
                <Target className="h-4 w-4 mr-2 text-white" />
                <span className="text-sm font-medium text-white drop-shadow-[0_1px_4px_rgba(0,0,0,0.8)]">Proven Expertise</span>
              </div>

              <h1 className="text-3xl md:text-4xl lg:text-5xl font-bold tracking-tight leading-tight">
                <span className="text-white drop-shadow-[0_4px_12px_rgba(0,0,0,1)] font-extrabold">Our</span>
                <br />
                <span className="text-white drop-shadow-[0_4px_12px_rgba(0,0,0,1)] font-extrabold [text-shadow:_0_0_40px_rgb(255_255_255_/_80%),_0_4px_12px_rgb(0_0_0)]">Expertise</span>
              </h1>

              <p className="text-base md:text-lg lg:text-xl text-white max-w-3xl mx-auto leading-relaxed font-medium drop-shadow-[0_3px_8px_rgba(0,0,0,1)]">
                Stay informed with industry trends and best practices in managing talent effectively. Our insights help companies build <span className="text-white font-bold drop-shadow-[0_2px_6px_rgba(0,0,0,1)]">stronger</span> and more
                <span className="text-white font-bold drop-shadow-[0_2px_6px_rgba(0,0,0,1)]"> adaptable teams</span>.
              </p>

              {/* Stats Section */}
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-12 pt-12 border-t border-border/50">
                {stats.map((stat, index) => (
                  <div key={index} className="space-y-2 animate-fade-in" style={{animationDelay: `${index * 0.2}s`}}>
                    <div className="flex items-center justify-center mb-2">
                      <stat.icon className="h-6 w-6 text-white mr-3 drop-shadow-[0_1px_4px_rgba(0,0,0,0.8)]" />
                    </div>
                    <div className="text-2xl md:text-3xl font-extrabold text-white drop-shadow-[0_2px_6px_rgba(0,0,0,0.8)]">{stat.value}</div>
                    <div className="text-sm text-white drop-shadow-[0_1px_4px_rgba(0,0,0,0.7)]">{stat.label}</div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* Services Section */}
        <section className="py-8 md:py-12 relative overflow-hidden">
          <div className="absolute inset-0 pattern-dots opacity-5"></div>

          <div className="container mx-auto px-4 relative">
            <div className="text-center space-y-4 mb-12 animate-fade-in">
              <div className="inline-flex items-center px-4 py-2 rounded-full badge-cool mb-4">
                <span className="text-sm font-medium gradient-text">Our Services</span>
              </div>

              <h2 className="text-2xl md:text-3xl lg:text-4xl font-bold leading-tight">
                Comprehensive
                <span className="gradient-text"> Solutions</span>
              </h2>

              <p className="text-base md:text-lg text-muted-foreground max-w-3xl mx-auto leading-relaxed">
                From talent acquisition to employment branding, we offer end-to-end solutions for your HR needs
              </p>
            </div>

            <div className="space-y-12 max-w-6xl mx-auto">
              {services.map((service, index) => (
                <div key={index} id={service.title.toLowerCase().replace(/\s+/g, '-')} className="bg-gradient-to-br from-primary/20 via-accent/20 to-primary/20 rounded-3xl p-4 md:p-5 animate-pulse-glow animate-slide-up scroll-mt-24" style={{animationDelay: `${index * 0.2}s`}}>
                  <Card className="overflow-hidden hover-lift bg-gradient-to-br from-card via-card to-muted/20 border-0 rounded-2xl shadow-xl">
                    <div className="grid md:grid-cols-3 gap-0">
                      <div className={`md:col-span-1 flex flex-col justify-center ${["Talent Acquisition", "Executive Search", "Recruitment Insights", "Employment Branding"].includes(service.title) ? "" : "p-6 md:p-8 bg-gradient-to-br from-primary/5 to-accent/5"}`}>
                        {service.title === "Talent Acquisition" ? (
                          <div className="w-full h-[400px] overflow-hidden bg-white flex items-center justify-center">
                            <img
                              src={talentAcquisitionImage}
                              alt="Talent Acquisition"
                              className="w-full h-full object-cover object-top"
                            />
                          </div>
                        ) : service.title === "Executive Search" ? (
                          <div className="w-full h-[400px] overflow-hidden bg-white flex items-center justify-center">
                            <img
                              src={executiveSearchImage}
                              alt="Executive Search"
                              className="w-full h-full object-cover object-center"
                            />
                          </div>
                        ) : service.title === "Recruitment Insights" ? (
                          <div className="w-full h-[400px] overflow-hidden bg-white flex items-center justify-center">
                            <img
                              src={recruitmentInsightsImage}
                              alt="Recruitment Insights"
                              className="w-full h-full object-cover object-top"
                            />
                          </div>
                        ) : service.title === "Employment Branding" ? (
                          <div className="w-full h-[400px] overflow-hidden bg-white flex items-center justify-center">
                            <img
                              src={employmentBrandingImage}
                              alt="Employment Branding"
                              className="w-full h-full object-cover object-top"
                            />
                          </div>
                        ) : (
                          <div className="text-center space-y-4">
                            <div className="w-16 h-16 bg-gradient-to-br from-primary to-accent rounded-xl flex items-center justify-center mx-auto shadow-lg">
                              <service.icon className="h-8 w-8 text-white" />
                            </div>
                            <div className="space-y-2">
                              <h3 className="text-lg font-bold gradient-text">{service.title}</h3>
                            </div>
                          </div>
                        )}
                      </div>
                      <div className="md:col-span-2 p-6 md:p-8">
                        <CardContent className="p-0 space-y-4">
                          <p className="text-base text-muted-foreground leading-relaxed">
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
                </div>
              ))}
            </div>

            <div className="text-center mt-12 animate-fade-in" style={{animationDelay: '0.8s'}}>
              <Button size="default" className="px-6 py-2 bg-gradient-to-r from-primary to-accent hover:from-primary/90 hover:to-accent/90 shadow-lg hover:shadow-xl transition-all duration-300 group">
                Get Started Today
                <ArrowRight className="ml-2 h-4 w-4 group-hover:translate-x-1 transition-transform" />
              </Button>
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
