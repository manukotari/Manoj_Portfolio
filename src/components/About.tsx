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
            I'm an MCA graduate with deep expertise in cloud computing and full-stack development. 
            With a strong foundation in Java, React, AWS, and modern DevOps practices, I build scalable solutions 
            that solve real-world problems with efficiency and precision.
          </p>
          <p className="text-lg text-slate-600 dark:text-slate-300 mb-6 leading-relaxed">
            Driven by curiosity and the pursuit of continuous growth, I'm passionate about learning emerging technologies 
            and delivering impactful solutions. I specialize in cloud-focused delivery teams and bring practical experience 
            from internships in AI/ML automation and full-stack web development.
            </p>
            <div className="space-y-3">
              <p className="text-slate-700 dark:text-slate-200">
                <span className="font-semibold text-primary">Location:</span> Bengaluru, India
              </p>
              <p className="text-slate-700 dark:text-slate-200">
                <span className="font-semibold text-primary">Phone:</span> +91 9449588413
              </p>
              <p className="text-slate-700 dark:text-slate-200">
                <span className="font-semibold text-primary">Status:</span> Fresher, Seeking Entry level Position
              </p>
            </div>
          </div>

          {/* Right Column - Profile Image & Stats */}
          <div className="flex flex-col items-center">
            {/* Profile Image */}
            <div className="mb-8 w-full max-w-sm">
              <img 
                src="/profile.jpg" 
                alt="Manoj Kumar V" 
                className="w-full h-auto rounded-lg shadow-lg hover:shadow-xl transition object-cover"
              />
            </div>
            
            {/* Stats */}
            <div className="grid grid-cols-3 gap-4 w-full">
              <div className="bg-primary/10 dark:bg-blue-900/20 rounded-lg p-4 text-center hover:shadow-lg transition">
                <div className="text-3xl font-bold text-primary mb-1">4+</div>
                <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300">Projects</p>
              </div>
              <div className="bg-primary/10 dark:bg-blue-900/20 rounded-lg p-4 text-center hover:shadow-lg transition">
                <div className="text-3xl font-bold text-primary mb-1">2</div>
                <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300">Internships</p>
              </div>
              <div className="bg-primary/10 dark:bg-blue-900/20 rounded-lg p-4 text-center hover:shadow-lg transition">
                <div className="text-3xl font-bold text-primary mb-1">10+</div>
                <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300">Certs</p>
              </div>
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
