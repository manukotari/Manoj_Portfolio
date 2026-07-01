import { FiCode, FiDatabase, FiTool } from 'react-icons/fi'
import type { ElementType } from 'react'

interface SkillCategory {
  title: string
  icon: ElementType
  skills: string[]
}

export default function Skills() {
  const skills: SkillCategory[] = [
    {
      title: 'Programming',
      icon: FiCode,
      skills: ['Java', 'JavaScript', 'React.js', 'PHP', 'TypeScript', 'OOPS', 'DSA']
    },
    {
      title: 'Cloud & DevOps',
      icon: FiDatabase,
      skills: ['AWS (EC2, S3, VPC, RDS)', 'Docker', 'Linux', 'Git & GitHub', 'CI/CD', 'Spring Boot']
    },
    {
      title: 'Tools & Databases',
      icon: FiTool,
      skills: ['MySQL', 'PostgreSQL', 'Postman', 'Jira', 'Eclipse', 'VS Code', 'Selenium']
    }
  ]

  return (
    <section id="skills" className="section-shell bg-slate-50 px-4 py-20 dark:bg-[#070b14]">
      <div className="max-w-6xl mx-auto">
        {/* Section Header */}
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-slate-900 dark:text-white mb-4">
            Skills
          </h2>
          <div className="w-20 h-1 bg-primary mx-auto"></div>
        </div>

        {/* Skills Grid */}
        <div className="grid md:grid-cols-3 gap-8">
          {skills.map((category, index) => {
            const IconComponent = category.icon
            return (
              <div
                key={index}
                className="depth-card rounded-lg bg-white p-8 shadow-md dark:bg-slate-800"
              >
                {/* Category Header */}
                <div className="flex items-center gap-3 mb-6">
                  <IconComponent className="w-8 h-8 text-primary" />
                  <h3 className="text-2xl font-bold text-slate-900 dark:text-white">
                    {category.title}
                  </h3>
                </div>

                {/* Skills List */}
                <div className="space-y-3">
                  {category.skills.map((skill, idx) => (
                    <div key={idx} className="flex items-center gap-3">
                      <div className="w-2 h-2 bg-primary rounded-full"></div>
                      <span className="text-slate-700 dark:text-slate-300 font-medium">
                        {skill}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            )
          })}
        </div>

        {/* Proficiency Bars */}
        <div className="mt-16">
          <h3 className="text-2xl font-bold text-slate-900 dark:text-white mb-8">Proficiency</h3>
          <div className="space-y-6">
            {[
              { label: 'Java', value: 80 },
              { label: 'React.js', value: 80 },
              { label: 'JavaScript', value: 70 },
              { label: 'AWS', value: 50 },
              { label: 'Spring Boot', value: 60 }
            ].map((item, idx) => (
              <div key={idx}>
                <div className="flex justify-between mb-2">
                  <span className="font-semibold text-slate-900 dark:text-white">{item.label}</span>
                  <span className="text-primary font-bold">{item.value}%</span>
                </div>
                <div className="w-full bg-slate-200 dark:bg-slate-700 rounded-full h-2">
                  <div
                    className="bg-gradient-to-r from-primary to-blue-600 h-2 rounded-full transition-all duration-500"
                    style={{ width: `${item.value}%` }}
                  ></div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
