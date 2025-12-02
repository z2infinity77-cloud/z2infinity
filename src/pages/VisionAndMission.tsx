import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Eye, Target, Heart, Users, Lightbulb, TrendingUp, Award, ArrowRight } from "lucide-react";
import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import SubscribeForm from "@/components/SubscribeForm";
import visionImage from "@/images/mission.png";
import talentDevelopmentImage from "@/images/tDevelopment2.png";
import innovationImage from "@/images/innovation.png";
import trustImage from "@/images/trust.png";
import inclusiveGrowthImage from "@/images/inc.png";
import excellenceImage from "@/images/excellence.png";
import clientImage from "@/images/client.png";
import improvementImage from "@/images/improvement 15.png";
import leadershipImage from "@/images/leadership 15.png";

const VisionAndMission = () => {
  const visionPoints = [
    {
      icon: Eye,
      title: "Trusted Partnership",
      description: "Build lasting relationships with clients and candidates based on trust, transparency, and mutual success."
    },
    {
      icon: Heart,
      title: "Talent Development",
      description: "Committed to shaping careers and strengthening organizations by embedding talent development into every search, ensuring that professionals reach their full potential while businesses achieve lasting success."
    },
    {
      icon: Lightbulb,
      title: "Innovation",
      description: "Embrace cutting-edge technology and innovative recruitment strategies to stay ahead in the evolving talent landscape."
    },
    {
      icon: Users,
      title: "Inclusive Growth",
      description: "Partner in creating diverse, inclusive workplaces where every individual can contribute meaningfully to organizational success."
    }
  ];

  const missionPoints = [
    {
      icon: Target,
      title: "Excellence in Execution",
      description: "Deliver exceptional recruitment solutions through meticulous attention to detail and unwavering commitment to quality."
    },
    {
      icon: Users,
      title: "Client-Centric Approach",
      description: "Understand each client's unique culture and requirements to provide tailored recruitment strategies that drive business success."
    },
    {
      icon: TrendingUp,
      title: "Continuous Improvement",
      description: "Constantly evolve our processes, methodologies, and technologies to deliver better outcomes for our clients and candidates."
    },
    {
      icon: Award,
      title: "Industry Leadership",
      description: "Set the standard for recruitment excellence and be recognized as the preferred partner for talent acquisition needs."
    }
  ];

  const values = [
    "Integrity & Ethics",
    "Innovation & Excellence",
    "Client Satisfaction",
    "Diversity & Inclusion",
    "Continuous Learning",
    "Collaborative Partnership"
  ];

  return (
    <div className="min-h-screen flex flex-col">
      <Navigation />

      <main className="flex-1">
        {/* Hero Section */}
        <section className="relative py-12 md:py-16 lg:py-24 overflow-hidden">
          {/* Background Image */}
          <div
            className="absolute inset-0 bg-cover bg-center bg-no-repeat"
            style={{
              backgroundImage: `url(${visionImage})`,
              backgroundPosition: "center 60%",
              backgroundSize: "cover"
            }}
          ></div>
          <div className="absolute inset-0 bg-gradient-to-br from-slate-950/55 via-slate-900/30 to-slate-800/25"></div>
          <div
            className="absolute inset-0"
            style={{
              background: "radial-gradient(circle at 55% 35%, rgba(255,255,255,0.42) 0%, rgba(15,23,42,0.85) 70%)",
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
              <div className="inline-flex items-center px-4 py-2 rounded-full bg-black/30 backdrop-blur-md border border-white/20 mb-2 shadow-lg">
                <Eye className="h-4 w-4 mr-2 text-white" />
                <span className="text-sm font-medium text-white drop-shadow-md">Our Foundation</span>
              </div>

              <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold tracking-tight leading-tight">
                <span className="text-white drop-shadow-lg">Vision</span>
                <br />
                <span className="gradient-text drop-shadow-md">&</span>
                <br />
                <span className="gradient-text drop-shadow-md">Mission</span>
              </h1>

              <p className="text-base md:text-lg lg:text-xl text-white max-w-3xl mx-auto leading-relaxed font-medium drop-shadow-[0_2px_8px_rgba(0,0,0,0.9)]">
                Discover our commitment to transforming the talent landscape and building
                <span className="text-white font-bold drop-shadow-[0_2px_8px_rgba(0,0,0,0.9)]"> stronger</span> organizations through
                <span className="text-white font-bold drop-shadow-[0_2px_8px_rgba(0,0,0,0.9)]"> exceptional talent solutions</span>.
              </p>
            </div>
          </div>
        </section>

        {/* Vision Section */}
        <section className="py-8 md:py-12 relative overflow-hidden">
          <div className="absolute inset-0 pattern-dots opacity-5"></div>

          <div className="container mx-auto px-4 relative">
            <div className="max-w-6xl mx-auto">
              <div className="text-center space-y-6 mb-16 animate-fade-in">
                <div className="inline-flex items-center px-4 py-2 rounded-full badge-cool mb-4">
                  <Eye className="h-4 w-4 mr-2 text-primary" />
                  <span className="text-sm font-medium gradient-text">Our Vision</span>
                </div>

                <h2 className="text-2xl md:text-3xl lg:text-4xl font-bold leading-tight">
                  Aim to be trusted partners in building a
                  <span className="gradient-text"> dynamic workplace</span>
                </h2>

                <p className="text-xl md:text-2xl text-muted-foreground max-w-3xl mx-auto leading-relaxed">
                  where talent thrives and business succeeds.
                </p>
              </div>

              <div className="grid md:grid-cols-2 gap-8 mb-16">
                {visionPoints.map((point, index) => (
                  <div key={index} className="bg-gradient-to-br from-primary/20 via-accent/20 to-primary/20 rounded-3xl p-4 md:p-5 animate-pulse-glow animate-slide-up scroll-mt-24 h-full" style={{animationDelay: `${index * 0.2}s`}}>
                    <Card className="overflow-hidden hover-lift bg-gradient-to-br from-card via-card to-muted/20 border-0 rounded-2xl shadow-xl h-full">
                    <CardContent className="p-0 space-y-0 h-full flex flex-col">
                      {point.title === "Trusted Partnership" ? (
                        <>
                          <div className="w-full h-80 overflow-hidden bg-gradient-to-br from-primary/5 to-accent/5 flex items-center justify-center">
                            <img
                              src={trustImage}
                              alt="Trusted Partnership"
                              className="w-full h-full object-cover"
                            />
                          </div>
                          <div className="p-8 space-y-3">
                            <h3 className="text-2xl font-bold gradient-text">{point.title}</h3>
                            <p className="text-lg text-muted-foreground leading-relaxed">
                              {point.description}
                            </p>
                          </div>
                        </>
                      ) : point.title === "Talent Development" ? (
                        <>
                          <div className="w-full h-80 overflow-hidden bg-gradient-to-br from-primary/5 to-accent/5 flex items-center justify-center">
                            <img
                              src={talentDevelopmentImage}
                              alt="Talent Development"
                              className="w-full h-full object-cover"
                            />
                          </div>
                          <div className="p-8 space-y-3">
                            <h3 className="text-2xl font-bold gradient-text">{point.title}</h3>
                            <p className="text-lg text-muted-foreground leading-relaxed">
                              {point.description}
                            </p>
                          </div>
                        </>
                      ) : point.title === "Innovation" ? (
                        <>
                          <div className="w-full h-80 overflow-hidden bg-gradient-to-br from-primary/5 to-accent/5 flex items-center justify-center">
                            <img
                              src={innovationImage}
                              alt="Innovation"
                              className="w-full h-full object-cover"
                            />
                          </div>
                          <div className="p-8 space-y-3">
                            <h3 className="text-2xl font-bold gradient-text">{point.title}</h3>
                            <p className="text-lg text-muted-foreground leading-relaxed">
                              {point.description}
                            </p>
                          </div>
                        </>
                      ) : (
                        <>
                          <div className="w-full h-80 overflow-hidden bg-gradient-to-br from-primary/5 to-accent/5 flex items-center justify-center">
                            <img
                              src={inclusiveGrowthImage}
                              alt="Inclusive Growth"
                              className="w-full h-full object-cover"
                            />
                          </div>
                          <div className="p-8 space-y-3">
                            <h3 className="text-2xl font-bold gradient-text">{point.title}</h3>
                            <p className="text-lg text-muted-foreground leading-relaxed">
                              {point.description}
                            </p>
                          </div>
                        </>
                      )}
                    </CardContent>
                  </Card>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* Mission Section */}
        <section className="py-8 md:py-12 relative overflow-hidden">
          <div className="absolute inset-0 bg-gradient-to-br from-secondary/20 via-muted/20 to-primary/5"></div>
          <div className="absolute inset-0 pattern-dots opacity-5"></div>

          <div className="container mx-auto px-4 relative">
            <div className="max-w-6xl mx-auto">
              <div className="text-center space-y-6 mb-16 animate-fade-in">
                <div className="inline-flex items-center px-4 py-2 rounded-full badge-cool mb-4">
                  <Target className="h-4 w-4 mr-2 text-primary" />
                  <span className="text-sm font-medium gradient-text">Our Mission</span>
                </div>

                <h2 className="text-2xl md:text-3xl lg:text-4xl font-bold leading-tight">
                  To cultivate a culture of
                  <span className="gradient-text"> innovation, inclusivity</span> and
                </h2>

                <p className="text-xl md:text-2xl text-muted-foreground max-w-3xl mx-auto leading-relaxed">
                  collaboration that inspires employees to achieve their best and organizations to reach new heights.
                </p>
              </div>

              <div className="grid md:grid-cols-2 gap-8 mb-16">
                {missionPoints.map((point, index) => (
                  <div key={index} className="bg-gradient-to-br from-primary/20 via-accent/20 to-primary/20 rounded-3xl p-4 md:p-5 animate-pulse-glow animate-slide-up scroll-mt-24" style={{animationDelay: `${index * 0.2}s`}}>
                    <Card className="overflow-hidden hover-lift bg-gradient-to-br from-card via-card to-secondary/20 border-0 rounded-2xl shadow-xl">
                      <CardContent className="p-0 space-y-0">
                        {point.title === "Excellence in Execution" ? (
                          <>
                            <div className="w-full h-80 overflow-hidden bg-gradient-to-br from-primary/5 to-accent/5 flex items-center justify-center">
                              <img
                                src={excellenceImage}
                                alt="Excellence in Execution"
                                className="w-full h-full object-cover"
                              />
                            </div>
                            <div className="p-8 space-y-3">
                              <h3 className="text-2xl font-bold gradient-text">{point.title}</h3>
                              <p className="text-lg text-muted-foreground leading-relaxed">
                                {point.description}
                              </p>
                            </div>
                          </>
                        ) : point.title === "Client-Centric Approach" ? (
                          <>
                            <div className="w-full h-80 overflow-hidden bg-gradient-to-br from-primary/5 to-accent/5 flex items-center justify-center">
                              <img
                                src={clientImage}
                                alt="Client-Centric Approach"
                                className="w-full h-full object-cover"
                              />
                            </div>
                            <div className="p-8 space-y-3">
                              <h3 className="text-2xl font-bold gradient-text">{point.title}</h3>
                              <p className="text-lg text-muted-foreground leading-relaxed">
                                {point.description}
                              </p>
                            </div>
                          </>
                        ) : point.title === "Continuous Improvement" ? (
                          <>
                            <div className="w-full h-80 overflow-hidden bg-gradient-to-br from-primary/5 to-accent/5 flex items-center justify-center">
                              <img
                                src={improvementImage}
                                alt="Continuous Improvement"
                                className="w-full h-full object-cover"
                              />
                            </div>
                            <div className="p-8 space-y-3">
                              <h3 className="text-2xl font-bold gradient-text">{point.title}</h3>
                              <p className="text-lg text-muted-foreground leading-relaxed">
                                {point.description}
                              </p>
                            </div>
                          </>
                        ) : point.title === "Industry Leadership" ? (
                          <>
                            <div className="w-full h-80 overflow-hidden bg-gradient-to-br from-primary/5 to-accent/5 flex items-center justify-center">
                              <img
                                src={leadershipImage}
                                alt="Industry Leadership"
                                className="w-full h-full object-cover"
                              />
                            </div>
                            <div className="p-8 space-y-3">
                              <h3 className="text-2xl font-bold gradient-text">{point.title}</h3>
                              <p className="text-lg text-muted-foreground leading-relaxed">
                                {point.description}
                              </p>
                            </div>
                          </>
                        ) : (
                          <div className="p-8 space-y-6">
                            <div className="w-16 h-16 bg-gradient-to-br from-primary to-accent rounded-2xl flex items-center justify-center shadow-lg">
                              <point.icon className="h-8 w-8 text-white" />
                            </div>
                            <div className="space-y-3">
                              <h3 className="text-2xl font-bold gradient-text">{point.title}</h3>
                              <p className="text-lg text-muted-foreground leading-relaxed">
                                {point.description}
                              </p>
                            </div>
                          </div>
                        )}
                      </CardContent>
                    </Card>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* Values Section */}
        <section className="py-8 md:py-12 relative overflow-hidden">
          <div className="absolute inset-0 pattern-dots opacity-5"></div>

          <div className="container mx-auto px-4 relative">
            <div className="max-w-6xl mx-auto">
              <div className="text-center space-y-6 mb-16 animate-fade-in">
                <div className="inline-flex items-center px-4 py-2 rounded-full badge-cool mb-4">
                  <Award className="h-4 w-4 mr-2 text-primary" />
                  <span className="text-sm font-medium gradient-text">Our Values</span>
                </div>

                <h2 className="text-2xl md:text-3xl lg:text-4xl font-bold leading-tight">
                  Core
                  <span className="gradient-text"> Values</span>
                </h2>

                <p className="text-xl md:text-2xl text-muted-foreground max-w-3xl mx-auto leading-relaxed">
                  The principles that guide every decision and action we take
                </p>
              </div>

              <Card className="overflow-hidden hover-lift bg-gradient-to-br from-card via-card to-muted/20 border border-border/50 shadow-xl animate-slide-up">
                <CardContent className="p-8 md:p-12">
                  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {values.map((value, index) => (
                      <div key={index} className="flex items-center space-x-3 p-4 rounded-lg bg-gradient-to-r from-primary/5 to-accent/5 hover:from-primary/10 hover:to-accent/10 transition-all duration-300">
                        <div className="w-3 h-3 bg-gradient-to-r from-primary to-accent rounded-full"></div>
                        <span className="font-semibold text-foreground">{value}</span>
                      </div>
                    ))}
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

export default VisionAndMission;
