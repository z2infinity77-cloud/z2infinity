import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { BookOpen, ArrowRight, Clock, TrendingUp, Users, Award } from "lucide-react";
import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import SubscribeForm from "@/components/SubscribeForm";

const Insights = () => {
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
    { icon: BookOpen, value: "50+", label: "Articles Published" },
    { icon: Users, value: "10k+", label: "Monthly Readers" },
    { icon: Award, value: "95%", label: "Reader Satisfaction" }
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
                <BookOpen className="h-4 w-4 mr-2 text-primary" />
                <span className="text-sm font-medium gradient-text">Knowledge Hub</span>
              </div>

              <h1 className="text-5xl md:text-7xl lg:text-8xl font-bold tracking-tight leading-tight">
                <span className="text-foreground">People Management</span>
                <br />
                <span className="gradient-text">Insights</span>
              </h1>

              <p className="text-xl md:text-2xl lg:text-3xl text-muted-foreground max-w-3xl mx-auto leading-relaxed font-light">
                Explore the latest strategies and trends in managing talent effectively across
                <span className="text-primary font-semibold"> organizations</span>.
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

        {/* Articles Section */}
        <section className="py-12 md:py-16 relative overflow-hidden">
          <div className="absolute inset-0 pattern-dots opacity-20"></div>

          <div className="container mx-auto px-4 relative">
            <div className="text-center space-y-6 mb-16 animate-fade-in">
              <div className="inline-flex items-center px-4 py-2 rounded-full bg-gradient-to-r from-accent/10 to-primary/10 border border-accent/20 mb-4">
                <span className="text-sm font-medium text-accent">Latest Articles</span>
              </div>

              <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold leading-tight">
                Stay
                <span className="gradient-text"> Informed</span>
              </h2>

              <p className="text-xl md:text-2xl text-muted-foreground max-w-3xl mx-auto leading-relaxed">
                Discover actionable insights and expert perspectives on modern talent management
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-7xl mx-auto">
              {articles.map((article, index) => (
                <Card key={index} className={`overflow-hidden hover-lift bg-gradient-to-br from-card via-card to-muted/20 border border-border/50 animate-slide-up ${article.featured ? 'ring-2 ring-primary/20 shadow-xl' : ''}`} style={{animationDelay: `${index * 0.1}s`}}>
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

        {/* Featured Section */}
        <section className="py-12 md:py-16 relative overflow-hidden">
          <div className="absolute inset-0 bg-gradient-to-br from-secondary/20 via-muted/20 to-primary/5"></div>
          <div className="absolute inset-0 pattern-dots opacity-10"></div>

          {/* Decorative Elements */}
          <div className="absolute top-8 left-8 w-24 h-24 bg-gradient-to-br from-accent/10 to-primary/10 rounded-full animate-float"></div>
          <div className="absolute bottom-8 right-8 w-20 h-20 bg-gradient-to-br from-primary/10 to-purple-500/10 rounded-full animate-float" style={{animationDelay: '3s'}}></div>

          <div className="container mx-auto px-4 relative">
            <div className="max-w-6xl mx-auto">
              <div className="text-center mb-16 animate-fade-in">
                <div className="inline-flex items-center px-4 py-2 rounded-full bg-gradient-to-r from-purple-500/10 to-accent/10 border border-purple-500/20 mb-4">
                  <span className="text-sm font-medium text-purple-600">Featured Article</span>
                </div>
                <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-6">
                  Editor's
                  <span className="gradient-text"> Pick</span>
                </h2>
                <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
                  Dive deep into our most popular and insightful article of the month
                </p>
              </div>

              <Card className="overflow-hidden hover-lift bg-gradient-to-br from-card via-card to-secondary/20 border border-border/50 shadow-xl animate-slide-up">
                <div className="grid md:grid-cols-2 gap-0">
                  <div className="relative aspect-square md:aspect-auto">
                    <img
                      src="https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?w=600&h=600&fit=crop"
                      alt="Management strategies"
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                    <div className="absolute inset-0 bg-gradient-to-r from-primary/10 via-transparent to-accent/10 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                  </div>
                  <div className="p-8 md:p-12 flex flex-col justify-center relative">
                    <div className="absolute top-4 right-4">
                      <div className="px-3 py-1 bg-gradient-to-r from-primary to-accent text-white text-xs font-medium rounded-full">
                        Most Popular
                      </div>
                    </div>

                    <div className="space-y-6">
                      <div className="space-y-3">
                        <div className="flex items-center text-sm text-muted-foreground">
                          <Clock className="h-4 w-4 mr-2 text-primary" />
                          <span>8 min read</span>
                          <span className="mx-2">•</span>
                          <span>5.2k views</span>
                        </div>
                        <h2 className="text-3xl md:text-4xl font-bold leading-tight gradient-text">
                          Effective People Management Strategies
                        </h2>
                      </div>

                      <p className="text-lg text-muted-foreground leading-relaxed">
                        Explore key approaches to leading teams successfully, focusing on talent development,
                        engagement, and retention in modern workplaces. Learn practical techniques that drive results.
                      </p>

                      <div className="flex flex-wrap gap-2 mb-6">
                        <span className="px-3 py-1 bg-primary/10 text-primary text-sm rounded-full">Leadership</span>
                        <span className="px-3 py-1 bg-accent/10 text-accent text-sm rounded-full">Team Management</span>
                        <span className="px-3 py-1 bg-purple-500/10 text-purple-600 text-sm rounded-full">Strategy</span>
                      </div>

                      <Button size="lg" className="bg-gradient-to-r from-primary to-accent hover:from-primary/90 hover:to-accent/90 shadow-lg hover:shadow-xl transition-all duration-300 group">
                        Read Full Article
                        <ArrowRight className="ml-2 h-5 w-5 group-hover:translate-x-1 transition-transform" />
                      </Button>
                    </div>
                  </div>
                </div>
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

export default Insights;
