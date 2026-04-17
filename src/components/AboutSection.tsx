const highlights = [
  { value: "7+", label: "Years Experience" },
  { value: "60%", label: "Faster Screening with AI" },
  { value: "3x", label: "Stronger Pipeline" },
  { value: "50%", label: "Reduced Review Cycles" },
];

const AboutSection = () => {
  return (
    <section id="about" className="section-padding">
      <div className="max-w-6xl mx-auto">
        <p className="text-xs tracking-[0.3em] uppercase text-primary mb-3">About</p>
        <h2 className="text-3xl md:text-5xl font-display font-bold mb-8">
          Professional <span className="text-gradient-gold">Summary</span>
        </h2>
        
        <div className="grid md:grid-cols-2 gap-12 items-start">
          <div className="space-y-5 text-muted-foreground leading-relaxed">
            <p>
              Strategic and performance-driven Talent Acquisition Specialist with 7+ years of experience in building and scaling high-performing teams through advanced sourcing techniques and proactive talent engagement.
            </p>
            <p>
              Expert in identifying and attracting passive candidates using LinkedIn Recruiter, Boolean/X-ray search, talent mapping, and competitive intelligence. Proven success in hiring for modern tech stacks including Cloud, DevOps, ML, Data Engineering, Cybersecurity, and Full-Stack Development.
            </p>
            <p>
              Skilled in Prompt Engineering for LLMs to automate resume screening, generate tailored JDs, design interview questions, and craft personalized candidate outreach at scale.
            </p>
          </div>

          <div className="grid grid-cols-2 gap-4">
            {highlights.map((h) => (
              <div key={h.label} className="bg-card border border-gold rounded-lg p-6 text-center glow-gold">
                <div className="text-3xl md:text-4xl font-bold text-gradient-gold font-display">{h.value}</div>
                <div className="text-sm text-muted-foreground mt-2">{h.label}</div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default AboutSection;
