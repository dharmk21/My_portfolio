import heroBg from "@/assets/hero-bg.jpg";
import { Mail, Phone, MapPin, Linkedin } from "lucide-react";

const HeroSection = () => {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
      <img
        src={heroBg}
        alt=""
        className="absolute inset-0 w-full h-full object-cover"
        width={1920}
        height={1080}
      />
      <div className="absolute inset-0 bg-background/70" />
      
      <div className="relative z-10 text-center max-w-4xl mx-auto px-6">
        <p className="text-sm tracking-[0.3em] uppercase text-muted-foreground mb-4 font-medium">
          Talent Acquisition · AI & Prompt Engineering
        </p>
        <h1 className="text-5xl md:text-7xl lg:text-8xl font-bold mb-6 font-display">
          <span className="text-gradient-gold">Dharmendra Kumar</span>
          <br />
          <span className="text-foreground">Mundotiya</span>
        </h1>
        <p className="text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto mb-10 leading-relaxed">
          Strategic Talent Acquisition Specialist with 7+ years of experience, leveraging AI & Prompt Engineering to revolutionize recruitment.
        </p>
        
        <div className="flex flex-wrap items-center justify-center gap-6 text-sm text-muted-foreground">
          <a href="mailto:Dharmk21@gmail.com" className="flex items-center gap-2 hover:text-primary transition-colors">
            <Mail className="w-4 h-4" /> Dharmk21@gmail.com
          </a>
          <a href="tel:8010442215" className="flex items-center gap-2 hover:text-primary transition-colors">
            <Phone className="w-4 h-4" /> 8010442215
          </a>
          <span className="flex items-center gap-2">
            <MapPin className="w-4 h-4" /> Gurugram, Haryana
          </span>
          <a href="https://linkedin.com" target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 hover:text-primary transition-colors">
            <Linkedin className="w-4 h-4" /> LinkedIn
          </a>
        </div>

        <div className="mt-16 animate-bounce">
          <div className="w-px h-16 bg-gradient-to-b from-primary/50 to-transparent mx-auto" />
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
