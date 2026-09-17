import { Database } from 'lucide-react';

const FALLBACK_IMAGE =
  "data:image/svg+xml;charset=UTF-8," +
  encodeURIComponent(
    `<svg xmlns="http://www.w3.org/2000/svg" width="800" height="600"><rect width="100%" height="100%" fill="#1f2937"/><text x="50%" y="50%" fill="#6b7280" font-family="sans-serif" font-size="28" text-anchor="middle" dominant-baseline="middle">Image unavailable</text></svg>`
  );

const handleImageError = (event: React.SyntheticEvent<HTMLImageElement>) => {
  const img = event.currentTarget;
  if (img.src !== FALLBACK_IMAGE) {
    console.error(`Failed to load project image: ${img.src}`);
    img.src = FALLBACK_IMAGE;
  }
};

const ProjectsSection = () => {
  const projects = [
    {
      title: "LLM-Based Natural Language Querying for Database",
      description: "Developed a state-of-the-art NLP chatbot using AWS Bedrock foundation models wrapped with an MCP (Model–Context–Protocol) layer to manage context and tool calls for natural language-based CRUD operations on a PostgreSQL database. Enhanced user autonomy and reduced reliance on technical teams by enabling intuitive, language-driven data access, streamlining internal query workflows and improving decision-making efficiency. Applied prompt engineering to improve response reliability and reduce hallucinations by guiding the model to accurately translate user questions into SQL queries.",
      image: "https://images.unsplash.com/photo-1677442136019-21780ecad995?w=800&h=600&fit=crop",
      technologies: ["AWS Bedrock", "RAG", "MCP Protocol", "Text-to-SQL", "PostgreSQL", "Prompt Engineering"],
      liveUrl: "#",
      demoUrl: "https://drive.google.com/file/d/1JvzBy9OkNBPnybJ8vCJkXQn3wisZXJ9m/view?usp=drive_link",
      githubUrl: "#",
      featured: true
    },
    {
      title: "Fintrack - AI-Powered Personal Finance Simulator",
      description: "Built Fintrack to bridge the gap between passive expense tracking and proactive financial planning. Developed an AI-powered personal finance platform that delivers context-aware guidance, future scenario simulation, and real-time budgeting insights. Extended the product with a Telegram-based AI assistant, Supabase Edge Functions, receipt OCR, and real-time LLM orchestration for cross-channel finance management. Strengthened scalability through a unified dashboard that consolidates spending, Splitwise sync, and event-driven budget alerts via serverless APIs.",
      image: "https://images.unsplash.com/photo-1554224155-6726b3ff858f?w=800&h=600&fit=crop",
      technologies: ["LLM Orchestration", "Supabase", "Edge Functions", "OCR", "Telegram Bot", "Serverless APIs"],
      liveUrl: "https://wealth-mind.netlify.app/",
      githubUrl: "#",
      featured: true
    },
    {
      title: "Promptline — AI Voice Agent Platform",
      description: "Designed and developed an enterprise-grade AI voice agent framework at Theoremlabs to accelerate onboarding for prospective fintech and enterprise clients. Built client-specific conversational agents using ElevenLabs, reusable agentic decision flows, and fallback logic for robust human-in-the-loop execution. Integrated website scraping and custom RAG knowledge bases to deliver context-aware responses during active calls. Own core conversation and automation workflow design, enabling multi-step task execution with a projected 50% reduction in customer query resolution time.",
      image: "https://images.unsplash.com/photo-1589254065878-42c9da997008?w=800&h=600&fit=crop",
      technologies: ["ElevenLabs", "Agentic AI", "RAG", "Web Scraping", "Prompt Engineering", "Workflow Design"],
      liveUrl: "#",
      githubUrl: "#",
      featured: false
    },
    {
      title: "Apache Airflow Event-Driven ETL Pipeline",
      description: "Designed and deployed a cloud-native, event-driven ETL platform by running Apache Airflow on AWS EC2 with reusable, parameterized DAGs for ingestion, transformation, and load orchestration. Built automated monitoring and operational visibility with DAG-level logging, retry policies, SLA tracking, and audit-friendly run metadata to improve reliability and traceability. Integrated a Streamlit self-service interface with Airflow REST APIs so business and analytics users could trigger approved data workflows on demand, track run status in real time, and reduce dependency on manual engineering intervention. Standardized pipeline templates and validation checks to accelerate onboarding of new data sources while maintaining governance, consistency, and production-grade observability.",
      image: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=800&h=600&fit=crop",
      technologies: ["Apache Airflow", "AWS EC2", "Python", "ETL", "Streamlit", "Airflow REST API"],
      liveUrl: "#",
      demoUrl: "https://drive.google.com/file/d/1O4rd3M4BDZpOHtXTgUuM9CBmDPK7LnBC/view?usp=drive_link",
      githubUrl: "#",
      featured: false
    }
  ];

  const featuredProjects = projects.filter(project => project.featured);
  const otherProjects = projects.filter(project => !project.featured);
  const hasLiveApp = (title: string) => title.includes("Fintrack");

  return (
    <section id="projects" className="py-20 bg-black/20">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">
            Featured <span className="text-green-400">Projects</span>
          </h2>
          <div className="w-24 h-1 bg-gradient-to-r from-green-500 to-blue-500 mx-auto rounded-full"></div>
        </div>

        {/* Featured Projects */}
        <div className="grid md:grid-cols-2 gap-8 mb-16">
          {featuredProjects.map((project, index) => (
            <div
              key={index}
              className="group relative bg-gray-800/40 rounded-xl overflow-hidden border border-gray-700/50 hover:border-green-500/50 transition-all duration-300 hover:transform hover:scale-105"
            >
              <div className="relative overflow-hidden">
                <img
                  src={project.image}
                  alt={project.title}
                  onError={handleImageError}
                  className="w-full h-64 object-cover group-hover:scale-110 transition-transform duration-300"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-gray-900 via-transparent to-transparent opacity-60"></div>
                
                {/* Project links overlay */}
                {hasLiveApp(project.title) && (
                  <div className="absolute top-4 right-4 flex space-x-2 opacity-0 group-hover:opacity-100 transition-opacity">
                    <a
                      href={project.liveUrl}
                      className="p-2 bg-green-600/80 hover:bg-green-600 text-white rounded-full transition-colors"
                    >
                      <Database size={16} />
                    </a>
                  </div>
                )}
              </div>

              <div className="p-6">
                <h3 className="text-xl font-bold text-white mb-3 group-hover:text-green-400 transition-colors">
                  {project.title}
                </h3>

                {(hasLiveApp(project.title) || project.demoUrl) && (
                  <div className="mb-4 flex flex-wrap gap-2">
                    {hasLiveApp(project.title) && (
                      <a
                        href={project.liveUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center rounded-full border border-green-400/40 bg-green-500/15 px-4 py-1.5 text-sm font-semibold text-green-300 transition-all duration-300 hover:bg-green-500/25 hover:text-green-200 hover:border-green-300/60"
                      >
                        Live App
                      </a>
                    )}

                    {project.demoUrl && (
                      <a
                        href={project.demoUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center rounded-full border border-blue-400/40 bg-blue-500/15 px-4 py-1.5 text-sm font-semibold text-blue-300 transition-all duration-300 hover:bg-blue-500/25 hover:text-blue-200 hover:border-blue-300/60"
                      >
                        Watch Demo
                      </a>
                    )}
                  </div>
                )}

                <p className="text-gray-300 mb-4 leading-relaxed">
                  {project.description}
                </p>
                
                <div className="flex flex-wrap gap-2 mb-4">
                  {project.technologies.map((tech, techIndex) => (
                    <span
                      key={techIndex}
                      className="px-3 py-1 bg-green-600/20 text-green-300 rounded-full text-sm border border-green-500/30"
                    >
                      {tech}
                    </span>
                  ))}
                </div>

              </div>
            </div>
          ))}
        </div>

        {/* Other Projects */}
        <div>
          <h3 className="text-2xl font-bold text-white mb-8 text-center">Other Projects</h3>
          <div className="grid md:grid-cols-2 gap-6">
            {otherProjects.map((project, index) => (
              <div
                key={index}
                className="bg-gray-800/30 p-6 rounded-lg border border-gray-700/50 hover:border-blue-500/50 transition-all duration-300 hover:bg-gray-800/50"
              >
                <div className="flex items-start justify-between mb-4">
                  <Database className="text-blue-400 flex-shrink-0" size={24} />
                  {hasLiveApp(project.title) && (
                    <div className="flex space-x-2">
                      <a href={project.liveUrl} className="text-blue-300 hover:text-white transition-colors text-sm">
                        Live App
                      </a>
                    </div>
                  )}
                </div>

                {project.demoUrl && (
                  <div className="mb-3">
                    <a
                      href={project.demoUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center rounded-full border border-blue-400/40 bg-blue-500/15 px-3 py-1 text-xs font-semibold text-blue-300 transition-all duration-300 hover:bg-blue-500/25 hover:text-blue-200 hover:border-blue-300/60"
                    >
                      Watch Demo
                    </a>
                  </div>
                )}

                <h4 className="text-lg font-semibold text-white mb-2 hover:text-blue-400 transition-colors">
                  {project.title}
                </h4>
                <p className="text-gray-300 text-sm mb-4 leading-relaxed">
                  {project.description}
                </p>

                <div className="flex flex-wrap gap-2">
                  {project.technologies.slice(0, 3).map((tech, techIndex) => (
                    <span
                      key={techIndex}
                      className="text-gray-400 text-xs"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default ProjectsSection;
