import { FiArrowRight, FiGithub, FiLinkedin, FiMail } from 'react-icons/fi'

export default function Hero() {
  const handleScrollToContact = () => {
    const contactSection = document.getElementById('contact')
    contactSection?.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <section className="min-h-screen flex items-center justify-center bg-gradient-to-b from-blue-50 to-white dark:from-slate-900 dark:to-slate-800 px-4">
      <div className="max-w-6xl mx-auto text-center animate-fadeIn">
        {/* Profile Image */}
        <div className="w-40 h-40 mx-auto mb-8 rounded-full overflow-hidden border-4 border-primary shadow-lg hover:shadow-xl transition">
          <img 
            src="/profile.jpg" 
            alt="Manoj Kumar V" 
            className="w-full h-full object-cover"
          />
        </div>

        {/* Main Heading */}
        <h1 className="text-5xl md:text-7xl font-bold text-slate-900 dark:text-white mb-4">
          Hi, I'm <span className="text-primary">Manoj Kumar V</span>
        </h1>

        {/* Subtitle */}
        <p className="text-xl md:text-2xl text-slate-600 dark:text-slate-300 mb-8">
          MCA Graduate | Cloud Enthusiast | Software Engineer
        </p>

        {/* Description */}
        <p className="text-lg text-slate-600 dark:text-slate-400 max-w-2xl mx-auto mb-12">
          Building scalable cloud-focused solutions with Java, React, and AWS. 
          Driven by curiosity to learn, deliver value, and drive continuous growth through technology.
        </p>

        {/* CTA Buttons */}
        <div className="flex flex-col sm:flex-row gap-4 justify-center mb-16">
          <button
            onClick={handleScrollToContact}
            className="group px-8 py-3 bg-primary text-white rounded-lg font-semibold hover:bg-blue-600 transition flex items-center justify-center gap-2"
          >
            Get In Touch
            <FiArrowRight className="group-hover:translate-x-1 transition-transform" />
          </button>
          <a
            href="#projects"
            className="px-8 py-3 border-2 border-primary text-primary dark:text-blue-400 dark:border-blue-400 rounded-lg font-semibold hover:bg-primary hover:text-white dark:hover:bg-blue-400 dark:hover:text-slate-900 transition"
          >
            View My Work
          </a>
        </div>

        {/* Social Links */}
        <div className="flex justify-center gap-6">
          <a
            href="https://github.com/manukotari"
            target="_blank"
            rel="noopener noreferrer"
            className="p-3 bg-slate-100 dark:bg-slate-800 rounded-full hover:bg-primary hover:text-white dark:hover:bg-blue-600 transition"
            aria-label="GitHub"
          >
            <FiGithub className="w-6 h-6" />
          </a>
          <a
            href="https://linkedin.com/in/manukotari"
            target="_blank"
            rel="noopener noreferrer"
            className="p-3 bg-slate-100 dark:bg-slate-800 rounded-full hover:bg-primary hover:text-white dark:hover:bg-blue-600 transition"
            aria-label="LinkedIn"
          >
            <FiLinkedin className="w-6 h-6" />
          </a>
          <a
            href="mailto:manojkumarkumar01189@gmail.com"
            className="p-3 bg-slate-100 dark:bg-slate-800 rounded-full hover:bg-primary hover:text-white dark:hover:bg-blue-600 transition"
            aria-label="Email"
          >
            <FiMail className="w-6 h-6" />
          </a>
        </div>
      </div>
    </section>
  )
}
