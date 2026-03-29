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
      title: 'Senior React Developer',
      company: 'Tech Company Name',
      period: '2023 - Present',
      location: 'Remote',
      description: [
        'Led development of customer-facing applications using React and TypeScript',
        'Improved application performance by 40% through code optimization',
        'Mentored junior developers and conducted code reviews'
      ]
    },
    {
      title: 'React Developer',
      company: 'Previous Company Name',
      period: '2021 - 2023',
      location: 'City, Country',
      description: [
        'Built responsive web applications using React and Tailwind CSS',
        'Collaborated with UI/UX teams to implement designs',
        'Managed state using Redux and Context API'
      ]
    },
    {
      title: 'Junior Developer',
      company: 'Startup Company Name',
      period: '2020 - 2021',
      location: 'City, Country',
      description: [
        'Learned web development fundamentals and best practices',
        'Fixed bugs and implemented new features',
        'Participated in daily stand-ups and sprint planning'
      ]
    }
  ]

  return (
    <section id="experience" className="py-20 bg-white dark:bg-slate-800 px-4">
      <div className="max-w-6xl mx-auto">
        {/* Section Header */}
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-slate-900 dark:text-white mb-4">
            Experience
          </h2>
          <div className="w-20 h-1 bg-primary mx-auto"></div>
        </div>

        {/* Experience Timeline */}
        <div className="space-y-8">
          {experience.map((exp, index) => (
            <div
              key={index}
              className="relative pl-8 pb-8 border-l-2 border-primary last:pb-0"
            >
              {/* Timeline Dot */}
              <div className="absolute -left-4 top-0 w-6 h-6 bg-primary rounded-full border-4 border-white dark:border-slate-800"></div>

              {/* Content */}
              <div className="bg-slate-50 dark:bg-slate-700 p-6 rounded-lg hover:shadow-lg transition">
                <div className="flex items-start gap-3 mb-3">
                  <FiBriefcase className="w-6 h-6 text-primary flex-shrink-0 mt-1" />
                  <div className="flex-1">
                    <h3 className="text-2xl font-bold text-slate-900 dark:text-white">
                      {exp.title}
                    </h3>
                    <p className="text-lg text-primary font-semibold">{exp.company}</p>
                  </div>
                </div>

                <div className="flex flex-col sm:flex-row gap-4 mb-4 text-slate-600 dark:text-slate-300">
                  <div className="flex items-center gap-2">
                    <FiCalendar className="w-5 h-5" />
                    <span>{exp.period}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <FiMapPin className="w-5 h-5" />
                    <span>{exp.location}</span>
                  </div>
                </div>

                <ul className="space-y-2">
                  {exp.description.map((desc, idx) => (
                    <li key={idx} className="flex gap-3 text-slate-600 dark:text-slate-300">
                      <span className="text-primary mt-1">•</span>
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
