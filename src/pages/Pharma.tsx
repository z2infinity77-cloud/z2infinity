import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Microscope, Target, ArrowRight } from "lucide-react";
import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import SubscribeForm from "@/components/SubscribeForm";
import { Link } from "react-router-dom";
import pharmaImage from "@/images/pharma 1.jpg";
import bgImage from "@/images/bg1.png";

const Pharma = () => {
  const content = `The pharmaceutical industry encompasses the sector devoted to developing, producing, and marketing drugs and medicines aimed at curing, preventing, or managing diseases. It includes companies that engage in research, conduct extensive testing, manufacture products such as tablets and vaccines, and distribute them to consumers. This industry is a cornerstone of healthcare, ensuring the availability of life-saving and life-sustaining treatments.

Recognized as one of the most high-tech and capital-intensive sectors, it is often referred to as the "lifeline" industry because its products play an essential role in alleviating human suffering caused by illness. Beyond its healthcare contributions, the pharmaceutical industry significantly strengthens economies by generating millions of jobs and contributing to export revenues.

A defining characteristic of this industry is that its products are indispensable—there are no true substitutes for medicines. As one of the most technology-driven fields, research and development (R&D) investment is fundamental to its growth. R&D and profitability are deeply interconnected, as innovation drives success in this sector. Research efforts focus on finding solutions to evolving medical needs and advancing existing treatments.

On a global scale, the pharmaceutical industry has a profound economic impact, with companies competing and collaborating across borders. India, often called the "pharmacy of the world," plays a leading role due to its vast production of generic medicines and vaccines. Looking ahead, the industry's evolution will likely emphasize personalized medicine, gene therapy, and the integration of artificial intelligence to accelerate drug discovery and development.`;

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
                <Microscope className="h-4 w-4 mr-2 text-primary" />
                <span className="text-sm font-medium gradient-text">Pharmaceutical Industry</span>
              </div>

              <h1 className="text-3xl md:text-4xl lg:text-5xl font-bold tracking-tight leading-tight">
                <span className="text-white drop-shadow-[0_4px_12px_rgba(0,0,0,1)] font-extrabold">Pharmaceuticals</span>
                <br />
                <span className="text-white drop-shadow-[0_4px_12px_rgba(0,0,0,1)] font-extrabold">&</span>
                <br />
                <span className="text-white drop-shadow-[0_4px_12px_rgba(0,0,0,1)] font-extrabold">Healthcare</span>
              </h1>

              <p className="text-base md:text-lg lg:text-xl text-white max-w-4xl mx-auto leading-relaxed font-medium drop-shadow-[0_3px_8px_rgba(0,0,0,1)]">
                Explore opportunities in India's life sciences sector where
                <span className="text-white font-bold drop-shadow-[0_2px_6px_rgba(0,0,0,1)]"> innovation saves lives</span> and
                <span className="text-white font-bold drop-shadow-[0_2px_6px_rgba(0,0,0,1)]"> research drives progress</span>.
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
                      <Microscope className="h-4 w-4 mr-2 text-primary" />
                      <span className="text-sm font-medium gradient-text">Pharmaceutical Industry</span>
                    </div>

                    <h2 className="text-2xl font-bold leading-tight">
                      Pharmaceuticals &
                      <span className="gradient-text"> Healthcare</span>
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
                        src={pharmaImage}
                        alt="Pharmaceutical Industry"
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

export default Pharma;
