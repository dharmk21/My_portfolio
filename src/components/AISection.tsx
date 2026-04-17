import { Sparkles } from "lucide-react";

const aiCapabilities = [
  { title: "Resume Screening & Ranking", desc: "Structured prompts to extract skills, auto-score candidates against JD criteria. Reduced review time by 60%." },
  { title: "JD Generation", desc: "Generate inclusive, SEO-optimized job descriptions in seconds. Reduces manager review cycles by 50%." },
  { title: "Personalized Outreach at Scale", desc: "Individualized InMail/email messages per candidate profile — increasing reply rates significantly." },
  { title: "Interview Question Design", desc: "Structured, competency-based question banks tailored to specific roles and seniority levels." },
  { title: "Offer & Negotiation Coaching", desc: "AI-drafted offer letters with counter-offer scenario preparation and tailored negotiation scripts." },
  { title: "Talent Market Intelligence", desc: "Summarize industry hiring trends, salary benchmarks, and competitor talent strategies." },
];

const AISection = () => {
  return (
    <section id="ai" className="section-padding bg-card/50">
      <div className="max-w-6xl mx-auto">
        <p className="text-xs tracking-[0.3em] uppercase text-primary mb-3">Specialization</p>
        <h2 className="text-3xl md:text-5xl font-display font-bold mb-4">
          AI & Prompt <span className="text-gradient-gold">Engineering</span>
        </h2>
        <p className="text-muted-foreground mb-12 max-w-2xl">
          Actively applying Large Language Models across the full recruitment lifecycle to enhance speed, quality, and personalization.
        </p>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-5">
          {aiCapabilities.map((cap) => (
            <div key={cap.title} className="group bg-card border border-gold rounded-xl p-6 hover:glow-gold transition-all duration-300 hover:-translate-y-1">
              <Sparkles className="w-5 h-5 text-primary mb-3" />
              <h3 className="font-display font-semibold text-foreground mb-2">{cap.title}</h3>
              <p className="text-sm text-muted-foreground leading-relaxed">{cap.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default AISection;
