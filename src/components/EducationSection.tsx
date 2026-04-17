import { GraduationCap, Award } from "lucide-react";

const EducationSection = () => {
  return (
    <section id="education" className="section-padding">
      <div className="max-w-6xl mx-auto">
        <div className="grid md:grid-cols-2 gap-12">
          {/* Education */}
          <div>
            <p className="text-xs tracking-[0.3em] uppercase text-primary mb-3">Education</p>
            <h2 className="text-3xl md:text-4xl font-display font-bold mb-8">
              Academic <span className="text-gradient-gold">Background</span>
            </h2>
            <div className="space-y-6">
              <div className="bg-card border border-gold rounded-xl p-6 flex gap-4">
                <GraduationCap className="w-6 h-6 text-primary shrink-0 mt-1" />
                <div>
                  <h3 className="font-display font-semibold text-foreground">MBA in Human Resource Management</h3>
                  <p className="text-sm text-muted-foreground">SVKM's NMIMS – Expected April 2026</p>
                </div>
              </div>
              <div className="bg-card border border-gold rounded-xl p-6 flex gap-4">
                <GraduationCap className="w-6 h-6 text-primary shrink-0 mt-1" />
                <div>
                  <h3 className="font-display font-semibold text-foreground">BCA – Bachelor of Computer Applications</h3>
                  <p className="text-sm text-muted-foreground">University of Rajasthan – 2012</p>
                </div>
              </div>
            </div>
          </div>

          {/* Certifications */}
          <div>
            <p className="text-xs tracking-[0.3em] uppercase text-primary mb-3">Credentials</p>
            <h2 className="text-3xl md:text-4xl font-display font-bold mb-8">
              <span className="text-gradient-gold">Certifications</span>
            </h2>
            <div className="space-y-4">
              {[
                "Prompt Engineering for LLMs in HR & Recruitment – LinkedIn Learning (2026)",
                "AI in Talent Acquisition: Practical Applications – LinkedIn Learning (2025–26)",
                "Recruitment Analytics & Talent Sourcing Strategies – LinkedIn Learning",
                "1-Year Certification – ASP.NET, NIIT Gurgaon",
              ].map((cert) => (
                <div key={cert} className="flex items-start gap-3 text-sm text-muted-foreground">
                  <Award className="w-4 h-4 text-primary shrink-0 mt-0.5" />
                  {cert}
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default EducationSection;
