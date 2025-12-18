import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Calendar, Clock, MapPin, ArrowRight, Users, Award, TrendingUp, BookOpen } from "lucide-react";
import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import SubscribeForm from "@/components/SubscribeForm";
import eventImage from "@/images/insight.png";

const EventsAndInsights = () => {
  const upcomingEvents = [
    {
      title: "Modern Talent Acquisition Strategies",
      date: "March 15, 2025",
      time: "2:00 PM - 3:30 PM EST",
      location: "Online Webinar",
      description: "Learn cutting-edge strategies for attracting and retaining top talent in competitive markets. Discover AI-powered recruitment tools and innovative sourcing techniques.",
      image: "https://images.unsplash.com/photo-1540575467063-178a50c2df87?w=800&h=500&fit=crop",
      attendees: "500+",
      type: "Webinar",
      featured: true
    },
    {
      title: "Executive Leadership Workshop",
      date: "March 28, 2025",
      time: "10:00 AM - 4:00 PM EST",
      location: "Virtual Event",
      description: "An intensive workshop focused on developing executive leadership skills and strategic thinking. Interactive sessions with industry experts.",
      image: "https://images.unsplash.com/photo-1591115765373-5207764f72e7?w=800&h=500&fit=crop",
      attendees: "150+",
      type: "Workshop",
      featured: false
    }
  ];

  const articles = [
    {
      title: "Effective People Management Strategies",
      description: "Explore key approaches to leading teams successfully, focusing on talent development, engagement, and retention in modern workplaces.",
      image: "https://images.unsplash.com/photo-1600880292203-757bb62b4baf?w=800&h=500&fit=crop",
      readTime: "5 min read",
      category: "Management",
      views: "2.3k",
      featured: true
    },
    {
      title: "The Future of Talent Acquisition",
      description: "Discover emerging trends in recruitment and how organizations are adapting to the changing talent landscape with AI and data-driven approaches.",
      image: "https://images.unsplash.com/photo-1552664730-d307ca884978?w=800&h=500&fit=crop",
      readTime: "7 min read",
      category: "Recruitment",
      views: "1.8k",
      featured: false
    },
    {
      title: "Building High-Performance Teams",
      description: "Learn strategies for creating and nurturing teams that consistently deliver exceptional results through collaboration and innovation.",
      image: "https://images.unsplash.com/photo-1522071820081-009f0129c71c?w=800&h=500&fit=crop",
      readTime: "6 min read",
      category: "Team Building",
      views: "3.1k",
      featured: false
    }
  ];

  const stats = [
    { icon: Calendar, value: "50+", label: "Events Hosted" },
    { icon: Users, value: "500+", label: "Total Attendees" },
    { icon: BookOpen, value: "50+", label: "Articles Published" },
    { icon: TrendingUp, value: "95%", label: "Satisfaction Rate" }
  ];

  return (
    <div className="min-h-screen flex flex-col">
      <Navigation />

      <main className="flex-1">
        {/* Hero Section */}
        <section className="relative py-10 md:py-14 lg:py-20 overflow-hidden">
          {/* Background Image */}
          <div
            className="absolute inset-0 bg-cover bg-center bg-no-repeat"
            style={{
              backgroundImage: `url(${eventImage})`,
              backgroundPosition: "center 38%",
              backgroundSize: "cover"
            }}
          ></div>
          <div className="absolute inset-0 bg-gradient-to-br from-slate-950/60 via-slate-900/35 to-slate-800/20"></div>
          <div
            className="absolute inset-0"
            style={{
              background: "radial-gradient(circle at 52% 40%, rgba(255,255,255,0.45) 0%, rgba(15,23,42,0.85) 70%)",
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
                <Calendar className="h-4 w-4 mr-2 text-white" />
                <span className="text-sm font-medium text-white">Events & Insights</span>
              </div>

              <h1 className="text-3xl md:text-4xl lg:text-5xl font-bold tracking-tight leading-tight">
                <span className="text-white">Events</span>
                <br />
                <span className="gradient-text">& Insights</span>
              </h1>

              <p className="text-base md:text-lg lg:text-xl text-white/90 max-w-3xl mx-auto leading-relaxed font-light">
                Join our webinars and workshops while exploring the latest strategies in
                <span className="text-primary font-semibold drop-shadow"> people management</span> and
                <span className="text-accent font-semibold drop-shadow"> talent development</span>.
              </p>

              {/* Stats Section */}
              <div className="grid grid-cols-2 md:grid-cols-4 gap-8 mt-16 pt-16 border-t border-border/50">
                {stats.map((stat, index) => (
                  <div key={index} className="space-y-2 animate-fade-in" style={{ animationDelay: `${index * 0.2}s` }}>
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

        {/* Events Section */}
        <section className="py-8 md:py-12 relative overflow-hidden">
          <div className="absolute inset-0 pattern-dots opacity-5"></div>

          <div className="container mx-auto px-4 relative">
            <div className="text-center space-y-6 mb-16 animate-fade-in">
              <div className="inline-flex items-center px-4 py-2 rounded-full bg-gradient-to-r from-accent/10 to-primary/10 border border-accent/20 mb-4">
                <span className="text-sm font-medium text-accent">Featured Events</span>
              </div>

              <h2 className="text-xl md:text-2xl lg:text-3xl font-bold leading-tight">
                Don't Miss These
                <span className="gradient-text"> Opportunities</span>
              </h2>

              <p className="text-sm md:text-base text-muted-foreground max-w-3xl mx-auto leading-relaxed">
                Join industry experts and fellow professionals in these transformative learning experiences
              </p>
            </div>

            <div className="space-y-12 max-w-6xl mx-auto">
              {upcomingEvents.map((event, index) => (
                <Card key={index} className={`overflow-hidden hover-lift bg-gradient-to-br from-card via-card to-muted/20 border border-border/50 animate-slide-up ${event.featured ? 'ring-2 ring-primary/20 shadow-xl' : ''}`} style={{ animationDelay: `${index * 0.2}s` }}>
                  <div className="grid md:grid-cols-5 gap-0">
                    <div className="md:col-span-2 relative aspect-video md:aspect-auto">
                      <img
                        src={event.image}
                        alt={event.title}
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                      />
                      {event.featured && (
                        <div className="absolute top-4 left-4">
                          <div className="px-3 py-1 bg-gradient-to-r from-primary to-accent text-white text-xs font-medium rounded-full">
                            Featured
                          </div>
                        </div>
                      )}
                      <div className="absolute top-4 right-4">
                        <div className="px-3 py-1 bg-white/20 backdrop-blur-sm text-white text-xs font-medium rounded-full">
                          {event.type}
                        </div>
                      </div>
                    </div>
                    <div className="md:col-span-3 p-8 md:p-12">
                      <CardHeader className="p-0 mb-6">
                        <div className="flex items-start justify-between mb-4">
                          <CardTitle className="text-3xl md:text-4xl font-bold leading-tight group-hover:gradient-text transition-all duration-300">
                            {event.title}
                          </CardTitle>
                          <div className="text-right text-sm text-muted-foreground">
                            <div className="font-semibold text-primary">{event.attendees}</div>
                            <div>Attendees</div>
                          </div>
                        </div>
                        <div className="space-y-3">
                          <div className="flex items-center text-muted-foreground">
                            <Calendar className="h-5 w-5 mr-3 text-primary" />
                            <span className="text-base font-medium">{event.date}</span>
                          </div>
                          <div className="flex items-center text-muted-foreground">
                            <Clock className="h-5 w-5 mr-3 text-primary" />
                            <span className="text-base font-medium">{event.time}</span>
                          </div>
                          <div className="flex items-center text-muted-foreground">
                            <MapPin className="h-5 w-5 mr-3 text-primary" />
                            <span className="text-base font-medium">{event.location}</span>
                          </div>
                        </div>
                      </CardHeader>
                      <CardContent className="p-0">
                        <p className="text-lg text-muted-foreground mb-8 leading-relaxed group-hover:text-foreground/80 transition-colors">
                          {event.description}
                        </p>
                        <Button size="lg" className="bg-gradient-to-r from-primary to-accent hover:from-primary/90 hover:to-accent/90 shadow-lg hover:shadow-xl transition-all duration-300 group">
                          Register Now
                          <ArrowRight className="ml-2 h-5 w-5 group-hover:translate-x-1 transition-transform" />
                        </Button>
                      </CardContent>
                    </div>
                  </div>
                </Card>
              ))}
            </div>
          </div>
        </section>

        {/* Insights Section */}
        <section className="py-8 md:py-12 relative overflow-hidden">
          <div className="absolute inset-0 pattern-dots opacity-5"></div>

          <div className="container mx-auto px-4 relative">
            <div className="text-center space-y-6 mb-16 animate-fade-in">
              <div className="inline-flex items-center px-4 py-2 rounded-full badge-cool mb-4">
                <span className="text-sm font-medium gradient-text">Latest Insights</span>
              </div>

              <h2 className="text-xl md:text-2xl lg:text-3xl font-bold leading-tight">
                Stay
                <span className="gradient-text"> Informed</span>
              </h2>

              <p className="text-sm md:text-base text-muted-foreground max-w-3xl mx-auto leading-relaxed">
                Discover actionable insights and expert perspectives on modern talent management
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-7xl mx-auto">
              {articles.map((article, index) => (
                <Card key={index} className={`overflow-hidden hover-lift bg-gradient-to-br from-card via-card to-muted/20 border border-border/50 animate-slide-up ${article.featured ? 'ring-2 ring-primary/20 shadow-xl' : ''}`} style={{ animationDelay: `${index * 0.1}s` }}>
                  <div className="relative aspect-video overflow-hidden">
                    <img
                      src={article.image}
                      alt={article.title}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                    {article.featured && (
                      <div className="absolute top-4 left-4">
                        <div className="px-3 py-1 bg-gradient-to-r from-primary to-accent text-white text-xs font-medium rounded-full">
                          Featured
                        </div>
                      </div>
                    )}
                    <div className="absolute top-4 right-4">
                      <div className="px-3 py-1 bg-white/20 backdrop-blur-sm text-white text-xs font-medium rounded-full">
                        {article.category}
                      </div>
                    </div>
                    <div className="absolute bottom-4 right-4">
                      <div className="px-3 py-1 bg-black/50 backdrop-blur-sm text-white text-xs font-medium rounded-full">
                        {article.views} views
                      </div>
                    </div>
                  </div>
                  <CardHeader className="pb-4">
                    <div className="flex items-center justify-between mb-3">
                      <div className="text-sm text-muted-foreground font-medium">{article.readTime}</div>
                      <div className="text-xs text-primary font-medium">{article.category}</div>
                    </div>
                    <CardTitle className="text-2xl font-bold leading-tight group-hover:gradient-text transition-all duration-300">
                      {article.title}
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <p className="text-muted-foreground mb-6 leading-relaxed group-hover:text-foreground/80 transition-colors">
                      {article.description}
                    </p>
                    <Button className="bg-gradient-to-r from-primary to-accent hover:from-primary/90 hover:to-accent/90 shadow-lg hover:shadow-xl transition-all duration-300 group/btn w-full">
                      Read Article
                      <ArrowRight className="ml-2 h-4 w-4 group-hover/btn:translate-x-1 transition-transform" />
                    </Button>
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
          <div className="absolute bottom-8 right-8 w-20 h-20 bg-gradient-to-br from-primary/10 to-accent/10 rounded-full animate-float" style={{ animationDelay: '3s' }}></div>

          <div className="container mx-auto px-4 relative">
            <div className="max-w-4xl mx-auto text-center space-y-8 animate-fade-in">
              <div className="inline-flex items-center px-4 py-2 rounded-full badge-cool mb-4">
                <span className="text-sm font-medium gradient-text">Stay Connected</span>
              </div>

              <h2 className="text-xl md:text-2xl lg:text-3xl font-bold mb-6">
                Don't Miss Our Next
                <span className="gradient-text"> Event or Insight</span>
              </h2>

              <p className="text-sm md:text-base text-muted-foreground max-w-2xl mx-auto leading-relaxed">
                Subscribe to stay updated on all upcoming webinars, workshops, and the latest insights in people management.
                Be the first to know about new opportunities to grow your skills.
              </p>

              <div className="flex flex-col sm:flex-row gap-4 justify-center pt-8">
                <Button size="lg" className="px-8 py-4 bg-gradient-to-r from-primary to-accent hover:from-primary/90 hover:to-accent/90 shadow-lg hover:shadow-xl transition-all duration-300">
                  Subscribe Now
                </Button>
                <Button size="lg" variant="outline" className="px-8 py-4 border-2 hover:bg-secondary/50 transition-all duration-300">
                  View Past Events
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

export default EventsAndInsights;
