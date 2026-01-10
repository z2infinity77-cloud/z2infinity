import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { ShoppingCart, Target, ArrowRight } from "lucide-react";
import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import SubscribeForm from "@/components/SubscribeForm";
import { Link } from "react-router-dom";
import retailImage from "@/images/retail 5.jpeg";
import bgImage from "@/images/bg1.png";

const Retail = () => {
  const content = `The retail industry consists of businesses that sell goods and services directly to consumers for personal use. It spans a variety of channels, including physical stores (ranging from small shops to large malls) and online platforms, and covers key activities such as marketing, inventory management, and customer service. Retailers may operate through brick-and-mortar locations, online stores, or a combination of both, catering to diverse consumer preferences and lifestyles.

Retail serves as a crucial link between producers and consumers, playing a significant role in driving economic growth and enabling global access to a vast array of products and services. The industry continues to evolve alongside changing consumer habits and technological advancements, which have fueled the expansion of e-commerce and enhanced the overall customer experience across digital and physical channels.

Today's retail environment offers consumers a unique blend of physical and online experiences, allowing them to meet their needs conveniently—sometimes with just a single click.

The retail industry can be categorized into three main formats:

E-commerce Retail: Businesses that operate and sell products exclusively through online platforms.
Brick-and-Mortar Retail: Traditional retailers that sell goods through physical storefronts.
Omnichannel Retail: Businesses that integrate multiple sales channels—such as in-store, online, and mobile—to deliver a seamless and consistent shopping experience.
The growth of e-commerce has been a major driver of change within the retail sector. Online shopping has eliminated geographical barriers, enabling retailers to reach global audiences easily. While this expansion opens vast new markets, it also increases competition, as businesses now face rivals from around the world.

Despite the rapid rise of e-commerce, physical stores remain essential. Rather than disappearing, they are being reimagined as spaces for immersive experiences, community engagement, and efficient fulfillment.

Looking ahead, the future of retail and e-commerce will be define cohesive journey.`;

  return (
    <div className="min-h-screen flex flex-col">
      <Navigation />

      <main className="flex-1">
        {/* Hero Section */}
        <section className="relative py-3 md:py-6 lg:py-8 overflow-hidden">
          {/* Background Image */}
          <div
            className="absolute inset-0 bg-cover bg-center bg-no-repeat"
            style={{
              backgroundImage: `url(${bgImage})`,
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
          <div className="absolute top-20 right-12 w-10 h-10 bg-gradient-to-br from-accent/20 to-primary/20 rounded-full animate-float" style={{animationDelay: '2s'}}></div>
          <div className="absolute bottom-12 left-1/4 w-8 h-8 bg-gradient-to-br from-accent/20 to-primary/20 rounded-full animate-float" style={{animationDelay: '4s'}}></div>

          <div className="container mx-auto px-4 relative">
            <div className="max-w-5xl mx-auto text-center space-y-4 animate-fade-in">
              <div className="inline-flex items-center px-4 py-2 rounded-full badge-cool mb-2">
                <ShoppingCart className="h-4 w-4 mr-2 text-primary" />
                <span className="text-sm font-medium gradient-text">Retail Industry</span>
              </div>

              <h1 className="text-3xl md:text-4xl lg:text-5xl font-bold tracking-tight leading-tight">
                <span className="text-white drop-shadow-[0_4px_12px_rgba(0,0,0,1)] font-extrabold">Retail</span>
                <br />
                <span className="text-white drop-shadow-[0_4px_12px_rgba(0,0,0,1)] font-extrabold">&</span>
                <br />
                <span className="text-white drop-shadow-[0_4px_12px_rgba(0,0,0,1)] font-extrabold">E-commerce</span>
              </h1>

              <p className="text-base md:text-lg lg:text-xl text-white max-w-4xl mx-auto leading-relaxed font-medium drop-shadow-[0_3px_8px_rgba(0,0,0,1)]">
                Discover opportunities in India's retail revolution where
                <span className="text-white font-bold drop-shadow-[0_2px_6px_rgba(0,0,0,1)]"> commerce meets technology</span> and
                <span className="text-white font-bold drop-shadow-[0_2px_6px_rgba(0,0,0,1)]"> shopping becomes seamless</span>.
              </p>

              <div className="flex justify-center pt-6">
                <Button size="default" asChild className="px-6 py-2 bg-gradient-to-r from-primary to-accent hover:from-primary/90 hover:to-accent/90 shadow-lg hover:shadow-xl transition-all duration-300 group">
                  <Link to="/expertise">
                    Explore Opportunities
                    <ArrowRight className="ml-2 h-4 w-4 group-hover:translate-x-1 transition-transform" />
                  </Link>
                </Button>
              </div>
            </div>
          </div>
        </section>

        {/* Content Section */}
        <section className="py-8 md:py-12 relative overflow-hidden">
          <div className="absolute inset-0 pattern-dots opacity-5"></div>

          <div className="container mx-auto px-4 relative">
            <div className="max-w-6xl mx-auto">
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
                <div className="space-y-6">
                  <div className="text-center space-y-6 mb-8 lg:text-left">
                    <div className="inline-flex items-center px-4 py-2 rounded-full badge-cool">
                      <ShoppingCart className="h-4 w-4 mr-2 text-primary" />
                      <span className="text-sm font-medium gradient-text">Retail Industry</span>
                    </div>

                    <h2 className="text-2xl font-bold leading-tight">
                      <span className="text-foreground">Retail</span> <span className="gradient-text">& E-commerce</span>
                    </h2>
                  </div>

                  <div className="prose max-w-none text-muted-foreground leading-relaxed">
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
                        src={retailImage}
                        alt="Retail Industry"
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

export default Retail;
