import { FiExternalLink, FiGithub } from 'react-icons/fi'

interface Project {
  title: string
  description: string
  technologies: string[]
  liveLink: string
  githubLink: string
  image: string
}

export default function Projects() {
  const projects: Project[] = [
    {
      title: 'Secure Task Management System',
      description: 'A Spring Boot project leveraging OOP principles with JWT-based authentication and Google OAuth 2.0 integration for secure task management.',
      technologies: ['Java', 'Spring Boot', 'JWT', 'MySQL', 'REST APIs'],
      liveLink: 'https://github.com/manukotari',
      githubLink: 'https://github.com/manukotari',
      image: '✓'
    },
    {
      title: 'Fest Attendance System',
      description: 'QR code-based attendance tracking application with real-time duration monitoring. Responsive React interface for seamless mobile and desktop scanning.',
      technologies: ['React.js', 'QR Code', 'Real-time', 'Database'],
      liveLink: 'https://github.com/manukotari',
      githubLink: 'https://github.com/manukotari',
      image: '📱'
    },
    {
      title: 'Alumni Association Web App',
      description: 'Enhanced web application built during internship using vanilla JavaScript and CSS, improving mobile usability by 35% through responsive design.',
      technologies: ['HTML', 'CSS', 'JavaScript', 'Responsive Design'],
      liveLink: 'https://example.com',
      githubLink: 'https://github.com/manukotari',
      image: '🎓'
    },
    {
      title: 'Workflow Automation Platform',
      description: 'Built automation workflows using N8N with API integrations. Improved operational efficiency through data handling and automation pipelines.',
      technologies: ['N8N', 'APIs', 'Automation', 'Workflow'],
      liveLink: 'https://github.com/manukotari',
      githubLink: 'https://github.com/manukotari',
      image: '⚙️'
    },
    {
      title: 'Pranexity Project',
      description: 'Web development and deployment project using React and TypeScript. Collaborated with design and backend teams in Agile environment.',
      technologies: ['React', 'TypeScript', 'Agile', 'Full Stack'],
      liveLink: 'https://github.com/manukotari',
      githubLink: 'https://github.com/manukotari',
      image: '🚀'
    },
    {
      title: 'Cloud Learning Portfolio',
      description: 'Personal portfolio project showcasing cloud computing skills, web development expertise, and cloud-native application deployment on AWS.',
      technologies: ['React', 'TypeScript', 'AWS', 'Vite'],
      liveLink: 'https://portfolio.example.com',
      githubLink: 'https://github.com/manukotari',
      image: '☁️'
    }
  ]

  return (
    <section id="projects" className="py-20 bg-white dark:bg-slate-800 px-4">
      <div className="max-w-6xl mx-auto">
        {/* Section Header */}
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-slate-900 dark:text-white mb-4">
            Projects
          </h2>
          <div className="w-20 h-1 bg-primary mx-auto"></div>
        </div>

        {/* Projects Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {projects.map((project, index) => (
            <div
              key={index}
              className="bg-slate-50 dark:bg-slate-700 rounded-lg overflow-hidden hover:shadow-xl transition group"
            >
              {/* Project Image Placeholder */}
              <div className="h-48 bg-gradient-to-br from-primary to-blue-600 flex items-center justify-center group-hover:from-blue-600 group-hover:to-primary transition">
                <span className="text-6xl">{project.image}</span>
              </div>

              {/* Project Content */}
              <div className="p-6">
                <h3 className="text-xl font-bold text-slate-900 dark:text-white mb-3">
                  {project.title}
                </h3>

                <p className="text-slate-600 dark:text-slate-300 mb-4 line-clamp-2">
                  {project.description}
                </p>

                {/* Technologies */}
                <div className="flex flex-wrap gap-2 mb-6">
                  {project.technologies.slice(0, 3).map((tech, idx) => (
                    <span
                      key={idx}
                      className="px-3 py-1 bg-primary/10 dark:bg-blue-900/30 text-primary dark:text-blue-400 rounded-full text-xs font-semibold"
                    >
                      {tech}
                    </span>
                  ))}
                  {project.technologies.length > 3 && (
                    <span className="px-3 py-1 bg-primary/10 dark:bg-blue-900/30 text-primary dark:text-blue-400 rounded-full text-xs font-semibold">
                      +{project.technologies.length - 3}
                    </span>
                  )}
                </div>

                {/* Links */}
                <div className="flex gap-4">
                  <a
                    href={project.liveLink}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex-1 flex items-center justify-center gap-2 px-4 py-2 bg-primary text-white rounded-lg hover:bg-blue-600 transition font-semibold"
                  >
                    <span>Live</span>
                    <FiExternalLink className="w-4 h-4" />
                  </a>
                  <a
                    href={project.githubLink}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex-1 flex items-center justify-center gap-2 px-4 py-2 border-2 border-primary text-primary dark:text-blue-400 dark:border-blue-400 rounded-lg hover:bg-primary hover:text-white dark:hover:bg-blue-600 dark:hover:text-slate-900 transition font-semibold"
                  >
                    <span>Code</span>
                    <FiGithub className="w-4 h-4" />
                  </a>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
