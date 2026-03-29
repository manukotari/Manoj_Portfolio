import { FiCalendar, FiMapPin } from 'react-icons/fi'

interface EducationItem {
  degree: string
  institution: string
  year: string
  details: string
  location: string
}

export default function Education() {
  const education: EducationItem[] = [
    {
      degree: 'Masters of Computer Applications (MCA)',
      institution: 'Surana College, Kengeri',
      year: '2023 - 2025',
      details: 'Cloud Computing Specialization | CGPA: 7.21',
      location: 'Bengaluru, India'
    },
    {
      degree: 'Bachelor of Computer Applications (BCA)',
      institution: 'Bhandarkar\'s Arts & Science College',
      year: '2020 - 2023',
      details: 'CGPA: 7.77',
      location: 'Kundapur, India'
    }
  ]

  return (
    <section id="education" className="py-20 bg-slate-50 dark:bg-slate-900 px-4">
      <div className="max-w-6xl mx-auto">
        {/* Section Header */}
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-slate-900 dark:text-white mb-4">
            Education
          </h2>
          <div className="w-20 h-1 bg-primary mx-auto"></div>
        </div>

        {/* Education Timeline */}
        <div className="space-y-8">
          {education.map((edu, index) => (
            <div
              key={index}
              className="relative pl-8 pb-8 border-l-2 border-primary last:pb-0"
            >
              {/* Timeline Dot */}
              <div className="absolute -left-4 top-0 w-6 h-6 bg-primary rounded-full border-4 border-white dark:border-slate-900"></div>

              {/* Content */}
              <div className="bg-white dark:bg-slate-800 p-6 rounded-lg hover:shadow-lg transition">
                <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4 mb-2">
                  <h3 className="text-2xl font-bold text-slate-900 dark:text-white">
                    {edu.degree}
                  </h3>
                  <div className="flex items-center gap-2 text-slate-600 dark:text-slate-300">
                    <FiCalendar className="w-5 h-5" />
                    <span className="font-semibold">{edu.year}</span>
                  </div>
                </div>

                <p className="text-lg text-primary font-semibold mb-2">{edu.institution}</p>

                <p className="text-slate-600 dark:text-slate-400 mb-3">{edu.details}</p>

                <div className="flex items-center gap-2 text-slate-600 dark:text-slate-400">
                  <FiMapPin className="w-5 h-5" />
                  <span>{edu.location}</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
