import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Linkedin, Mail } from "lucide-react";
import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import SubscribeForm from "@/components/SubscribeForm";

const Consultants = () => {
  const consultants = [
    {
      name: "Sarah Johnson",
      role: "Senior Talent Acquisition Specialist",
      bio: "With over 15 years of experience in executive search and talent acquisition, Sarah has helped numerous Fortune 500 companies build exceptional teams.",
      image: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=400&h=400&fit=crop",
      expertise: ["Executive Search", "Tech Recruitment", "Leadership Hiring"]
    },
    {
      name: "Michael Chen",
      role: "Employment Branding Strategist",
      bio: "Michael specializes in creating compelling employer brands that attract top talent. His innovative approaches have transformed recruitment marketing strategies.",
      image: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=400&h=400&fit=crop",
      expertise: ["Employer Branding", "Social Media Strategy", "Content Marketing"]
    },
    {
      name: "Emily Rodriguez",
      role: "HR Consulting Lead",
      bio: "Emily brings deep expertise in organizational development and HR strategy, helping companies optimize their talent management processes.",
      image: "https://images.unsplash.com/photo-1580489944761-15a19d654956?w=400&h=400&fit=crop",
      expertise: ["HR Consulting", "Process Optimization", "Change Management"]
    },
    {
      name: "David Patel",
      role: "Executive Search Director",
      bio: "David has an extensive network of C-suite professionals and specializes in placing senior leadership across various industries.",
      image: "https://images.unsplash.com/photo-1519345182560-3f2917c472ef?w=400&h=400&fit=crop",
      expertise: ["C-Suite Placement", "Board Advisory", "Leadership Assessment"]
    }
  ];

  return (
    <div className="min-h-screen flex flex-col">
      <Navigation />
      
      <main className="flex-1">
        {/* Hero Section */}
        <section className="py-16 md:py-24 bg-gradient-to-br from-primary/5 via-accent/5 to-background">
          <div className="container mx-auto px-4">
            <div className="max-w-3xl mx-auto text-center space-y-6 animate-fade-up">
              <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-foreground">
                Meet Our Consultants
              </h1>
              <p className="text-xl text-muted-foreground">
                Our team of experienced professionals is dedicated to connecting talent with opportunities and helping organizations thrive
              </p>
            </div>
          </div>
        </section>

        {/* Consultants Section */}
        <section className="py-16 md:py-24">
          <div className="container mx-auto px-4">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
              {consultants.map((consultant, index) => (
                <Card key={index} className="overflow-hidden hover:shadow-lg transition-all duration-300 group">
                  <div className="aspect-square overflow-hidden">
                    <img 
                      src={consultant.image} 
                      alt={consultant.name}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                    />
                  </div>
                  <CardHeader>
                    <h3 className="text-xl font-bold text-foreground">{consultant.name}</h3>
                    <p className="text-primary font-medium">{consultant.role}</p>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <p className="text-sm text-muted-foreground leading-relaxed">
                      {consultant.bio}
                    </p>
                    <div className="space-y-2">
                      <p className="text-sm font-semibold text-foreground">Expertise:</p>
                      <div className="flex flex-wrap gap-2">
                        {consultant.expertise.map((skill, i) => (
                          <span key={i} className="px-2 py-1 bg-primary/10 text-primary text-xs rounded-full">
                            {skill}
                          </span>
                        ))}
                      </div>
                    </div>
                    <div className="flex gap-2 pt-2">
                      <Button size="sm" variant="outline" className="flex-1">
                        <Linkedin className="h-4 w-4 mr-1" />
                        LinkedIn
                      </Button>
                      <Button size="sm" variant="outline">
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
        <section className="py-16 bg-secondary/30">
          <div className="container mx-auto px-4">
            <div className="max-w-3xl mx-auto text-center space-y-6">
              <h2 className="text-3xl md:text-4xl font-bold text-foreground">
                Ready to Work With Us?
              </h2>
              <p className="text-lg text-muted-foreground">
                Connect with our team to discover how we can help you achieve your talent management goals
              </p>
              <Button size="lg">Schedule a Consultation</Button>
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
