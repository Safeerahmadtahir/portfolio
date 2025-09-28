import Link from "next/link";

const Projects = () => {
  const projects = [
    {
      title: "AI Chat Application",
      description: "A real-time chat application powered by AI with Next.js and WebSocket integration.",
      link: "#",
      tech: ["Next.js", "AI/ML", "WebSocket"]
    },
    {
      title: "E-commerce Platform",
      description: "Modern e-commerce solution with payment integration and responsive design.",
      link: "#",
      tech: ["Next.js", "Tailwind", "Stripe"]
    },
    {
      title: "Portfolio Website",
      description: "Responsive portfolio website showcasing modern web development practices.",
      link: "#",
      tech: ["Next.js", "Tailwind", "TypeScript"]
    },
    {
      title: "Task Management App",
      description: "Collaborative task management application with real-time updates.",
      link: "#",
      tech: ["React", "Node.js", "MongoDB"]
    },
    {
      title: "Weather Dashboard",
      description: "Interactive weather dashboard with data visualization and forecasting.",
      link: "#",
      tech: ["Next.js", "Chart.js", "API"]
    },
    {
      title: "Blog Platform",
      description: "Content management system with markdown support and SEO optimization.",
      link: "#",
      tech: ["Next.js", "MDX", "Tailwind"]
    }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-600 via-purple-600 to-teal-500 py-20">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h1 className="text-4xl sm:text-5xl font-bold text-white mb-6">My Projects</h1>
          <p className="text-xl text-blue-100 max-w-3xl mx-auto">
            Here are some of the projects I've worked on, showcasing my skills in modern web development.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {projects.map((project, index) => (
            <div
              key={index}
              className="bg-white/10 backdrop-blur-md rounded-lg p-6 shadow-lg hover:shadow-xl transition-all duration-300 hover:-translate-y-2"
            >
              <h3 className="text-xl font-semibold text-white mb-3">{project.title}</h3>
              <p className="text-blue-100 mb-4 leading-relaxed">{project.description}</p>
              
              <div className="flex flex-wrap gap-2 mb-4">
                {project.tech.map((tech, techIndex) => (
                  <span
                    key={techIndex}
                    className="bg-white/20 text-white text-sm px-3 py-1 rounded-full"
                  >
                    {tech}
                  </span>
                ))}
              </div>

              <Link
                href={project.link}
                className="inline-block bg-white text-blue-600 px-6 py-2 rounded-full font-semibold hover:bg-blue-50 transition-colors shadow-md hover:shadow-lg"
              >
                View Project
              </Link>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Projects;