import {
  FiCloud,
  FiExternalLink,
  FiGithub,
  FiLayers,
  FiMonitor,
  FiSettings,
  FiShield,
  FiSmartphone
} from 'react-icons/fi'
import type { ElementType } from 'react'

interface Project {
  title: string
  description: string
  technologies: string[]
  liveLink: string
  githubLink: string
  icon: ElementType
}

export default function Projects() {
  const projects: Project[] = [
    {
      title: 'Secure Task Management System',
      description: 'A Spring Boot project leveraging OOP principles with JWT-based authentication and Google OAuth 2.0 integration for secure task management.',
      technologies: ['Java', 'Spring Boot', 'JWT', 'MySQL', 'REST APIs'],
      liveLink: 'https://github.com/manukotari',
      githubLink: 'https://github.com/manukotari',
      icon: FiShield
    },
    {
      title: 'Fest Attendance System',
      description: 'QR code-based attendance tracking application with real-time duration monitoring. Responsive React interface for seamless mobile and desktop scanning.',
      technologies: ['React.js', 'QR Code', 'Real-time', 'Database'],
      liveLink: 'https://github.com/manukotari',
      githubLink: 'https://github.com/manukotari',
      icon: FiSmartphone
    },
    {
      title: 'Alumni Association Web App',
      description: 'Enhanced web application built during internship using vanilla JavaScript and CSS, improving mobile usability by 35% through responsive design.',
      technologies: ['HTML', 'CSS', 'JavaScript', 'Responsive Design'],
      liveLink: 'https://example.com',
      githubLink: 'https://github.com/manukotari',
      icon: FiMonitor
    },
    {
      title: 'Workflow Automation Platform',
      description: 'Built automation workflows using N8N with API integrations. Improved operational efficiency through data handling and automation pipelines.',
      technologies: ['N8N', 'APIs', 'Automation', 'Workflow'],
      liveLink: 'https://github.com/manukotari',
      githubLink: 'https://github.com/manukotari',
      icon: FiSettings
    },
    {
      title: 'Pranexity Project',
      description: 'Web development and deployment project using React and TypeScript. Collaborated with design and backend teams in Agile environment.',
      technologies: ['React', 'TypeScript', 'Agile', 'Full Stack'],
      liveLink: 'https://github.com/manukotari',
      githubLink: 'https://github.com/manukotari',
      icon: FiLayers
    },
    {
      title: 'Cloud Learning Portfolio',
      description: 'Personal portfolio project showcasing cloud computing skills, web development expertise, and cloud-native application deployment on AWS.',
      technologies: ['React', 'TypeScript', 'AWS', 'Vite'],
      liveLink: 'https://portfolio.example.com',
      githubLink: 'https://github.com/manukotari',
      icon: FiCloud
    }
  ]

  return (
    <section id="projects" className="section-shell bg-white px-4 py-20 dark:bg-[#0d1422]">
      <div className="mx-auto max-w-6xl">
        <div className="mb-16 text-center">
          <h2 className="mb-4 text-4xl font-bold text-slate-900 dark:text-white md:text-5xl">
            Projects
          </h2>
          <div className="mx-auto h-1 w-20 bg-primary"></div>
        </div>

        <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
          {projects.map((project, index) => {
            const Icon = project.icon

            return (
              <div
                key={index}
                className="depth-card group overflow-hidden rounded-lg bg-slate-50 dark:bg-slate-700"
              >
                <div className="project-screen flex h-48 items-center justify-center">
                  <Icon className="h-16 w-16 text-white drop-shadow-[0_12px_22px_rgba(15,23,42,0.35)] transition duration-500 group-hover:scale-110" />
                </div>

                <div className="p-6">
                  <h3 className="mb-3 text-xl font-bold text-slate-900 dark:text-white">
                    {project.title}
                  </h3>

                  <p className="mb-4 line-clamp-2 text-slate-600 dark:text-slate-300">
                    {project.description}
                  </p>

                  <div className="mb-6 flex flex-wrap gap-2">
                    {project.technologies.slice(0, 3).map((tech, idx) => (
                      <span
                        key={idx}
                        className="rounded-full bg-primary/10 px-3 py-1 text-xs font-semibold text-primary dark:bg-blue-900/30 dark:text-blue-400"
                      >
                        {tech}
                      </span>
                    ))}
                    {project.technologies.length > 3 && (
                      <span className="rounded-full bg-primary/10 px-3 py-1 text-xs font-semibold text-primary dark:bg-blue-900/30 dark:text-blue-400">
                        +{project.technologies.length - 3}
                      </span>
                    )}
                  </div>

                  <div className="flex gap-4">
                    <a
                      href={project.liveLink}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex flex-1 items-center justify-center gap-2 rounded-lg bg-primary px-4 py-2 font-semibold text-white transition hover:bg-blue-600"
                    >
                      <span>Live</span>
                      <FiExternalLink className="h-4 w-4" />
                    </a>
                    <a
                      href={project.githubLink}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex flex-1 items-center justify-center gap-2 rounded-lg border-2 border-primary px-4 py-2 font-semibold text-primary transition hover:bg-primary hover:text-white dark:border-blue-400 dark:text-blue-400 dark:hover:bg-blue-600 dark:hover:text-slate-900"
                    >
                      <span>Code</span>
                      <FiGithub className="h-4 w-4" />
                    </a>
                  </div>
                </div>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
