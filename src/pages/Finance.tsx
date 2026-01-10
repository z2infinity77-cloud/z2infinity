import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Banknote, Target, ArrowRight } from "lucide-react";
import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import SubscribeForm from "@/components/SubscribeForm";
import { Link } from "react-router-dom";
import financeImage from "@/images/financial 2.jpeg";
import bgImage from "@/images/bg1.png";

const Finance = () => {
  const content = `The financial services industry in India is undergoing rapid expansion, fueled by strong economic growth, increasing digital adoption, and supportive government policies. This sector is highly diversified, encompassing commercial banks, Non-Banking Financial Companies (NBFCs), mutual funds, insurance providers, and a thriving fintech ecosystem. The Indian banking system includes public, private, foreign, and cooperative banks, with commercial banks holding the majority of assets, though private banks are steadily increasing their market share in both lending and deposits. The sector's strong fundamentals—such as high capital adequacy and improved asset quality—have strengthened its resilience. Among the fastest-growing segments are NBFCs, which are expected to outpace banks in growth by 2030 and play a vital role in expanding credit access for retail, rural, and MSME sectors. The insurance industry is also witnessing rapid growth, positioning India as the fifth-largest insurance market in Asia by premium value; reforms such as the increase of the Foreign Direct Investment (FDI) limit to 100% have further enhanced its attractiveness. India's capital markets continue to expand, driven by rising numbers of listed companies and increased participation from both domestic and foreign investors, while the mutual fund industry sees significant growth in assets under management. Meanwhile, India's fintech sector, the third-largest in the world, is powered by a robust digital public infrastructure—including Aadhaar and the Unified Payments Interface (UPI)—and is revolutionizing financial services through innovations in digital lending, wealth management, and seamless payments. Looking ahead, emerging technologies such as 5G, machine learning, artificial intelligence, blockchain, and smart algorithms are expected to further transform how financial institutions operate and engage with clients over the next decade.`;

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
                <Banknote className="h-4 w-4 mr-2 text-primary" />
                <span className="text-sm font-medium gradient-text">Financial Services Industry</span>
              </div>

              <h1 className="text-3xl md:text-4xl lg:text-5xl font-bold tracking-tight leading-tight">
                <span className="text-white drop-shadow-[0_4px_12px_rgba(0,0,0,1)] font-extrabold">Banking</span>
                <br />
                <span className="text-white drop-shadow-[0_4px_12px_rgba(0,0,0,1)] font-extrabold">&</span>
                <br />
                <span className="text-white drop-shadow-[0_4px_12px_rgba(0,0,0,1)] font-extrabold">Financial Services</span>
              </h1>

              <p className="text-base md:text-lg lg:text-xl text-white max-w-4xl mx-auto leading-relaxed font-medium drop-shadow-[0_3px_8px_rgba(0,0,0,1)]">
                Discover opportunities in India's financial revolution where
                <span className="text-white font-bold drop-shadow-[0_2px_6px_rgba(0,0,0,1)]"> technology meets finance</span> and
                <span className="text-white font-bold drop-shadow-[0_2px_6px_rgba(0,0,0,1)]"> innovation drives inclusion</span>.
              </p>

              <div className="flex justify-center pt-6">
                <Button size="default" asChild className="px-6 py-2 bg-gradient-to-r from-primary to-accent hover:from-primary/90 hover:to-accent/90 shadow-lg hover:shadow-xl transition-all duration-300 group">
                  <Link to="/expertise">
                    Discover Opportunities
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
                      <Banknote className="h-4 w-4 mr-2 text-primary" />
                      <span className="text-sm font-medium gradient-text">Financial Services Industry</span>
                    </div>

                    <h2 className="text-2xl font-bold leading-tight">
                      Banking &
                      <span className="gradient-text"> Financial Services</span>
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
                        src={financeImage}
                        alt="Financial Services Industry"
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

export default Finance;
