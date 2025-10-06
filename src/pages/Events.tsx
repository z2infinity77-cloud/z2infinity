import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Calendar, Clock, MapPin } from "lucide-react";
import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import SubscribeForm from "@/components/SubscribeForm";

const Events = () => {
  const upcomingEvents = [
    {
      title: "Modern Talent Acquisition Strategies",
      date: "March 15, 2025",
      time: "2:00 PM - 3:30 PM EST",
      location: "Online Webinar",
      description: "Learn cutting-edge strategies for attracting and retaining top talent in competitive markets.",
      image: "https://images.unsplash.com/photo-1540575467063-178a50c2df87?w=800&h=500&fit=crop"
    },
    {
      title: "Executive Leadership Workshop",
      date: "March 28, 2025",
      time: "10:00 AM - 4:00 PM EST",
      location: "Virtual Event",
      description: "An intensive workshop focused on developing executive leadership skills and strategic thinking.",
      image: "https://images.unsplash.com/photo-1591115765373-5207764f72e7?w=800&h=500&fit=crop"
    },
    {
      title: "Building High-Performance Teams",
      date: "April 12, 2025",
      time: "1:00 PM - 2:30 PM EST",
      location: "Online Webinar",
      description: "Discover proven methods for creating and nurturing teams that consistently deliver exceptional results.",
      image: "https://images.unsplash.com/photo-1552664730-d307ca884978?w=800&h=500&fit=crop"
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
              <Calendar className="h-16 w-16 mx-auto text-primary" />
              <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-foreground">
                Upcoming Events
              </h1>
              <p className="text-xl text-muted-foreground">
                Join our webinars and workshops to explore effective people management strategies and improve team performance
              </p>
            </div>
          </div>
        </section>

        {/* Events Section */}
        <section className="py-16 md:py-24">
          <div className="container mx-auto px-4">
            <div className="space-y-8 max-w-5xl mx-auto">
              {upcomingEvents.map((event, index) => (
                <Card key={index} className="overflow-hidden hover:shadow-lg transition-all duration-300">
                  <div className="grid md:grid-cols-5 gap-0">
                    <div className="md:col-span-2 aspect-video md:aspect-auto">
                      <img 
                        src={event.image} 
                        alt={event.title}
                        className="w-full h-full object-cover"
                      />
                    </div>
                    <div className="md:col-span-3">
                      <CardHeader>
                        <CardTitle className="text-2xl mb-4">{event.title}</CardTitle>
                        <div className="space-y-2">
                          <div className="flex items-center text-muted-foreground">
                            <Calendar className="h-4 w-4 mr-2 text-primary" />
                            <span className="text-sm">{event.date}</span>
                          </div>
                          <div className="flex items-center text-muted-foreground">
                            <Clock className="h-4 w-4 mr-2 text-primary" />
                            <span className="text-sm">{event.time}</span>
                          </div>
                          <div className="flex items-center text-muted-foreground">
                            <MapPin className="h-4 w-4 mr-2 text-primary" />
                            <span className="text-sm">{event.location}</span>
                          </div>
                        </div>
                      </CardHeader>
                      <CardContent>
                        <p className="text-muted-foreground mb-6 leading-relaxed">
                          {event.description}
                        </p>
                        <Button size="lg">Register Now</Button>
                      </CardContent>
                    </div>
                  </div>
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
                Don't Miss Our Next Event
              </h2>
              <p className="text-lg text-muted-foreground">
                Subscribe to stay updated on all upcoming webinars and workshops
              </p>
            </div>
          </div>
        </section>

        <SubscribeForm />
      </main>

      <Footer />
    </div>
  );
};

export default Events;
