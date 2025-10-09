import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Youtube, Instagram, Mail } from "lucide-react";
import heroImage from "@/assets/hero-image.jpg";

const Index = () => {
  return (
    <div className="min-h-screen bg-background">
      {/* Hero Section */}
      <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
        <div
          className="absolute inset-0 bg-cover bg-center"
          style={{
            backgroundImage: `url(${heroImage})`,
          }}
        >
          <div className="absolute inset-0 bg-gradient-to-b from-background/80 via-background/60 to-background"></div>
        </div>
        
        <div className="relative z-10 max-w-4xl mx-auto px-6 text-center animate-fade-in">
          <h1 className="text-5xl md:text-7xl font-bold mb-6 bg-gradient-hero bg-clip-text text-transparent">
            Fuse Chayaphat
          </h1>
          <p className="text-xl md:text-2xl text-foreground mb-8 max-w-2xl mx-auto">
            Follow my 6-week journey from Thailand to the University of Surrey
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
            <Button 
              variant="hero" 
              size="lg"
              className="w-full sm:w-auto"
              onClick={() => window.open('https://www.youtube.com/channel/UCehRYv_ySK1iESJW7rJU3dA', '_blank')}
            >
              <Youtube className="mr-2 h-5 w-5" />
              Subscribe on YouTube
            </Button>
            <Button 
              variant="outline" 
              size="lg"
              className="w-full sm:w-auto"
              onClick={() => document.getElementById('about')?.scrollIntoView({ behavior: 'smooth' })}
            >
              Learn More
            </Button>
          </div>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="py-20 px-6 bg-muted/30">
        <div className="max-w-4xl mx-auto animate-slide-up">
          <h2 className="text-3xl md:text-4xl font-bold text-center mb-12">
            About the Journey
          </h2>
          <div className="grid md:grid-cols-2 gap-8">
            <Card className="shadow-soft hover:shadow-accent transition-all duration-300">
              <CardContent className="p-6">
                <h3 className="text-xl font-semibold mb-3 text-primary">Who I Am</h3>
                <p className="text-muted-foreground">
                  I'm an 18-year-old student from Thailand documenting my experience studying at the University of Surrey in England for 6 weeks.
                </p>
              </CardContent>
            </Card>
            <Card className="shadow-soft hover:shadow-accent transition-all duration-300">
              <CardContent className="p-6">
                <h3 className="text-xl font-semibold mb-3 text-primary">What to Expect</h3>
                <p className="text-muted-foreground">
                  Join me as I explore university life, British culture, and share my adventures as an international student in the UK.
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Video Highlights Section */}
      <section className="py-20 px-6">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-3xl md:text-4xl font-bold text-center mb-12">
            Video Highlights
          </h2>
          <div className="grid md:grid-cols-3 gap-6">
            {[
              { title: "Week 1: Arrival", desc: "First impressions of Surrey" },
              { title: "Campus Tour", desc: "Exploring university facilities" },
              { title: "Student Life", desc: "Daily routines and experiences" },
            ].map((video, index) => (
              <Card 
                key={index} 
                className="overflow-hidden shadow-soft hover:shadow-accent transition-all duration-300 hover:scale-105 cursor-pointer"
                onClick={() => window.open('https://www.youtube.com/channel/UCehRYv_ySK1iESJW7rJU3dA', '_blank')}
              >
                <div className="aspect-video bg-gradient-primary flex items-center justify-center">
                  <Youtube className="h-12 w-12 text-primary-foreground" />
                </div>
                <CardContent className="p-4">
                  <h3 className="font-semibold mb-2">{video.title}</h3>
                  <p className="text-sm text-muted-foreground">{video.desc}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 px-6 bg-gradient-primary">
        <div className="max-w-3xl mx-auto text-center text-primary-foreground">
          <h2 className="text-3xl md:text-4xl font-bold mb-6">
            Don't Miss the Journey
          </h2>
          <p className="text-lg mb-8 opacity-90">
            Subscribe to my YouTube channel for weekly vlogs and updates from Surrey!
          </p>
          <Button 
            size="lg"
            variant="secondary"
            onClick={() => window.open('https://www.youtube.com/channel/UCehRYv_ySK1iESJW7rJU3dA', '_blank')}
          >
            <Youtube className="mr-2 h-5 w-5" />
            Subscribe Now
          </Button>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-12 px-6 bg-muted/30">
        <div className="max-w-4xl mx-auto text-center">
          <h3 className="text-xl font-semibold mb-4">Connect With Me</h3>
          <div className="flex justify-center gap-6 mb-6">
            <Button
              variant="ghost"
              size="icon"
              onClick={() => window.open('https://www.youtube.com/channel/UCehRYv_ySK1iESJW7rJU3dA', '_blank')}
            >
              <Youtube className="h-6 w-6" />
            </Button>
            <Button
              variant="ghost"
              size="icon"
              onClick={() => window.open('https://www.instagram.com/fuse_chayaphat/', '_blank')}
            >
              <Instagram className="h-6 w-6" />
            </Button>
            <Button
              variant="ghost"
              size="icon"
              onClick={() => window.location.href = 'mailto:phanphaenc@gmail.com'}
            >
              <Mail className="h-6 w-6" />
            </Button>
          </div>
          <p className="text-sm text-muted-foreground">
            © 2024 Fuse Chayaphat. All rights reserved.
          </p>
        </div>
      </footer>
    </div>
  );
};

export default Index;
