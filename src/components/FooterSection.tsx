import { Mail, Phone, Linkedin } from "lucide-react";

const FooterSection = () => {
  return (
    <footer className="border-t border-gold py-12 px-6">
      <div className="max-w-6xl mx-auto flex flex-col md:flex-row items-center justify-between gap-6">
        <div>
          <span className="font-display text-lg font-bold text-gradient-gold">Dharmendra Kumar Mundotiya</span>
          <p className="text-xs text-muted-foreground mt-1">Senior Talent Acquisition Specialist · AI & Prompt Engineering</p>
        </div>
        <div className="flex items-center gap-6 text-muted-foreground text-sm">
          <a href="mailto:Dharmk21@gmail.com" className="hover:text-primary transition-colors"><Mail className="w-5 h-5" /></a>
          <a href="tel:8010442215" className="hover:text-primary transition-colors"><Phone className="w-5 h-5" /></a>
          <a href="https://linkedin.com" target="_blank" rel="noopener noreferrer" className="hover:text-primary transition-colors"><Linkedin className="w-5 h-5" /></a>
        </div>
      </div>
    </footer>
  );
};

export default FooterSection;
