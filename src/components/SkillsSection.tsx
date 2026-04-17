import { Search, Brain, Settings } from "lucide-react";

const skillCategories = [
  {
    title: "Recruitment & Sourcing",
    icon: Search,
    skills: [
      "Talent Sourcing & Pipeline Strategy",
      "Full-Cycle Recruitment",
      "Boolean / X-Ray Search",
      "Stakeholder Management",
      "ATS / CRM Systems",
      "Hiring Analytics Dashboards",
    ],
  },
  {
    title: "AI / Prompt Engineering",
    icon: Brain,
    skills: [
      "Prompt Engineering for LLMs",
      "AI-Driven Resume Screening",
      "Generative AI: JD & Interview Design",
      "Automated Candidate Outreach (GPT)",
      "LLM-Assisted Talent Mapping",
      "ChatGPT-4o, Gemini, Copilot",
    ],
  },
  {
    title: "Process & Strategy",
    icon: Settings,
    skills: [
      "Interview Process Design",
      "Offer Management & Onboarding",
      "DEI Hiring",
      "Employer Branding",
      "Executive Search",
      "Recruitment Marketing",
    ],
  },
];

const SkillsSection = () => {
  return (
    <section id="skills" className="section-padding bg-card/50">
      <div className="max-w-6xl mx-auto">
        <p className="text-xs tracking-[0.3em] uppercase text-primary mb-3">Expertise</p>
        <h2 className="text-3xl md:text-5xl font-display font-bold mb-12">
          Core <span className="text-gradient-gold">Skills</span>
        </h2>

        <div className="grid md:grid-cols-3 gap-6">
          {skillCategories.map((cat) => (
            <div key={cat.title} className="bg-card border border-gold rounded-xl p-8 hover:glow-gold transition-shadow duration-300">
              <cat.icon className="w-8 h-8 text-primary mb-4" />
              <h3 className="text-xl font-display font-semibold mb-6 text-foreground">{cat.title}</h3>
              <ul className="space-y-3">
                {cat.skills.map((skill) => (
                  <li key={skill} className="text-sm text-muted-foreground flex items-start gap-2">
                    <span className="w-1.5 h-1.5 rounded-full bg-primary mt-1.5 shrink-0" />
                    {skill}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default SkillsSection;
