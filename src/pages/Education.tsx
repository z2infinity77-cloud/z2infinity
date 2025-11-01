import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { BookOpen, Target, ArrowRight } from "lucide-react";
import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import SubscribeForm from "@/components/SubscribeForm";
import { Link } from "react-router-dom";
import educationImage from "@/images/education 3.jpeg";

const Education = () => {
  const content = `The education industry is a vast and dynamic sector that includes organizations and businesses dedicated to providing products and services that support teaching and learning at all levels—from early childhood education to higher education and lifelong learning. It encompasses both public and private institutions such as schools, colleges, and universities, as well as companies that offer educational technology, training, and support services. Key components of the industry include educational institutions (public and private K–12 schools, charter schools, community colleges, universities, and vocational centers), supplemental education services (such as tutoring centers, test preparation providers, and after-school programs), and products ranging from traditional textbooks and school supplies to digital tools like educational software and online learning platforms. A particularly fast-growing segment is educational technology (EdTech), which provides software, hardware, and online platforms to facilitate learning, communication, and administration in educational environments. Additionally, the sector involves government bodies that regulate and oversee educational standards, as well as corporate and professional development programs that enhance workforce skills through training and executive education.

The education industry plays a crucial role in the economic development of both developed and developing nations. With rapid technological integration, education is no longer confined to traditional classrooms—educators now employ digital tools such as live streaming and video conferencing to teach and engage with students remotely. Learners can earn certifications through online academies, and universities increasingly offer online degree programs. As digital transformation reshapes the landscape, stakeholders across the education sector must embrace new technologies, particularly those driven by artificial intelligence. The future of education will prioritize mastery-based, personalized, and skill-oriented learning, allowing students to progress at their own pace and access knowledge anytime, anywhere.`;

  return (
    <div className="min-h-screen flex flex-col">
      <Navigation />

      <main className="flex-1">
        {/* Hero Section */}
        <section className="relative py-4 md:py-8 lg:py-10 overflow-hidden">
          {/* Background Elements */}
          <div className="absolute inset-0 pattern-dots opacity-5"></div>
          <div className="absolute inset-0 bg-gradient-to-br from-primary/10 via-accent/8 to-primary/5"></div>

          {/* Floating Elements */}
          <div className="absolute top-12 left-8 w-14 h-14 bg-gradient-to-br from-primary/20 to-accent/20 rounded-full animate-float"></div>
          <div className="absolute top-20 right-12 w-10 h-10 bg-gradient-to-br from-accent/20 to-primary/20 rounded-full animate-float" style={{animationDelay: '2s'}}></div>
          <div className="absolute bottom-12 left-1/4 w-8 h-8 bg-gradient-to-br from-accent/20 to-primary/20 rounded-full animate-float" style={{animationDelay: '4s'}}></div>

          <div className="container mx-auto px-4 relative">
            <div className="max-w-5xl mx-auto text-center space-y-4 animate-fade-in">
              <div className="inline-flex items-center px-4 py-2 rounded-full badge-cool mb-2">
                <BookOpen className="h-4 w-4 mr-2 text-primary" />
                <span className="text-sm font-medium gradient-text">Education Industry</span>
              </div>

              <h1 className="text-5xl md:text-7xl lg:text-8xl font-bold tracking-tight leading-tight">
                <span className="text-foreground">Education</span>
                <br />
                <span className="gradient-text">& Training</span>
              </h1>

              <p className="text-xl md:text-2xl lg:text-3xl text-muted-foreground max-w-4xl mx-auto leading-relaxed font-light">
                Discover opportunities in India's knowledge economy where
                <span className="text-primary font-semibold"> learning meets innovation</span> and
                <span className="text-accent font-semibold"> education transforms lives</span>.
              </p>

              <div className="flex justify-center pt-8">
                <Button size="lg" asChild className="text-lg px-8 py-4 bg-gradient-to-r from-primary to-accent hover:from-primary/90 hover:to-accent/90 shadow-lg hover:shadow-xl transition-all duration-300 group">
                  <Link to="/expertise">
                    Explore Opportunities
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
                      <BookOpen className="h-4 w-4 mr-2 text-primary" />
                      <span className="text-sm font-medium gradient-text">Education Industry</span>
                    </div>

                    <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold leading-tight">
                      Education &
                      <span className="gradient-text"> Training</span>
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
                        src={educationImage}
                        alt="Education Industry"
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

export default Education;
