import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { ShoppingBag, Target, ArrowRight } from "lucide-react";
import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import SubscribeForm from "@/components/SubscribeForm";
import { Link } from "react-router-dom";
import consumerImage from "@/images/consumenr 1.jpg";

const Consumer = () => {
  const content = `The Consumer Durables industry encompasses a wide range of long-lasting goods and home appliances used for domestic purposes, including televisions, refrigerators, air conditioners, and washing machines. It also covers instruments like mobile phones and kitchen appliances such as microwave ovens. The industry can be broadly classified into several categories: White goods (refrigerators, washing machines, air conditioners, and dishwashers), Consumer electronics (televisions, mobile phones, and personal electronic devices), and Kitchen appliances (microwaves, ovens, and other cooking or food preparation tools). Additionally, it includes other household products such as furniture and home furnishings. The demand for consumer durables continues to rise due to factors like increasing disposable income, product premiumization, and shorter replacement cycles, reflecting consumers' growing preference for advanced technology and convenience. In emerging markets such as India, this growth is further driven by a young population, greater rural market penetration, and supportive government initiatives. Looking ahead, the industry's focus is shifting toward developing smart, sustainable, and personalized products to align with evolving consumer needs and lifestyle trends.`;

  return (
    <div className="min-h-screen flex flex-col">
      <Navigation />

      <main className="flex-1 bg-background">
        {/* Hero Section */}
        <section className="relative py-4 md:py-8 lg:py-10 overflow-hidden">
          {/* Background Elements */}
          <div className="absolute inset-0 pattern-dots opacity-5"></div>
          <div className="absolute inset-0 bg-gradient-to-br from-[hsl(var(--background)/0.60)] via-[hsl(var(--background)/0.30)] to-[hsl(var(--background)/0.20)]"></div>

          {/* Floating Elements */}
          <div className="absolute top-12 left-8 w-14 h-14 bg-gradient-to-br from-primary/20 to-accent/20 rounded-full animate-float"></div>
          <div className="absolute top-20 right-12 w-10 h-10 bg-gradient-to-br from-accent/20 to-primary/20 rounded-full animate-float" style={{animationDelay: '2s'}}></div>
          <div className="absolute bottom-12 left-1/4 w-8 h-8 bg-gradient-to-br from-accent/20 to-primary/20 rounded-full animate-float" style={{animationDelay: '4s'}}></div>

          <div className="container mx-auto px-4 relative">
            <div className="max-w-5xl mx-auto text-center space-y-4 animate-fade-in">
              <div className="inline-flex items-center px-4 py-2 rounded-full badge-cool mb-2">
                <ShoppingBag className="h-4 w-4 mr-2 text-primary" />
                <span className="text-sm font-medium gradient-text">Consumer Durables Industry</span>
              </div>

              <h1 className="text-5xl md:text-7xl lg:text-8xl font-bold tracking-tight leading-tight">
                <span className="text-foreground">Consumer</span>
                <br />
                <span className="gradient-text">Durables</span>
              </h1>

              <p className="text-xl md:text-2xl lg:text-3xl text-muted-foreground max-w-4xl mx-auto leading-relaxed font-light">
                Explore opportunities in India's consumer goods sector where
                <span className="text-primary font-semibold"> technology meets lifestyle</span> and
                <span className="text-accent font-semibold"> innovation drives convenience</span>.
              </p>

              <div className="flex justify-center pt-8">
                <Button size="lg" asChild className="text-lg px-8 py-4 bg-gradient-to-r from-primary to-accent hover:from-primary/90 hover:to-accent/90 shadow-lg hover:shadow-xl transition-all duration-300 group">
                  <Link to="/expertise">
                    Discover Opportunities
                    <ArrowRight className="ml-2 h-5 w-5 group-hover:translate-x-1 transition-transform" />
                  </Link>
                </Button>
              </div>
            </div>
          </div>
        </section>

        {/* Content Section */}
        <section className="py-12 md:py-16 relative overflow-hidden">
          <div className="absolute inset-0 pattern-dots opacity-5"></div>

          <div className="container mx-auto px-4 relative">
            <div className="max-w-6xl mx-auto">
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
                <div className="space-y-6">
                  <div className="text-center space-y-6 mb-8 lg:text-left">
                    <div className="inline-flex items-center px-4 py-2 rounded-full badge-cool">
                      <ShoppingBag className="h-4 w-4 mr-2 text-primary" />
                      <span className="text-sm font-medium gradient-text">Consumer Durables Industry</span>
                    </div>

                    <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold leading-tight">
                      Consumer
                      <span className="gradient-text"> Durables</span>
                    </h2>
                  </div>

                  <div className="prose prose-lg max-w-none text-muted-foreground leading-relaxed">
                    {content.split('\n\n').map((paragraph, index) => (
                      <p key={index} className="mb-4">
                        {paragraph.trim()}
                      </p>
                    ))}
                  </div>
                </div>

                <div className="relative">
                  <div className="aspect-square bg-gradient-to-br from-primary/20 via-accent/20 to-primary/20 rounded-3xl p-8 animate-pulse-glow">
                    <div className="w-full h-full bg-gradient-to-br from-primary/10 to-accent/10 rounded-2xl flex items-center justify-center overflow-hidden">
                      <img
                        src={consumerImage}
                        alt="Consumer Durables Industry"
                        className="w-full h-full object-cover rounded-2xl"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/30 via-transparent to-transparent rounded-2xl"></div>
                    </div>
                  </div>
                </div>
              </div>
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

export default Consumer;
