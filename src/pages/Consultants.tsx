import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Linkedin, Mail, Users, Award, TrendingUp, ArrowRight, Star } from "lucide-react";
import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import SubscribeForm from "@/components/SubscribeForm";
import consultantsImage from "@/images/consult 3.png";

const Consultants = () => {
  const consultants = [
    {
      name: "Sarah Johnson",
      role: "Senior Talent Acquisition Specialist",
      bio: "With over 15 years of experience in executive search and talent acquisition, Sarah has helped numerous Fortune 500 companies build exceptional teams.",
      image: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=400&h=400&fit=crop",
      expertise: ["Executive Search", "Tech Recruitment", "Leadership Hiring"],
      experience: "15+ years",
      clients: "200+ companies",
      rating: 4.9
    },
    {
      name: "Michael Chen",
      role: "Employment Branding Strategist",
      bio: "Michael specializes in creating compelling employer brands that attract top talent. His innovative approaches have transformed recruitment marketing strategies.",
      image: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=400&h=400&fit=crop",
      expertise: ["Employer Branding", "Social Media Strategy", "Content Marketing"],
      experience: "12+ years",
      clients: "150+ brands",
      rating: 4.8
    },
    {
      name: "Emily Rodriguez",
      role: "HR Consulting Lead",
      bio: "Emily brings deep expertise in organizational development and HR strategy, helping companies optimize their talent management processes.",
      image: "https://images.unsplash.com/photo-1580489944761-15a19d654956?w=400&h=400&fit=crop",
      expertise: ["HR Consulting", "Process Optimization", "Change Management"],
      experience: "18+ years",
      clients: "300+ organizations",
      rating: 4.9
    },
    {
      name: "David Patel",
      role: "Executive Search Director",
      bio: "David has an extensive network of C-suite professionals and specializes in placing senior leadership across various industries.",
      image: "https://images.unsplash.com/photo-1519345182560-3f2917c472ef?w=400&h=400&fit=crop",
      expertise: ["C-Suite Placement", "Board Advisory", "Leadership Assessment"],
      experience: "20+ years",
      clients: "100+ executives",
      rating: 4.9
    }
  ];

  const stats = [
    { icon: Users, value: "50+", label: "Expert Consultants" },
    { icon: Award, value: "500+", label: "Successful Projects" },
    { icon: TrendingUp, value: "98%", label: "Client Satisfaction" }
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
            backgroundImage: `url(${consultantsImage})`,
              backgroundPosition: "center 45%",
              backgroundSize: "cover"
          }}
        ></div>

        {/* Background Elements */}
          <div className="absolute inset-0 bg-gradient-to-r from-slate-950/55 via-slate-900/30 to-slate-800/20"></div>
          <div
            className="absolute inset-0"
            style={{
              background: "radial-gradient(circle at center, rgba(255,255,255,0.45) 0%, rgba(15,23,42,0.75) 65%)",
              mixBlendMode: "screen"
            }}
          ></div>
          <div className="absolute inset-0 pattern-dots opacity-5"></div>

          {/* Floating Elements */}
          <div className="absolute top-12 left-8 w-14 h-14 bg-gradient-to-br from-primary/20 to-accent/20 rounded-full animate-float"></div>
          <div className="absolute top-20 right-12 w-10 h-10 bg-gradient-to-br from-accent/20 to-primary/20 rounded-full animate-float" style={{animationDelay: '2s'}}></div>
          <div className="absolute bottom-12 left-1/4 w-8 h-8 bg-gradient-to-br from-accent/20 to-primary/20 rounded-full animate-float" style={{animationDelay: '4s'}}></div>

          <div className="container mx-auto px-4 relative">
            <div className="max-w-5xl mx-auto text-center space-y-4 animate-fade-in">
              <div className="inline-flex items-center px-4 py-2 rounded-full bg-white/10 border border-white/30 backdrop-blur-md mb-2 shadow-lg">
                <Users className="h-4 w-4 mr-2 text-white" />
                <span className="text-sm font-medium text-white">Expert Team</span>
              </div>

              <h1 className="text-3xl md:text-4xl lg:text-5xl font-bold tracking-tight leading-tight">
                <span className="text-white">Meet Our</span>
                <br />
                <span className="gradient-text">Consultants</span>
              </h1>

              <p className="text-base md:text-lg lg:text-xl text-white/90 max-w-3xl mx-auto leading-relaxed font-light">
                Our team of experienced professionals is dedicated to connecting talent with opportunities and
                helping <span className="text-primary font-semibold text-white">organizations thrive</span>.
              </p>

              {/* Stats Section */}
              <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mt-16 pt-16 border-t border-border/50">
                {stats.map((stat, index) => (
                  <div key={index} className="space-y-2 animate-fade-in" style={{animationDelay: `${index * 0.2}s`}}>
                    <div className="flex items-center justify-center mb-2">
                      <stat.icon className="h-8 w-8 text-white mr-3 drop-shadow" />
                    </div>
                    <div className="text-3xl md:text-4xl font-bold text-white drop-shadow-lg">{stat.value}</div>
                    <div className="text-white/80">{stat.label}</div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* Consultants Section */}
        <section className="py-8 md:py-12 relative overflow-hidden">
          <div className="absolute inset-0 pattern-dots opacity-5"></div>

          <div className="container mx-auto px-4 relative">
            <div className="text-center space-y-6 mb-16 animate-fade-in">
              <div className="inline-flex items-center px-4 py-2 rounded-full bg-gradient-to-r from-accent/10 to-primary/10 border border-accent/20 mb-4">
                <span className="text-sm font-medium text-accent">Our Team</span>
              </div>

              <h2 className="text-2xl md:text-3xl lg:text-4xl font-bold leading-tight">
                Industry
                <span className="gradient-text"> Experts</span>
              </h2>

              <p className="text-xl md:text-2xl text-muted-foreground max-w-3xl mx-auto leading-relaxed">
                Meet the professionals who bring decades of experience and proven results to every project
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 max-w-7xl mx-auto">
              {consultants.map((consultant, index) => (
                <Card key={index} className="overflow-hidden hover-lift bg-gradient-to-br from-card via-card to-muted/20 border border-border/50 animate-slide-up group" style={{animationDelay: `${index * 0.1}s`}}>
                  <div className="relative aspect-square overflow-hidden">
                    <img
                      src={consultant.image}
                      alt={consultant.name}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent"></div>
                    <div className="absolute bottom-4 right-4">
                      <div className="flex items-center bg-white/20 backdrop-blur-sm rounded-full px-3 py-1">
                        <Star className="h-4 w-4 text-yellow-400 mr-1" />
                        <span className="text-white text-sm font-medium">{consultant.rating}</span>
                      </div>
                    </div>
                  </div>
                  <CardHeader className="pb-4">
                    <div className="space-y-2">
                      <h3 className="text-2xl font-bold text-foreground group-hover:gradient-text transition-all duration-300">
                        {consultant.name}
                      </h3>
                      <p className="text-primary font-semibold">{consultant.role}</p>
                      <div className="flex items-center text-sm text-muted-foreground">
                        <span className="font-medium">{consultant.experience}</span>
                        <span className="mx-2">•</span>
                        <span>{consultant.clients}</span>
                      </div>
                    </div>
                  </CardHeader>
                  <CardContent className="space-y-6">
                    <p className="text-muted-foreground leading-relaxed group-hover:text-foreground/80 transition-colors">
                      {consultant.bio}
                    </p>

                    <div className="space-y-3">
                      <p className="text-sm font-semibold text-foreground">Expertise:</p>
                      <div className="flex flex-wrap gap-2">
                        {consultant.expertise.map((skill, i) => (
                          <span key={i} className="px-3 py-1 bg-gradient-to-r from-primary/10 to-accent/10 text-primary text-sm rounded-full">
                            {skill}
                          </span>
                        ))}
                      </div>
                    </div>

                    <div className="flex gap-3 pt-2">
                      <Button size="sm" className="flex-1 bg-gradient-to-r from-primary to-accent hover:from-primary/90 hover:to-accent/90 shadow-lg hover:shadow-xl transition-all duration-300">
                        <Linkedin className="h-4 w-4 mr-2" />
                        Connect
                      </Button>
                      <Button size="sm" variant="outline" className="hover:bg-secondary/50 transition-colors">
                        <Mail className="h-4 w-4" />
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="py-8 md:py-12 relative overflow-hidden">
          <div className="absolute inset-0 bg-gradient-to-br from-secondary/20 via-muted/20 to-primary/5"></div>
          <div className="absolute inset-0 pattern-dots opacity-5"></div>

          {/* Decorative Elements */}
          <div className="absolute top-8 left-8 w-24 h-24 bg-gradient-to-br from-accent/10 to-primary/10 rounded-full animate-float"></div>
          <div className="absolute bottom-8 right-8 w-20 h-20 bg-gradient-to-br from-primary/10 to-accent/10 rounded-full animate-float" style={{animationDelay: '3s'}}></div>

          <div className="container mx-auto px-4 relative">
            <div className="max-w-4xl mx-auto text-center space-y-8 animate-fade-in">
              <div className="inline-flex items-center px-4 py-2 rounded-full badge-cool mb-4">
                <span className="text-sm font-medium gradient-text">Get Started</span>
              </div>

              <h2 className="text-2xl md:text-3xl lg:text-4xl font-bold mb-6">
                Ready to Work
                <span className="gradient-text"> With Us?</span>
              </h2>

              <p className="text-xl md:text-2xl text-muted-foreground max-w-2xl mx-auto leading-relaxed">
                Connect with our expert team to discover how we can help you achieve your
                <span className="text-primary font-semibold"> talent management goals</span>.
              </p>

              <div className="flex flex-col sm:flex-row gap-4 justify-center pt-8">
                <Button size="lg" className="px-8 py-4 bg-gradient-to-r from-primary to-accent hover:from-primary/90 hover:to-accent/90 shadow-lg hover:shadow-xl transition-all duration-300 group">
                  Schedule Consultation
                  <ArrowRight className="ml-2 h-5 w-5 group-hover:translate-x-1 transition-transform" />
                </Button>
                <Button size="lg" variant="outline" className="px-8 py-4 border-2 hover:bg-secondary/50 transition-all duration-300">
                  View Our Process
                </Button>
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

export default Consultants;


