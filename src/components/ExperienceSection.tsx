import { Briefcase } from 'lucide-react';

const ExperienceSection = () => {
  const experiences = [
    {
      title: "Forward Deployed Engineer",
      company: "Theoremlabs Partners LLC",
      period: "Sep 2024 - Present",
      location: "Charlotte, NC",
      description: [
        "Partnered directly with the CTO, technical stakeholders, and customer-facing teams to convert ambiguous business requirements into prompt engineering frameworks and production AI deployment plans",
        "Built a full-load data pipeline that ingests and standardizes 20+ CSV datasets daily using Python automation and schema mapping, eliminating manual reporting workflows and improving data reliability for fintech clients",
        "Architected RabbitMQ-based real-time integration pipelines to generate augmented datasets for ML training and evaluation, improving downstream analytical accuracy and system scalability",
        "Reduced time-to-production by deploying and managing AI feature pipelines through AWS serverless services, Jenkins, and GitLab CI/CD, removing release bottlenecks in model and feature delivery",
        "Built a Microsoft Copilot-powered agentic AI assistant with RAG and prompt evaluation, reducing enterprise knowledge retrieval time by 60% for financial advisors",
        "Designed and developed reusable AI accelerator POCs to speed up experimentation and de-risk enterprise AI adoption for prospective fintech clients",
        "Leading Promptline development: building AI voice agent workflows with ElevenLabs and web-scraped knowledge bases to enable context-aware, multi-step enterprise task execution over calls"
      ],
      technologies: ["Python", "AWS Lambda", "AWS API Gateway", "S3", "Jenkins", "GitLab CI/CD", "Microsoft Copilot", "RAG", "Prompt Engineering", "SQL", "RabbitMQ", "ElevenLabs", "AI Voice Agents"]
    },
    {
      title: "Instructional Assistant",
      company: "University of North Carolina at Charlotte",
      period: "Oct 2022 - Apr 2024",
      location: "Charlotte, NC",
      description: [
        "Facilitated Python lab sessions where I helped students learn Python scripting, problem-solving techniques, and debugging strategies through hands-on coding exercises",
        "Built and maintained PowerBI dashboards that visualized key academic metrics, helping faculty members track student performance trends and make data-driven decisions about course improvements"
      ],
      technologies: ["Python", "PowerBI"]
    },
    {
      title: "Software Developer Intern",
      company: "Persistent Systems",
      period: "Jan 2022 - Jun 2022",
      location: "Pune, India",
      description: [
        "Partnered with customer engineering teams to define business use cases and build React + TypeScript dashboards for real-time infrastructure observability",
        "Designed secure and scalable API Gateway-Lambda integrations to support proof-of-concept deployments and technical demos",
        "Accelerated adoption of cloud and AI/ML solutions by improving observability, access control, and technical readiness across customer-facing workflows"
      ],
      technologies: ["React", "TypeScript", "AWS API Gateway", "AWS Lambda", "Python"]
    }
  ];

  return (
    <section id="experience" className="py-20">
      <div className="max-w-6xl mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">
            My <span className="text-purple-400">Experience</span>
          </h2>
          <div className="w-24 h-1 bg-gradient-to-r from-purple-500 to-pink-500 mx-auto rounded-full"></div>
        </div>

        <div className="relative">
          {/* Timeline line */}
          <div className="absolute left-8 md:left-1/2 top-0 bottom-0 w-0.5 bg-gradient-to-b from-blue-500 via-purple-500 to-pink-500 transform md:-translate-x-0.5"></div>

          <div className="space-y-12">
            {experiences.map((exp, index) => (
              <div
                key={index}
                className={`relative flex flex-col md:flex-row items-start md:items-center ${
                  index % 2 === 0 ? 'md:flex-row-reverse' : ''
                }`}
              >
                {/* Timeline dot */}
                <div className="absolute left-6 md:left-1/2 w-4 h-4 bg-gradient-to-r from-blue-500 to-purple-500 rounded-full transform md:-translate-x-2 z-10 animate-glow"></div>

                {/* Content */}
                <div className={`w-full md:w-5/12 ml-16 md:ml-0 ${index % 2 === 0 ? 'md:pr-8' : 'md:pl-8'}`}>
                  <div className="bg-gray-800/40 backdrop-blur-sm p-6 rounded-lg border border-gray-700/50 hover:border-purple-500/50 transition-all duration-300 hover:bg-gray-800/60">
                    <div className="flex items-center mb-3">
                      <Briefcase className="text-purple-400 mr-3" size={20} />
                      <span className="text-purple-400 text-sm font-medium">{exp.period}</span>
                    </div>
                    
                    <h3 className="text-xl font-bold text-white mb-2">{exp.title}</h3>
                    <h4 className="text-lg text-blue-400 mb-1">{exp.company}</h4>
                    <p className="text-gray-400 text-sm mb-4">{exp.location}</p>
                    
                    <ul className="text-gray-300 mb-4 leading-relaxed space-y-2">
                      {exp.description.map((point, pointIndex) => (
                        <li key={pointIndex} className="flex items-start">
                          <span className="text-purple-400 mr-2 mt-1">•</span>
                          <span className="text-sm">{point}</span>
                        </li>
                      ))}
                    </ul>
                    
                    <div className="flex flex-wrap gap-2">
                      {exp.technologies.map((tech, techIndex) => (
                        <span
                          key={techIndex}
                          className="px-3 py-1 bg-purple-600/20 text-purple-300 rounded-full text-sm border border-purple-500/30"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>

                {/* Spacer for larger screens */}
                <div className="hidden md:block w-2/12"></div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default ExperienceSection;
