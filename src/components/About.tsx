import { FiCode, FiGitBranch, FiDatabase } from 'react-icons/fi'

export default function About() {
  const highlights = [
    {
      icon: FiCode,
      title: 'Clean Code',
      description: 'Writing maintainable, scalable code following industry best practices'
    },
    {
      icon: FiGitBranch,
      title: 'Git & Collaboration',
      description: 'Strong version control practices and seamless team collaboration'
    },
    {
      icon: FiDatabase,
      title: 'Full Stack',
      description: 'Experience with frontend frameworks and backend technologies'
    }
  ]

  return (
    <section id="about" className="py-20 bg-white dark:bg-slate-800 px-4">
      <div className="max-w-6xl mx-auto">
        {/* Section Header */}
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-slate-900 dark:text-white mb-4">
            About Me
          </h2>
          <div className="w-20 h-1 bg-primary mx-auto"></div>
        </div>

        {/* About Content */}
        <div className="grid md:grid-cols-2 gap-12 items-center mb-16">
          {/* Left Column - Text */}
          <div>
            <p className="text-lg text-slate-600 dark:text-slate-300 mb-6 leading-relaxed">
              I'm a passionate full-stack developer with expertise in building modern web applications. 
              With a strong foundation in React, TypeScript, and Node.js, I create intuitive and efficient solutions 
              that solve real-world problems.
            </p>
            <p className="text-lg text-slate-600 dark:text-slate-300 mb-6 leading-relaxed">
              I'm constantly learning and exploring new technologies to stay at the forefront of web development. 
              When I'm not coding, you can find me contributing to open-source projects or sharing knowledge with the community.
            </p>
            <div className="space-y-3">
              <p className="text-slate-700 dark:text-slate-200">
                <span className="font-semibold text-primary">Location:</span> India
              </p>
              <p className="text-slate-700 dark:text-slate-200">
                <span className="font-semibold text-primary">Status:</span> Open to opportunities
              </p>
            </div>
          </div>

          {/* Right Column - Stats */}
          <div className="grid grid-cols-3 gap-6">
            <div className="bg-primary/10 dark:bg-blue-900/20 rounded-lg p-6 text-center hover:shadow-lg transition">
              <div className="text-4xl font-bold text-primary mb-2">50+</div>
              <p className="text-sm text-slate-600 dark:text-slate-300">Projects Completed</p>
            </div>
            <div className="bg-primary/10 dark:bg-blue-900/20 rounded-lg p-6 text-center hover:shadow-lg transition">
              <div className="text-4xl font-bold text-primary mb-2">3+</div>
              <p className="text-sm text-slate-600 dark:text-slate-300">Years Experience</p>
            </div>
            <div className="bg-primary/10 dark:bg-blue-900/20 rounded-lg p-6 text-center hover:shadow-lg transition">
              <div className="text-4xl font-bold text-primary mb-2">100%</div>
              <p className="text-sm text-slate-600 dark:text-slate-300">Dedication</p>
            </div>
          </div>
        </div>

        {/* Highlights */}
        <div className="grid md:grid-cols-3 gap-8">
          {highlights.map((item, index) => {
            const IconComponent = item.icon
            return (
              <div
                key={index}
                className="p-8 bg-slate-50 dark:bg-slate-700 rounded-lg hover:shadow-lg transition"
              >
                <IconComponent className="w-12 h-12 text-primary mb-4" />
                <h3 className="text-xl font-bold text-slate-900 dark:text-white mb-3">
                  {item.title}
                </h3>
                <p className="text-slate-600 dark:text-slate-300">
                  {item.description}
                </p>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
