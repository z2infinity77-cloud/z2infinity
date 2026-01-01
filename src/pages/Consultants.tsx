import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Mail, Phone, Users, Award, TrendingUp, ArrowRight, Briefcase, Target } from "lucide-react";
import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import SubscribeForm from "@/components/SubscribeForm";
import consultantsImage from "@/images/consulting 13.png";
import logo from "@/assets/z2infinity-logo.png";

const Consultants = () => {
  const stats = [
    { icon: Users, value: "20+", label: "Years of Experience" },
    { icon: Award, value: "500+", label: "Successful Projects" },
    { icon: TrendingUp, value: "98%", label: "Client Satisfaction" }
  ];

  const industries = [
    "Pharmaceuticals",
    "Education",
    "Retail",
    "Consumer Durables",
    "Automobiles",
    "Construction",
    "Financial Services"
  ];

  const founderExpertise = [
    "HR Strategy & Design",
    "Talent Acquisition",
    "Organizational Structure",
    "Compensation Design",
    "Workforce Planning",
    "HR Automation",
    "Leadership Development",
    "Leadership Assessments"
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
          <div className="absolute top-20 right-12 w-10 h-10 bg-gradient-to-br from-accent/20 to-primary/20 rounded-full animate-float" style={{ animationDelay: '2s' }}></div>
          <div className="absolute bottom-12 left-1/4 w-8 h-8 bg-gradient-to-br from-accent/20 to-primary/20 rounded-full animate-float" style={{ animationDelay: '4s' }}></div>

          <div className="container mx-auto px-4 relative">
            <div className="max-w-5xl mx-auto text-center space-y-4 animate-fade-in">
              <div className="inline-flex items-center px-4 py-2 rounded-full bg-white/10 border border-white/30 backdrop-blur-md mb-2 shadow-lg">
                <Users className="h-4 w-4 mr-2 text-white" />
                <span className="text-sm font-medium text-white">Expert Team</span>
              </div>

              <h1 className="text-3xl md:text-4xl lg:text-5xl font-bold tracking-tight leading-tight">
                <span className="text-white drop-shadow-[0_4px_12px_rgba(0,0,0,1)] font-extrabold">Meet Our</span>
                <br />
                <span className="text-white drop-shadow-[0_4px_12px_rgba(0,0,0,1)] font-extrabold [text-shadow:_0_0_40px_rgb(255_255_255_/_80%),_0_4px_12px_rgb(0_0_0)]">Consultants</span>
              </h1>

              <p className="text-base md:text-lg lg:text-xl text-white max-w-3xl mx-auto leading-relaxed font-medium drop-shadow-[0_3px_8px_rgba(0,0,0,1)]">
                Our team of experienced professionals is dedicated to connecting talent with opportunities and
                helping <span className="text-white font-bold drop-shadow-[0_2px_6px_rgba(0,0,0,1)]">organizations thrive</span>.
              </p>

              {/* Stats Section */}
              <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mt-16 pt-16 border-t border-white/30">
                {stats.map((stat, index) => (
                  <div key={index} className="space-y-2 animate-fade-in" style={{ animationDelay: `${index * 0.2}s` }}>
                    <div className="flex items-center justify-center mb-2">
                      <stat.icon className="h-8 w-8 text-white mr-3 drop-shadow-lg" />
                    </div>
                    <div className="text-3xl md:text-4xl font-extrabold text-white drop-shadow-lg">{stat.value}</div>
                    <div className="text-white/90 drop-shadow-md">{stat.label}</div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* Our Consultant Section */}
        <section className="py-8 md:py-12 relative overflow-hidden">
          <div className="absolute inset-0 pattern-dots opacity-5"></div>

          <div className="container mx-auto px-4 relative">
            <div className="max-w-6xl mx-auto">
              <div className="text-center space-y-6 mb-16 animate-fade-in">
                <div className="inline-flex items-center px-4 py-2 rounded-full badge-cool mb-4">
                  <Briefcase className="h-4 w-4 mr-2 text-primary" />
                  <span className="text-sm font-medium gradient-text">Our Founder</span>
                </div>

                <h2 className="text-xl md:text-2xl lg:text-3xl font-bold leading-tight">
                  Our
                  <span className="gradient-text"> Consultant</span>
                </h2>
              </div>

              <Card className="overflow-hidden hover-lift bg-gradient-to-br from-card via-card to-muted/20 border border-border/50 shadow-xl animate-slide-up">
                <CardContent className="p-8 md:p-12 space-y-8">
                  <div className="space-y-6">
                    <p className="text-sm md:text-base text-muted-foreground leading-relaxed">
                      With over more than <span className="text-foreground font-bold">two decades of rich organizational experience</span>,
                      has played a pivotal role in shaping HR and talent strategies across diverse industries.
                    </p>

                    <p className="text-sm md:text-base text-muted-foreground leading-relaxed">
                      He was instrumental in laying the foundation of the company, serving on the <span className="text-foreground font-semibold">core leadership team</span> to
                      design HR strategies, Talent Acquisition strategies, Organizational structures, and employee policies. He spearheaded initiatives
                      in compensation design, workforce planning, HR automation, and leadership development.
                    </p>

                    <p className="text-sm md:text-base text-muted-foreground leading-relaxed">
                      His previous experience involves <span className="text-foreground font-semibold">end-to-end HR operations nationwide</span>, leading the talent acquisition,
                      campus hiring, leadership assessments, induction programs, and compensation structuring for mid and senior roles.
                    </p>

                    <p className="text-sm md:text-base text-muted-foreground leading-relaxed">
                      His early career in Executive Search firms further enriched his consulting expertise, giving him a unique blend of
                      <span className="text-foreground font-semibold"> Industry depth and Advisory Experience</span>. This combination of strategic HR leadership and
                      Consulting acumen positions him strongly to deliver exceptional value through his own executive search firm{" "}
                      <span className="gradient-text font-bold" style={{ fontFamily: 'Candara, sans-serif' }}>Z2INFINITY CONSULTANTS</span>.
                    </p>
                  </div>

                  <div className="space-y-4 pt-6 border-t border-border/50">
                    <h3 className="text-xl font-bold gradient-text">Areas of Expertise:</h3>
                    <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3">
                      {founderExpertise.map((skill, index) => (
                        <div key={index} className="flex items-center space-x-2 p-3 rounded-lg bg-gradient-to-r from-primary/5 to-accent/5 hover:from-primary/10 hover:to-accent/10 transition-all duration-300">
                          <div className="w-2 h-2 bg-gradient-to-r from-primary to-accent rounded-full"></div>
                          <span className="text-sm font-medium text-foreground">{skill}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>
        </section>

        {/* About Team Section */}
        <section className="py-8 md:py-12 relative overflow-hidden">
          <div className="absolute inset-0 bg-gradient-to-br from-secondary/20 via-muted/20 to-primary/5"></div>
          <div className="absolute inset-0 pattern-dots opacity-5"></div>

          <div className="container mx-auto px-4 relative">
            <div className="max-w-6xl mx-auto">
              <div className="text-center space-y-6 mb-16 animate-fade-in">
                <div className="inline-flex items-center px-4 py-2 rounded-full badge-cool mb-4">
                  <Users className="h-4 w-4 mr-2 text-primary" />
                  <span className="text-sm font-medium gradient-text">Our Team</span>
                </div>

                <h2 className="text-xl md:text-2xl lg:text-3xl font-bold leading-tight">
                  About
                  <span className="gradient-text"> Our Team</span>
                </h2>
              </div>

              <Card className="overflow-hidden hover-lift bg-gradient-to-br from-card via-card to-muted/20 border border-border/50 shadow-xl animate-slide-up">
                <CardContent className="p-8 md:p-12 space-y-8">
                  <div className="space-y-6">
                    <p className="text-sm md:text-base text-muted-foreground leading-relaxed">
                      The team at <span className="gradient-text font-bold" style={{ fontFamily: 'Candara, sans-serif' }}>Z2INFINITY CONSULTANTS</span> brings
                      together over <span className="text-foreground font-bold">two decades of exclusive experience</span> working with some of India's most
                      respected executive search firms. This collective background has enhanced their ability to manage complex mandates for mid and
                      senior-level roles across a wide spectrum of industries.
                    </p>

                    <p className="text-sm md:text-base text-muted-foreground leading-relaxed">
                      Their extensive exposure across industries and sectors have equipped them with a{" "}
                      <span className="text-foreground font-semibold">deep and refined understanding of industry specific talent needs</span>, organization
                      dynamics and leadership competencies. The team brings immediate value to every assignment they take on. Their expertise allows them
                      to quickly grasp client requirements and deliver results with minimal turnaround time.
                    </p>

                    <p className="text-sm md:text-base text-muted-foreground leading-relaxed">
                      The ability to combine <span className="text-foreground font-semibold">speed with precision</span> has earned them a reputation for
                      professionalism and strategic insight, making them trusted partners for organizations seeking impactful leadership talent.
                    </p>
                  </div>

                  <div className="space-y-4 pt-6 border-t border-border/50">
                    <h3 className="text-xl font-bold gradient-text">Industries We Serve:</h3>
                    <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
                      {industries.map((industry, index) => (
                        <div key={index} className="flex items-center space-x-3 p-4 rounded-lg bg-gradient-to-r from-primary/5 to-accent/5 hover:from-primary/10 hover:to-accent/10 transition-all duration-300">
                          <Target className="h-5 w-5 text-primary" />
                          <span className="font-semibold text-foreground">{industry}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>
        </section>

        {/* Contact Information Section */}
        <section className="py-8 md:py-12 relative overflow-hidden">
          <div className="absolute inset-0 pattern-dots opacity-5"></div>

          <div className="container mx-auto px-4 relative">
            <div className="max-w-4xl mx-auto">
              <div className="text-center space-y-6 mb-12 animate-fade-in">
                <div className="inline-flex items-center px-4 py-2 rounded-full badge-cool mb-4">
                  <span className="text-sm font-medium gradient-text">Get In Touch</span>
                </div>

                <h2 className="text-xl md:text-2xl lg:text-3xl font-bold leading-tight">
                  Ready to Work
                  <span className="gradient-text"> With Us?</span>
                </h2>

                <p className="text-sm md:text-base text-muted-foreground max-w-2xl mx-auto leading-relaxed">
                  Connect with our expert team to discover how we can help you achieve your
                  <span className="text-primary font-semibold"> talent management goals</span>.
                </p>
              </div>

              <Card className="overflow-hidden hover-lift bg-gradient-to-br from-card via-card to-muted/20 border border-border/50 shadow-xl animate-slide-up">
                <CardContent className="p-8 md:p-10">
                  <div className="text-center space-y-6">
                    <div className="flex items-center justify-center space-x-0.01 group">
                      <div className="relative">
                        <img src={logo} alt="Z2Infinity Logo" className="h-8 md:h-10 transition-transform group-hover:scale-105" />
                        <div className="absolute -inset-1 bg-gradient-to-r from-primary/20 to-accent/20 rounded-lg opacity-0 group-hover:opacity-100 transition-opacity blur-sm"></div>
                      </div>
                      <div className="flex flex-col relative" style={{ lineHeight: '0.00' }}>
                        <span className="text-xl md:text-2xl font-bold text-primary transition-all group-hover:scale-105" style={{ fontFamily: 'Candara, sans-serif' }}>
                          Z<span className="font-bold" style={{ position: 'relative', top: '0.00em' }}>2</span> Infinity
                        </span>
                        <span
                          className="text-[0.8rem] md:text-[0.9rem] font-bold text-primary"
                          style={{
                            fontFamily: 'Candara',
                            marginLeft: '0.95em',
                            letterSpacing: '0.04em'
                          }}
                        >
                          Consultants
                        </span>
                      </div>
                    </div>

                    <div className="space-y-4 pt-4">
                      <div className="flex items-center justify-center space-x-3 p-4 rounded-lg bg-gradient-to-r from-primary/5 to-accent/5">
                        <Mail className="h-5 w-5 text-primary" />
                        <a href="mailto:connect@z2infinityconsultants.net" className="text-lg font-medium text-foreground hover:gradient-text transition-all">
                          connect@z2infinityconsultants.net
                        </a>
                      </div>

                      <div className="flex items-center justify-center space-x-3 p-4 rounded-lg bg-gradient-to-r from-primary/5 to-accent/5">
                        <Phone className="h-5 w-5 text-primary" />
                        <a href="tel:+919871418877" className="text-lg font-medium text-foreground hover:gradient-text transition-all">
                          +91-9871418877
                        </a>
                      </div>

                      <div className="flex items-center justify-center space-x-2 p-4 rounded-lg bg-gradient-to-r from-primary/5 to-accent/5">
                        <span className="text-sm text-muted-foreground">GST:</span>
                        <span className="text-lg font-medium text-foreground">07AAEFZ2254R1Z</span>
                      </div>
                    </div>

                    <div className="pt-6">
                      <Button size="lg" className="px-8 py-4 bg-gradient-to-r from-primary to-accent hover:from-primary/90 hover:to-accent/90 shadow-lg hover:shadow-xl transition-all duration-300 group">
                        Schedule Consultation
                        <ArrowRight className="ml-2 h-5 w-5 group-hover:translate-x-1 transition-transform" />
                      </Button>
                    </div>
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

export default Consultants;
