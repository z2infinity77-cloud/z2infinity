import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { useToast } from "@/hooks/use-toast";
import { Mail } from "lucide-react";

const SubscribeForm = () => {
  const [email, setEmail] = useState("");
  const { toast } = useToast();

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (email) {
      toast({
        title: "Successfully subscribed!",
        description: "Thank you for subscribing to our talent management insights.",
      });
      setEmail("");
    }
  };

  return (
    <section className="py-16 bg-primary text-primary-foreground">
      <div className="container mx-auto px-4">
        <div className="max-w-2xl mx-auto text-center space-y-6">
          <Mail className="h-12 w-12 mx-auto opacity-90" />
          <h2 className="text-3xl md:text-4xl font-bold">
            Subscribe for Updates
          </h2>
          <p className="text-lg opacity-90">
            Stay informed with the latest insights on talent management and industry trends
          </p>
          <form onSubmit={handleSubmit} className="flex flex-col sm:flex-row gap-3 max-w-md mx-auto">
            <Input
              type="email"
              placeholder="Enter your email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
              className="flex-1 bg-primary-foreground text-foreground"
            />
            <Button type="submit" variant="secondary" className="font-medium">
              Subscribe
            </Button>
          </form>
        </div>
      </div>
    </section>
  );
};

export default SubscribeForm;
