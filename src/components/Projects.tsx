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
      title: 'E-Commerce Platform',
      description: 'A full-featured e-commerce platform with product catalog, shopping cart, and payment integration.',
      technologies: ['React', 'TypeScript', 'Node.js', 'MongoDB', 'Stripe'],
      liveLink: 'https://example.com',
      githubLink: 'https://github.com',
      image: '🛒'
    },
    {
      title: 'Task Management App',
      description: 'A collaborative task management application with real-time updates and drag-and-drop functionality.',
      technologies: ['React', 'Firebase', 'Tailwind CSS', 'Redux'],
      liveLink: 'https://example.com',
      githubLink: 'https://github.com',
      image: '✓'
    },
    {
      title: 'Weather Dashboard',
      description: 'A responsive weather application displaying real-time weather data with beautiful UI and animations.',
      technologies: ['React', 'TypeScript', 'API Integration', 'Tailwind CSS'],
      liveLink: 'https://example.com',
      githubLink: 'https://github.com',
      image: '🌤️'
    },
    {
      title: 'Blog Platform',
      description: 'A modern blogging platform with markdown support, comments, and user authentication.',
      technologies: ['Next.js', 'PostgreSQL', 'TypeScript', 'Tailwind CSS'],
      liveLink: 'https://example.com',
      githubLink: 'https://github.com',
      image: '📝'
    },
    {
      title: 'Social Chat Application',
      description: 'Real-time messaging application with user profiles, group chats, and file sharing capabilities.',
      technologies: ['React', 'Socket.io', 'Node.js', 'MongoDB'],
      liveLink: 'https://example.com',
      githubLink: 'https://github.com',
      image: '💬'
    },
    {
      title: 'Fitness Tracker',
      description: 'A fitness tracking app with workout logging, progress visualization, and goal setting features.',
      technologies: ['React', 'Chart.js', 'Firebase', 'Mobile-responsive'],
      liveLink: 'https://example.com',
      githubLink: 'https://github.com',
      image: '💪'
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
