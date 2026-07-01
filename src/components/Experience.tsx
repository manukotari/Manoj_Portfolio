import { FiBriefcase, FiCalendar, FiMapPin } from 'react-icons/fi'

interface ExperienceItem {
  title: string
  company: string
  period: string
  location: string
  description: string[]
}

export default function Experience() {
  const experience: ExperienceItem[] = [
    {
      title: 'AI/ML Intern',
      company: 'Empathy Technologies',
      period: 'Aug 29, 2025 - Nov 3, 2025',
      location: 'Remote',
      description: [
        'Built workflow automation using N8N and APIs',
        'Worked on data handling and automation pipelines to improve operational efficiency',
        'Contributed to Pranexity web development project using React and TypeScript',
        'Collaborated with design and backend teams in Agile environment'
      ]
    },
    {
      title: 'Web Developer Intern',
      company: 'Surana Internship Program',
      period: 'Sep 2024 - Jan 2025',
      location: 'Bengaluru, India',
      description: [
        'Enhanced Alumni Association Web Application using HTML, CSS, and JavaScript',
        'Boosted mobile usability by 35% through responsive design improvements',
        'Applied cross-browser testing, debugging, and Git for stability',
        'Ensured smooth deployment and maintained code quality'
      ]
    }
  ]

  return (
    <section id="experience" className="section-shell bg-white px-4 py-20 dark:bg-[#0d1422]">
      <div className="mx-auto max-w-6xl">
        <div className="mb-16 text-center">
          <h2 className="mb-4 text-4xl font-bold text-slate-900 dark:text-white md:text-5xl">
            Experience
          </h2>
          <div className="mx-auto h-1 w-20 bg-primary"></div>
        </div>

        <div className="space-y-8">
          {experience.map((exp, index) => (
            <div
              key={index}
              className="relative border-l-2 border-primary pb-8 pl-8 last:pb-0"
            >
              <div className="absolute -left-4 top-0 h-6 w-6 rounded-full border-4 border-white bg-primary dark:border-slate-800"></div>

              <div className="depth-card rounded-lg bg-slate-50 p-6 dark:bg-slate-700">
                <div className="mb-3 flex items-start gap-3">
                  <FiBriefcase className="mt-1 h-6 w-6 flex-shrink-0 text-primary" />
                  <div className="flex-1">
                    <h3 className="text-2xl font-bold text-slate-900 dark:text-white">
                      {exp.title}
                    </h3>
                    <p className="text-lg font-semibold text-primary">{exp.company}</p>
                  </div>
                </div>

                <div className="mb-4 flex flex-col gap-4 text-slate-600 dark:text-slate-300 sm:flex-row">
                  <div className="flex items-center gap-2">
                    <FiCalendar className="h-5 w-5" />
                    <span>{exp.period}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <FiMapPin className="h-5 w-5" />
                    <span>{exp.location}</span>
                  </div>
                </div>

                <ul className="space-y-2">
                  {exp.description.map((desc, idx) => (
                    <li key={idx} className="flex gap-3 text-slate-600 dark:text-slate-300">
                      <span className="mt-1 text-primary">-</span>
                      <span>{desc}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
