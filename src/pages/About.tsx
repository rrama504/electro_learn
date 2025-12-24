import { Card } from "@/components/ui/card";
import { BookOpen, Users, Target } from "lucide-react";

const About = () => {
  return (
    <div className="min-h-screen bg-gradient-to-b from-background via-background to-secondary/20">
      <div className="container mx-auto px-4 py-12 md:py-16">
        {/* Header */}
        <div className="text-center mb-16">
          <div className="inline-block px-4 py-2 mb-6 rounded-full bg-primary/10 border border-primary/20 backdrop-blur-sm">
            <span className="text-sm font-semibold text-primary">About Us</span>
          </div>
          <h1 className="text-5xl md:text-6xl font-extrabold mb-6 text-foreground">
            About <span className="text-gradient">ElectroLearn Explorer</span>
          </h1>
          <p className="text-xl md:text-2xl text-muted-foreground max-w-3xl mx-auto leading-relaxed">
            An open educational platform dedicated to making electronics and embedded systems learning accessible to
            everyone.
          </p>
        </div>

        {/* Mission Section */}
        <Card className="p-10 mb-12 rounded-2xl border border-border/50 shadow-xl bg-gradient-to-br from-card to-card/50">
          <div className="max-w-3xl mx-auto text-center">
            <h2 className="text-4xl font-extrabold mb-6 text-foreground flex items-center justify-center gap-3">
              <span className="w-1 h-10 bg-gradient-to-b from-primary to-accent rounded-full"></span>
              Our Mission
            </h2>
            <p className="text-lg md:text-xl text-muted-foreground leading-relaxed">
              ElectroLearn Explorer aims to bridge the gap between theoretical electronics knowledge and practical
              implementation. We provide comprehensive, easy-to-understand documentation for development boards and
              microcontrollers, complete with interactive examples and visual aids.
            </p>
          </div>
        </Card>

        {/* Features Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-12">
          <Card className="p-8 text-center rounded-2xl border border-border/50 shadow-lg hover:shadow-xl hover:-translate-y-2 transition-all duration-300 bg-gradient-to-br from-card to-card/50">
            <div className="inline-flex items-center justify-center w-20 h-20 rounded-2xl bg-gradient-to-br from-primary/20 to-primary/5 mb-6">
              <BookOpen className="w-10 h-10 text-primary" />
            </div>
            <h3 className="text-2xl font-bold mb-4 text-foreground">Comprehensive Docs</h3>
            <p className="text-muted-foreground leading-relaxed">
              Detailed specifications, pinout diagrams, and technical documentation for each device.
            </p>
          </Card>

          <Card className="p-8 text-center rounded-2xl border border-border/50 shadow-lg hover:shadow-xl hover:-translate-y-2 transition-all duration-300 bg-gradient-to-br from-card to-card/50">
            <div className="inline-flex items-center justify-center w-20 h-20 rounded-2xl bg-gradient-to-br from-accent/20 to-accent/5 mb-6">
              <Users className="w-10 h-10 text-accent" />
            </div>
            <h3 className="text-2xl font-bold mb-4 text-foreground">Community Driven</h3>
            <p className="text-muted-foreground leading-relaxed">
              Built for learners by learners. Share your projects and learn from others in the community.
            </p>
          </Card>

          <Card className="p-8 text-center rounded-2xl border border-border/50 shadow-lg hover:shadow-xl hover:-translate-y-2 transition-all duration-300 bg-gradient-to-br from-card to-card/50">
            <div className="inline-flex items-center justify-center w-20 h-20 rounded-2xl bg-gradient-to-br from-primary/20 to-accent/20 mb-6">
              <Target className="w-10 h-10 text-primary" />
            </div>
            <h3 className="text-2xl font-bold mb-4 text-foreground">Practical Focus</h3>
            <p className="text-muted-foreground leading-relaxed">
              Ready-to-use code examples and real-world projects to get you started immediately.
            </p>
          </Card>
        </div>

        {/* What We Offer */}
        <Card className="p-10 mb-12 rounded-2xl border border-border/50 shadow-xl bg-gradient-to-br from-card to-card/50">
          <h2 className="text-4xl font-extrabold mb-8 text-foreground text-center">
            <span className="text-gradient">What We Offer</span>
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-4xl mx-auto">
            <div>
              <h3 className="text-xl font-bold mb-2 text-foreground">Interactive 3D Models</h3>
              <p className="text-muted-foreground">
                Explore development boards in 3D to understand component placement and connections better.
              </p>
            </div>
            <div>
              <h3 className="text-xl font-bold mb-2 text-foreground">Detailed Pinouts</h3>
              <p className="text-muted-foreground">
                Clear pinout diagrams with descriptions for every pin, making hardware connections simple.
              </p>
            </div>
            <div>
              <h3 className="text-xl font-bold mb-2 text-foreground">Component Datasheets</h3>
              <p className="text-muted-foreground">
                Direct links to official datasheets for all components on each development board.
              </p>
            </div>
            <div>
              <h3 className="text-xl font-bold mb-2 text-foreground">Example Code</h3>
              <p className="text-muted-foreground">
                Production-ready code examples with explanations to jumpstart your projects.
              </p>
            </div>
          </div>
        </Card>

        {/* Technologies */}
        <Card className="p-10 rounded-2xl border border-border/50 shadow-xl bg-gradient-to-br from-card to-card/50">
          <h2 className="text-4xl font-extrabold mb-6 text-foreground text-center">
            Built With <span className="text-gradient">Modern Technologies</span>
          </h2>
          <div className="max-w-2xl mx-auto">
            <p className="text-muted-foreground mb-4 text-center">
              ElectroLearn Explorer is built using modern web technologies to ensure a fast, responsive, and accessible
              learning experience:
            </p>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-6">
              <div className="text-center p-4 bg-secondary/30 rounded-lg">
                <p className="font-bold text-foreground">React</p>
              </div>
              <div className="text-center p-4 bg-secondary/30 rounded-lg">
                <p className="font-bold text-foreground">TypeScript</p>
              </div>
              <div className="text-center p-4 bg-secondary/30 rounded-lg">
                <p className="font-bold text-foreground">Vite</p>
              </div>
              <div className="text-center p-4 bg-secondary/30 rounded-lg">
                <p className="font-bold text-foreground">Tailwind CSS</p>
              </div>
            </div>
          </div>
        </Card>
      </div>
    </div>
  );
};

export default About;
