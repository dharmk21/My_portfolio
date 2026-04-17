import { Briefcase } from "lucide-react";

const experiences = [
  {
    title: "Senior Executive – Talent Acquisition",
    company: "FSTONE Technologies, Gurugram",
    period: "Apr 2019 – Present",
    highlights: [
      "Partnered with department heads to understand hiring needs, forecast demand, and execute strategic hiring plans for Fintech roles.",
      "Leveraged LLMs (ChatGPT-4o, Gemini) with custom prompt frameworks to automate resume screening — cutting initial review time by ~60%.",
      "Used prompt engineering to generate tailored JDs and personalized outreach emails, improving response rates.",
      "Designed role-specific interview question banks using LLM prompts for structured, unbiased assessments.",
      "Applied LLM-assisted competitive talent mapping to identify passive candidates, feeding a 3x stronger pipeline.",
      "Delivered weekly dashboards and candidate funnel metrics to stakeholders.",
    ],
  },
  {
    title: "Executive – Sales Recruitment",
    company: "QUESS Corp Ltd. (HT Media – Shine.com), Gurugram",
    period: "Sept 2016 – Apr 2018",
    highlights: [
      "Recruited across tech and non-tech roles while supporting resume services and training advisory.",
      "Led talent sourcing through portals and inbound leads, coordinating with internal teams.",
      "Improved customer satisfaction by personalizing candidate journeys and coaching job seekers.",
      "Mentored junior team members on sourcing strategies and process tools.",
    ],
  },
];

const ExperienceSection = () => {
  return (
    <section id="experience" className="section-padding">
      <div className="max-w-4xl mx-auto">
        <p className="text-xs tracking-[0.3em] uppercase text-primary mb-3">Career</p>
        <h2 className="text-3xl md:text-5xl font-display font-bold mb-12">
          Professional <span className="text-gradient-gold">Experience</span>
        </h2>

        <div className="relative">
          <div className="absolute left-4 top-0 bottom-0 w-px bg-border" />

          <div className="space-y-12">
            {experiences.map((exp) => (
              <div key={exp.title} className="relative pl-12">
                <div className="absolute left-0 top-1 w-9 h-9 rounded-full bg-card border-2 border-primary flex items-center justify-center">
                  <Briefcase className="w-4 h-4 text-primary" />
                </div>

                <div className="bg-card border border-gold rounded-xl p-6 md:p-8">
                  <div className="flex flex-col md:flex-row md:items-center md:justify-between mb-4">
                    <div>
                      <h3 className="text-xl font-display font-semibold text-foreground">{exp.title}</h3>
                      <p className="text-sm text-primary">{exp.company}</p>
                    </div>
                    <span className="text-xs tracking-wider uppercase text-muted-foreground mt-1 md:mt-0">{exp.period}</span>
                  </div>
                  <ul className="space-y-3">
                    {exp.highlights.map((h, i) => (
                      <li key={i} className="text-sm text-muted-foreground flex items-start gap-2">
                        <span className="w-1.5 h-1.5 rounded-full bg-primary mt-1.5 shrink-0" />
                        {h}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default ExperienceSection;
